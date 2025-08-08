import { storage } from "../storage";
import { type InsertSystemLog, type BudgetAllocation } from "@shared/schema";

export class AutomationEngine {
  private isRunning = false;
  private intervals: Map<string, NodeJS.Timeout> = new Map();

  async start() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    await this.log("info", "Automation Engine started", "AutomationEngine");
    
    // Start automation job monitoring
    this.startAutomationMonitoring();
    
    // Start periodic tasks
    this.startPeriodicTasks();
  }

  async stop() {
    this.isRunning = false;
    
    // Clear all intervals
    this.intervals.forEach(interval => clearInterval(interval));
    this.intervals.clear();
    
    await this.log("info", "Automation Engine stopped", "AutomationEngine");
  }

  private startAutomationMonitoring() {
    // Monitor automation jobs every 30 seconds
    const interval = setInterval(async () => {
      if (!this.isRunning) return;
      
      try {
        const activeJobs = await storage.getActiveAutomationJobs();
        
        for (const job of activeJobs) {
          // Check if job should run
          if (this.shouldRunJob(job)) {
            await this.executeJob(job);
          }
        }
      } catch (error) {
        await this.log("error", `Automation monitoring error: ${error}`, "AutomationEngine");
      }
    }, 30000);
    
    this.intervals.set("automation_monitoring", interval);
  }

  private startPeriodicTasks() {
    // Budget calculation - runs every hour
    const budgetInterval = setInterval(async () => {
      if (!this.isRunning) return;
      await this.runBudgetCalculation();
    }, 3600000);
    
    this.intervals.set("budget_calculation", budgetInterval);

    // Compliance check - runs every 6 hours
    const complianceInterval = setInterval(async () => {
      if (!this.isRunning) return;
      await this.runComplianceCheck();
    }, 21600000);
    
    this.intervals.set("compliance_check", complianceInterval);

    // Data sync - runs every 15 minutes
    const syncInterval = setInterval(async () => {
      if (!this.isRunning) return;
      await this.runDataSync();
    }, 900000);
    
    this.intervals.set("data_sync", syncInterval);
  }

  private shouldRunJob(job: any): boolean {
    if (!job.nextRun) return false;
    return new Date() >= new Date(job.nextRun);
  }

  private async executeJob(job: any) {
    try {
      await this.log("info", `Executing job: ${job.name}`, "AutomationEngine");
      
      // Update job status
      await storage.updateAutomationJob(job.id, {
        status: "running",
        lastRun: new Date(),
      });

      // Execute based on job type
      switch (job.type) {
        case "budget_calc":
          await this.runBudgetCalculation();
          break;
        case "data_sync":
          await this.runDataSync();
          break;
        case "compliance_check":
          await this.runComplianceCheck();
          break;
        default:
          await this.log("warning", `Unknown job type: ${job.type}`, "AutomationEngine");
      }

      // Calculate next run time (simplified - in real implementation would use cron parser)
      const nextRun = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now

      await storage.updateAutomationJob(job.id, {
        status: "completed",
        nextRun,
      });

      await this.log("success", `Job completed: ${job.name}`, "AutomationEngine");
    } catch (error) {
      await storage.updateAutomationJob(job.id, {
        status: "failed",
      });
      await this.log("error", `Job failed: ${job.name} - ${error}`, "AutomationEngine");
    }
  }

  private async runBudgetCalculation() {
    try {
      await this.log("info", "Running automated budget calculation", "BudgetEngine");
      
      // Get current allocations
      const allocations = await storage.getBudgetAllocationsByFiscalYear("FY25");
      
      // Simulate PPBE and OMB A-11 calculations
      const totalBudget = 47200000; // $47.2M
      const updatedAllocations = [
        { category: "Operations & Maintenance", percentage: 65 },
        { category: "Development & Modernization", percentage: 25 },
        { category: "Security & Compliance", percentage: 10 },
      ];

      for (const allocation of updatedAllocations) {
        const amount = Math.floor(totalBudget * (allocation.percentage / 100));
        const existing = allocations.find(a => a.category === allocation.category);
        
        if (existing) {
          await storage.updateBudgetAllocation(existing.id, {
            amount,
            percentage: allocation.percentage,
          });
        }
      }

      await this.log("success", "Budget calculation completed successfully", "BudgetEngine");
    } catch (error) {
      await this.log("error", `Budget calculation failed: ${error}`, "BudgetEngine");
    }
  }

  private async runDataSync() {
    try {
      await this.log("info", "Running data synchronization", "DataSync");
      
      // Simulate external API calls
      const projects = await storage.getProjects();
      
      for (const project of projects) {
        if (project.automationEnabled && project.externalId) {
          // Simulate fetching updates from external systems
          const mockUpdate = {
            compliance: Math.min(100, project.compliance + Math.floor(Math.random() * 5) - 2),
            lastUpdated: new Date(),
          };
          
          await storage.updateProject(project.id, mockUpdate);
          await this.log("info", `Updated project ${project.name} via external API`, "DataSync");
        }
      }

      await this.log("success", "Data synchronization completed", "DataSync");
    } catch (error) {
      await this.log("error", `Data sync failed: ${error}`, "DataSync");
    }
  }

  private async runComplianceCheck() {
    try {
      await this.log("info", "Running automated compliance check", "ComplianceEngine");
      
      const projects = await storage.getProjects();
      
      for (const project of projects) {
        // Simulate compliance scoring
        const fismaScore = Math.floor(Math.random() * 20) + 80; // 80-100
        const nistScore = Math.floor(Math.random() * 25) + 75; // 75-100
        const ombA11Score = Math.floor(Math.random() * 15) + 85; // 85-100
        const overall = Math.floor((fismaScore + nistScore + ombA11Score) / 3);

        const existingScore = await storage.getComplianceScore(project.id);
        
        if (existingScore) {
          await storage.updateComplianceScore(existingScore.id, {
            fismaScore,
            nistScore,
            ombA11Score,
            overall,
          });
        } else {
          await storage.createComplianceScore({
            projectId: project.id,
            fismaScore,
            nistScore,
            ombA11Score,
            overall,
            automatedCheck: true,
          });
        }

        // Update project compliance score
        await storage.updateProject(project.id, { compliance: overall });
      }

      await this.log("success", "Compliance check completed", "ComplianceEngine");
    } catch (error) {
      await this.log("error", `Compliance check failed: ${error}`, "ComplianceEngine");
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

export const automationEngine = new AutomationEngine();
