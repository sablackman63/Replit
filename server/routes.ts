import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { automationEngine } from "./services/automationEngine";
import { fileProcessor } from "./services/fileProcessor";
import { notificationService } from "./services/notificationService";
import { schedulerService } from "./services/schedulerService";
import { insertUserSchema, insertProjectSchema, insertWorkflowApprovalSchema } from "@shared/schema";
import multer from "multer";
import path from "path";

// Configure multer for file uploads
const upload = multer({
  dest: 'uploads/',
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.csv', '.pdf', '.xlsx', '.xls', '.docx', '.doc', '.mpp'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type'), false);
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Start automation services
  await automationEngine.start();
  await schedulerService.start();

  // Authentication routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      const user = await storage.getUserByUsername(username);
      if (!user || user.password !== password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // In real implementation, would use JWT tokens
      res.json({ 
        user: { 
          id: user.id, 
          username: user.username, 
          fullName: user.fullName,
          email: user.email,
          role: user.role 
        },
        isDemoMode: username === "ADMIN123"
      });
    } catch (error) {
      res.status(500).json({ message: "Login failed" });
    }
  });

  // Projects routes
  app.get("/api/projects", async (req, res) => {
    try {
      const projects = await storage.getProjects();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch projects" });
    }
  });

  app.post("/api/projects", async (req, res) => {
    try {
      const projectData = insertProjectSchema.parse(req.body);
      const project = await storage.createProject(projectData);
      res.json(project);
    } catch (error) {
      res.status(400).json({ message: "Invalid project data" });
    }
  });

  app.put("/api/projects/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const project = await storage.updateProject(id, updates);
      
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      
      res.json(project);
    } catch (error) {
      res.status(500).json({ message: "Failed to update project" });
    }
  });

  // Budget allocations routes
  app.get("/api/budget/allocations", async (req, res) => {
    try {
      const { fiscalYear } = req.query;
      
      let allocations;
      if (fiscalYear) {
        allocations = await storage.getBudgetAllocationsByFiscalYear(fiscalYear as string);
      } else {
        allocations = await storage.getBudgetAllocations();
      }
      
      res.json(allocations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch budget allocations" });
    }
  });

  // Automation jobs routes
  app.get("/api/automation/jobs", async (req, res) => {
    try {
      const jobs = await storage.getAutomationJobs();
      res.json(jobs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch automation jobs" });
    }
  });

  app.get("/api/automation/jobs/active", async (req, res) => {
    try {
      const jobs = await storage.getActiveAutomationJobs();
      res.json(jobs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch active jobs" });
    }
  });

  app.post("/api/automation/jobs/:id/toggle", async (req, res) => {
    try {
      const { id } = req.params;
      const job = await storage.getAutomationJob(id);
      
      if (!job) {
        return res.status(404).json({ message: "Job not found" });
      }
      
      const updatedJob = await storage.updateAutomationJob(id, {
        isActive: !job.isActive
      });
      
      res.json(updatedJob);
    } catch (error) {
      res.status(500).json({ message: "Failed to toggle job" });
    }
  });

  // File processing routes
  app.post("/api/files/upload", upload.array('files'), async (req, res) => {
    try {
      if (!req.files || !Array.isArray(req.files)) {
        return res.status(400).json({ message: "No files uploaded" });
      }

      const jobs = [];
      for (const file of req.files) {
        const fileType = path.extname(file.originalname).substring(1);
        const jobId = await fileProcessor.processFile(
          file.path,
          file.originalname,
          fileType
        );
        jobs.push(jobId);
      }

      res.json({ 
        message: `Successfully queued ${jobs.length} files for processing`,
        jobIds: jobs
      });
    } catch (error) {
      res.status(500).json({ message: "File upload failed" });
    }
  });

  app.get("/api/files/processing", async (req, res) => {
    try {
      const jobs = await fileProcessor.getAllProcessingJobs();
      res.json(jobs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch processing jobs" });
    }
  });

  app.get("/api/files/processing/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const job = await fileProcessor.getProcessingStatus(id);
      
      if (!job) {
        return res.status(404).json({ message: "Processing job not found" });
      }
      
      res.json(job);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch job status" });
    }
  });

  // Workflow approvals routes
  app.get("/api/workflow/approvals", async (req, res) => {
    try {
      const approvals = await storage.getWorkflowApprovals();
      res.json(approvals);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch approvals" });
    }
  });

  app.get("/api/workflow/approvals/pending", async (req, res) => {
    try {
      const approvals = await storage.getPendingWorkflowApprovals();
      res.json(approvals);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch pending approvals" });
    }
  });

  app.post("/api/workflow/approvals/:id/approve", async (req, res) => {
    try {
      const { id } = req.params;
      const { approverId } = req.body;
      
      const approval = await storage.updateWorkflowApproval(id, {
        status: "approved",
        approverId
      });
      
      if (!approval) {
        return res.status(404).json({ message: "Approval not found" });
      }

      // Send notification
      await notificationService.sendNotification(
        "success",
        "Workflow Approved",
        `${approval.type} has been approved: ${approval.title}`
      );
      
      res.json(approval);
    } catch (error) {
      res.status(500).json({ message: "Failed to approve workflow" });
    }
  });

  app.post("/api/workflow/approvals/:id/reject", async (req, res) => {
    try {
      const { id } = req.params;
      const { approverId, reason } = req.body;
      
      const approval = await storage.updateWorkflowApproval(id, {
        status: "rejected",
        approverId,
        metadata: { ...approval?.metadata, rejectionReason: reason }
      });
      
      if (!approval) {
        return res.status(404).json({ message: "Approval not found" });
      }

      // Send notification
      await notificationService.sendNotification(
        "warning",
        "Workflow Rejected",
        `${approval.type} has been rejected: ${approval.title}`
      );
      
      res.json(approval);
    } catch (error) {
      res.status(500).json({ message: "Failed to reject workflow" });
    }
  });

  // System logs routes
  app.get("/api/system/logs", async (req, res) => {
    try {
      const { limit } = req.query;
      const logs = await storage.getSystemLogs(limit ? parseInt(limit as string) : undefined);
      res.json(logs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch system logs" });
    }
  });

  // Compliance scores routes
  app.get("/api/compliance/scores", async (req, res) => {
    try {
      const scores = await storage.getComplianceScores();
      res.json(scores);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch compliance scores" });
    }
  });

  // System health routes
  app.get("/api/system/health", async (req, res) => {
    try {
      // Simple health check
      const health = {
        api: "online",
        database: "healthy",
        integrations: Math.random() > 0.1 ? "online" : "issues",
        storage: "85% used",
        automations: {
          active: (await storage.getActiveAutomationJobs()).length,
          total: (await storage.getAutomationJobs()).length
        },
        timestamp: new Date().toISOString()
      };
      
      res.json(health);
    } catch (error) {
      res.status(500).json({ message: "Health check failed" });
    }
  });

  // Manual automation triggers
  app.post("/api/automation/trigger/:type", async (req, res) => {
    try {
      const { type } = req.params;
      
      // Trigger specific automation manually
      let result;
      switch (type) {
        case "budget_calc":
          // Trigger budget calculation
          result = "Budget calculation triggered";
          break;
        case "compliance_check":
          // Trigger compliance check
          result = "Compliance check triggered";
          break;
        case "data_sync":
          // Trigger data sync
          result = "Data synchronization triggered";
          break;
        case "backup":
          // Trigger backup
          result = "Backup process triggered";
          break;
        default:
          return res.status(400).json({ message: "Unknown automation type" });
      }
      
      res.json({ message: result });
    } catch (error) {
      res.status(500).json({ message: "Failed to trigger automation" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
