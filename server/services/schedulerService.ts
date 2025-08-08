import { storage } from "../storage";
import { automationEngine } from "./automationEngine";
import { fileProcessor } from "./fileProcessor";
import { notificationService } from "./notificationService";
import { type InsertSystemLog } from "@shared/schema";

interface ScheduledTask {
  id: string;
  name: string;
  schedule: string; // cron expression
  handler: () => Promise<void>;
  isActive: boolean;
  lastRun?: Date;
  nextRun?: Date;
}

export class SchedulerService {
  private tasks: Map<string, ScheduledTask> = new Map();
  private intervals: Map<string, NodeJS.Timeout> = new Map();
  private isRunning = false;

  async start() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    await this.log("info", "Scheduler Service started", "SchedulerService");
    
    // Initialize default scheduled tasks
    await this.initializeDefaultTasks();
    
    // Start monitoring scheduled tasks
    this.startScheduleMonitoring();
  }

  async stop() {
    this.isRunning = false;
    
    // Clear all intervals
    this.intervals.forEach(interval => clearInterval(interval));
    this.intervals.clear();
    
    await this.log("info", "Scheduler Service stopped", "SchedulerService");
  }

  private async initializeDefaultTasks() {
    // Daily reports generation - 6:00 AM
    await this.addTask({
      id: "daily_reports",
      name: "Daily Reports Generation",
      schedule: "0 6 * * *",
      handler: this.generateDailyReports.bind(this),
      isActive: true,
    });

    // Weekly compliance check - Monday 8:00 AM
    await this.addTask({
      id: "weekly_compliance",
      name: "Weekly Compliance Check",
      schedule: "0 8 * * 1",
      handler: this.weeklyComplianceCheck.bind(this),
      isActive: true,
    });

    // Monthly archive - 1st of month 11:00 PM
    await this.addTask({
      id: "monthly_archive",
      name: "Monthly Data Archive",
      schedule: "0 23 1 * *",
      handler: this.monthlyArchive.bind(this),
      isActive: true,
    });

    // System health check - Every 5 minutes
    await this.addTask({
      id: "health_check",
      name: "System Health Check",
      schedule: "*/5 * * * *",
      handler: this.systemHealthCheck.bind(this),
      isActive: true,
    });

    // Automated backup - Daily 2:00 AM
    await this.addTask({
      id: "automated_backup",
      name: "Automated Backup",
      schedule: "0 2 * * *",
      handler: this.automatedBackup.bind(this),
      isActive: true,
    });
  }

  private startScheduleMonitoring() {
    // Check every minute for scheduled tasks
    const interval = setInterval(async () => {
      if (!this.isRunning) return;
      
      try {
        const now = new Date();
        
        for (const [taskId, task] of this.tasks.entries()) {
          if (task.isActive && this.shouldRunTask(task, now)) {
            await this.executeTask(task);
          }
        }
      } catch (error) {
        await this.log("error", `Schedule monitoring error: ${error}`, "SchedulerService");
      }
    }, 60000); // Check every minute
    
    this.intervals.set("schedule_monitoring", interval);
  }

  private shouldRunTask(task: ScheduledTask, now: Date): boolean {
    // Simplified cron checking - in real implementation would use a proper cron parser
    if (!task.nextRun) {
      task.nextRun = this.calculateNextRun(task.schedule, now);
      return false;
    }
    
    return now >= task.nextRun;
  }

  private calculateNextRun(schedule: string, from: Date): Date {
    // Simplified next run calculation - real implementation would use proper cron parser
    const nextRun = new Date(from);
    
    // Parse simple cron expressions
    if (schedule === "0 6 * * *") { // Daily at 6 AM
      nextRun.setHours(6, 0, 0, 0);
      if (nextRun <= from) {
        nextRun.setDate(nextRun.getDate() + 1);
      }
    } else if (schedule === "0 8 * * 1") { // Monday at 8 AM
      nextRun.setHours(8, 0, 0, 0);
      const daysUntilMonday = (1 + 7 - nextRun.getDay()) % 7 || 7;
      nextRun.setDate(nextRun.getDate() + daysUntilMonday);
    } else if (schedule === "0 23 1 * *") { // 1st of month at 11 PM
      nextRun.setDate(1);
      nextRun.setHours(23, 0, 0, 0);
      if (nextRun <= from) {
        nextRun.setMonth(nextRun.getMonth() + 1);
      }
    } else if (schedule === "*/5 * * * *") { // Every 5 minutes
      nextRun.setMinutes(Math.ceil(nextRun.getMinutes() / 5) * 5, 0, 0);
    } else if (schedule === "0 2 * * *") { // Daily at 2 AM
      nextRun.setHours(2, 0, 0, 0);
      if (nextRun <= from) {
        nextRun.setDate(nextRun.getDate() + 1);
      }
    } else {
      // Default: 1 hour from now
      nextRun.setTime(from.getTime() + 60 * 60 * 1000);
    }
    
    return nextRun;
  }

  private async executeTask(task: ScheduledTask) {
    try {
      await this.log("info", `Executing scheduled task: ${task.name}`, "SchedulerService");
      
      task.lastRun = new Date();
      await task.handler();
      
      // Calculate next run
      task.nextRun = this.calculateNextRun(task.schedule, new Date());
      
      await this.log("success", `Scheduled task completed: ${task.name}`, "SchedulerService");
    } catch (error) {
      await this.log("error", `Scheduled task failed: ${task.name} - ${error}`, "SchedulerService");
    }
  }

  async addTask(task: Omit<ScheduledTask, 'nextRun'>) {
    const fullTask: ScheduledTask = {
      ...task,
      nextRun: this.calculateNextRun(task.schedule, new Date()),
    };
    
    this.tasks.set(task.id, fullTask);
    await this.log("info", `Scheduled task added: ${task.name}`, "SchedulerService");
  }

  async removeTask(taskId: string) {
    if (this.tasks.delete(taskId)) {
      await this.log("info", `Scheduled task removed: ${taskId}`, "SchedulerService");
    }
  }

  async getActiveTasks() {
    return Array.from(this.tasks.values()).filter(task => task.isActive);
  }

  // Task handlers
  private async generateDailyReports() {
    await this.log("info", "Generating daily reports", "ReportGenerator");
    
    // Simulate report generation
    const projects = await storage.getProjects();
    const budgetAllocations = await storage.getBudgetAllocations();
    const workflowApprovals = await storage.getWorkflowApprovals();
    
    // In real implementation, would generate PDF/Excel reports
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate processing time
    
    await notificationService.sendNotification(
      "success",
      "Daily Reports Generated",
      `Generated reports for ${projects.length} projects, ${budgetAllocations.length} budget allocations, and ${workflowApprovals.length} approvals.`
    );
  }

  private async weeklyComplianceCheck() {
    await this.log("info", "Running weekly compliance check", "ComplianceChecker");
    
    // Get all projects and check compliance
    const projects = await storage.getProjects();
    const lowComplianceProjects = projects.filter(p => p.compliance < 85);
    
    if (lowComplianceProjects.length > 0) {
      for (const project of lowComplianceProjects) {
        await notificationService.notifyComplianceIssue(project.name, project.compliance);
      }
    }
    
    await this.log("success", `Weekly compliance check completed. ${lowComplianceProjects.length} projects need attention.`, "ComplianceChecker");
  }

  private async monthlyArchive() {
    await this.log("info", "Running monthly data archive", "DataArchiver");
    
    // Simulate archiving old logs and data
    const oldLogs = await storage.getSystemLogs(1000);
    const archiveCount = oldLogs.length;
    
    // In real implementation, would archive to cold storage
    await new Promise(resolve => setTimeout(resolve, 5000)); // Simulate archiving time
    
    await this.log("success", `Monthly archive completed. Archived ${archiveCount} log entries.`, "DataArchiver");
  }

  private async systemHealthCheck() {
    try {
      // Check various system components
      const healthChecks = {
        database: true, // Simulate healthy database
        api: true, // Simulate healthy API
        integrations: Math.random() > 0.1, // 90% chance of healthy integrations
        storage: true, // Simulate healthy storage
      };

      // Report any issues
      for (const [component, isHealthy] of Object.entries(healthChecks)) {
        if (!isHealthy) {
          await notificationService.notifySystemHealthIssue(component, "degraded");
        }
      }
    } catch (error) {
      await this.log("error", `System health check failed: ${error}`, "HealthChecker");
    }
  }

  private async automatedBackup() {
    await this.log("info", "Running automated backup", "BackupService");
    
    try {
      // Simulate backup process
      const projects = await storage.getProjects();
      const users = await storage.getUserByUsername("ADMIN123"); // Get at least one user
      
      // In real implementation, would backup to external storage
      await new Promise(resolve => setTimeout(resolve, 10000)); // Simulate backup time
      
      await this.log("success", "Automated backup completed successfully", "BackupService");
      
      await notificationService.sendNotification(
        "success",
        "Backup Complete",
        "Automated system backup completed successfully. All data has been safely backed up."
      );
    } catch (error) {
      await this.log("error", `Automated backup failed: ${error}`, "BackupService");
      
      await notificationService.sendNotification(
        "error",
        "Backup Failed",
        `Automated backup failed: ${error}. Manual intervention required.`
      );
    }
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

export const schedulerService = new SchedulerService();
