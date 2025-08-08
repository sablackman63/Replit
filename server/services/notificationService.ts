import { storage } from "../storage";
import { type InsertSystemLog } from "@shared/schema";

interface NotificationConfig {
  email?: boolean;
  dashboard?: boolean;
  webhook?: boolean;
}

export class NotificationService {
  private subscribers: Map<string, NotificationConfig> = new Map();

  async sendNotification(
    type: "success" | "warning" | "error" | "info",
    title: string,
    message: string,
    metadata?: any
  ) {
    try {
      // Log the notification
      await this.log("info", `Notification sent: ${title} - ${message}`, "NotificationService");

      // In a real implementation, this would send emails, webhooks, etc.
      // For now, we'll just simulate the notification
      
      // Simulate email notification
      if (this.shouldSendEmail(type)) {
        await this.sendEmailNotification(title, message);
      }

      // Simulate webhook notification
      if (this.shouldSendWebhook(type)) {
        await this.sendWebhookNotification(type, title, message, metadata);
      }

      // Dashboard notification (real-time via WebSocket in real implementation)
      await this.sendDashboardNotification(type, title, message);

    } catch (error) {
      await this.log("error", `Failed to send notification: ${error}`, "NotificationService");
    }
  }

  private shouldSendEmail(type: string): boolean {
    // Send emails for errors and important successes
    return type === "error" || type === "success";
  }

  private shouldSendWebhook(type: string): boolean {
    // Send webhooks for all notification types
    return true;
  }

  private async sendEmailNotification(title: string, message: string) {
    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 100));
    
    await this.log("info", `Email notification sent: ${title}`, "NotificationService");
    
    // In real implementation:
    // - Use nodemailer or similar
    // - Send to configured email addresses
    // - Handle email templates
  }

  private async sendWebhookNotification(type: string, title: string, message: string, metadata?: any) {
    // Simulate webhook call delay
    await new Promise(resolve => setTimeout(resolve, 50));
    
    await this.log("info", `Webhook notification sent: ${title}`, "NotificationService");
    
    // In real implementation:
    // - Make HTTP POST to configured webhook URLs
    // - Include proper payload structure
    // - Handle retries and failures
  }

  private async sendDashboardNotification(type: string, title: string, message: string) {
    // In real implementation, this would use WebSocket to send real-time updates
    await this.log("info", `Dashboard notification: ${title}`, "NotificationService");
  }

  async notifyBudgetCalculationComplete(amount: number) {
    await this.sendNotification(
      "success",
      "Budget Calculation Complete",
      `Automated budget allocation completed successfully. Total allocated: $${(amount / 1000000).toFixed(1)}M`,
      { amount, timestamp: new Date().toISOString() }
    );
  }

  async notifyComplianceIssue(projectName: string, score: number) {
    await this.sendNotification(
      "warning",
      "Compliance Score Alert",
      `Project "${projectName}" compliance score dropped to ${score}%. Review required.`,
      { projectName, score, threshold: 85 }
    );
  }

  async notifyFileProcessingComplete(fileName: string, success: boolean) {
    if (success) {
      await this.sendNotification(
        "success",
        "File Processing Complete",
        `Successfully processed file: ${fileName}`,
        { fileName, timestamp: new Date().toISOString() }
      );
    } else {
      await this.sendNotification(
        "error",
        "File Processing Failed",
        `Failed to process file: ${fileName}. Please check the error logs.`,
        { fileName, timestamp: new Date().toISOString() }
      );
    }
  }

  async notifyWorkflowApprovalNeeded(approvalType: string, description: string, amount?: number) {
    await this.sendNotification(
      "info",
      "Approval Required",
      `New ${approvalType} requires approval: ${description}${amount ? ` (Amount: $${(amount / 1000000).toFixed(1)}M)` : ""}`,
      { approvalType, description, amount }
    );
  }

  async notifySystemHealthIssue(component: string, status: string) {
    await this.sendNotification(
      "error",
      "System Health Alert",
      `${component} status changed to ${status}. Immediate attention required.`,
      { component, status, timestamp: new Date().toISOString() }
    );
  }

  private async log(level: string, message: string, source: string) {
    const logEntry: InsertSystemLog = {
      level,
      message,
      source,
      metadata: { timestamp: new Date().toISOString() },
    };
    
    await storage.createSystemLog(logEntry);
  }
}

export const notificationService = new NotificationService();
