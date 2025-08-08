import { 
  type User, 
  type InsertUser,
  type Project,
  type InsertProject,
  type BudgetAllocation,
  type InsertBudgetAllocation,
  type AutomationJob,
  type InsertAutomationJob,
  type FileProcessingJob,
  type InsertFileProcessingJob,
  type WorkflowApproval,
  type InsertWorkflowApproval,
  type SystemLog,
  type InsertSystemLog,
  type ComplianceScore,
  type InsertComplianceScore
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Projects
  getProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;

  // Budget Allocations
  getBudgetAllocations(): Promise<BudgetAllocation[]>;
  getBudgetAllocationsByFiscalYear(year: string): Promise<BudgetAllocation[]>;
  createBudgetAllocation(allocation: InsertBudgetAllocation): Promise<BudgetAllocation>;
  updateBudgetAllocation(id: string, updates: Partial<BudgetAllocation>): Promise<BudgetAllocation | undefined>;

  // Automation Jobs
  getAutomationJobs(): Promise<AutomationJob[]>;
  getActiveAutomationJobs(): Promise<AutomationJob[]>;
  getAutomationJob(id: string): Promise<AutomationJob | undefined>;
  createAutomationJob(job: InsertAutomationJob): Promise<AutomationJob>;
  updateAutomationJob(id: string, updates: Partial<AutomationJob>): Promise<AutomationJob | undefined>;

  // File Processing
  getFileProcessingJobs(): Promise<FileProcessingJob[]>;
  getFileProcessingJob(id: string): Promise<FileProcessingJob | undefined>;
  createFileProcessingJob(job: InsertFileProcessingJob): Promise<FileProcessingJob>;
  updateFileProcessingJob(id: string, updates: Partial<FileProcessingJob>): Promise<FileProcessingJob | undefined>;

  // Workflow Approvals
  getWorkflowApprovals(): Promise<WorkflowApproval[]>;
  getPendingWorkflowApprovals(): Promise<WorkflowApproval[]>;
  getWorkflowApproval(id: string): Promise<WorkflowApproval | undefined>;
  createWorkflowApproval(approval: InsertWorkflowApproval): Promise<WorkflowApproval>;
  updateWorkflowApproval(id: string, updates: Partial<WorkflowApproval>): Promise<WorkflowApproval | undefined>;

  // System Logs
  getSystemLogs(limit?: number): Promise<SystemLog[]>;
  createSystemLog(log: InsertSystemLog): Promise<SystemLog>;

  // Compliance Scores
  getComplianceScores(): Promise<ComplianceScore[]>;
  getComplianceScore(projectId: string): Promise<ComplianceScore | undefined>;
  createComplianceScore(score: InsertComplianceScore): Promise<ComplianceScore>;
  updateComplianceScore(id: string, updates: Partial<ComplianceScore>): Promise<ComplianceScore | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private projects: Map<string, Project> = new Map();
  private budgetAllocations: Map<string, BudgetAllocation> = new Map();
  private automationJobs: Map<string, AutomationJob> = new Map();
  private fileProcessingJobs: Map<string, FileProcessingJob> = new Map();
  private workflowApprovals: Map<string, WorkflowApproval> = new Map();
  private systemLogs: Map<string, SystemLog> = new Map();
  private complianceScores: Map<string, ComplianceScore> = new Map();

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Initialize with demo data
    const adminUser: User = {
      id: "admin-1",
      username: "ADMIN123",
      password: "12345&",
      role: "admin",
      fullName: "Sarah Chen",
      email: "sarah.chen@agency.gov",
      createdAt: new Date(),
    };
    this.users.set(adminUser.id, adminUser);

    // Initialize projects
    const projects: Project[] = [
      {
        id: "project-1",
        name: "Enterprise Security Upgrade",
        budget: 2500000,
        status: "In Progress",
        compliance: 85,
        description: "Comprehensive security infrastructure modernization",
        startDate: new Date("2024-01-01"),
        endDate: new Date("2024-12-31"),
        lastUpdated: new Date(),
        externalId: "SEC-2024-001",
        automationEnabled: true,
      },
      {
        id: "project-2",
        name: "Cloud Migration Initiative",
        budget: 4200000,
        status: "Planning",
        compliance: 92,
        description: "Migration of legacy systems to cloud infrastructure",
        startDate: new Date("2024-03-01"),
        endDate: new Date("2025-02-28"),
        lastUpdated: new Date(),
        externalId: "CLOUD-2024-001",
        automationEnabled: true,
      },
      {
        id: "project-3",
        name: "Data Analytics Platform",
        budget: 1800000,
        status: "Completed",
        compliance: 98,
        description: "Advanced analytics and reporting platform",
        startDate: new Date("2023-06-01"),
        endDate: new Date("2024-01-15"),
        lastUpdated: new Date(),
        externalId: "DATA-2023-003",
        automationEnabled: true,
      },
    ];
    projects.forEach(p => this.projects.set(p.id, p));

    // Initialize budget allocations
    const allocations: BudgetAllocation[] = [
      {
        id: "alloc-1",
        category: "Operations & Maintenance",
        percentage: 65,
        amount: 30700000,
        fiscalYear: "FY25",
        isAutomated: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "alloc-2",
        category: "Development & Modernization",
        percentage: 25,
        amount: 11800000,
        fiscalYear: "FY25",
        isAutomated: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "alloc-3",
        category: "Security & Compliance",
        percentage: 10,
        amount: 4700000,
        fiscalYear: "FY25",
        isAutomated: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    allocations.forEach(a => this.budgetAllocations.set(a.id, a));

    // Initialize automation jobs
    const jobs: AutomationJob[] = [
      {
        id: "job-1",
        name: "Budget Calculation",
        type: "budget_calc",
        status: "running",
        schedule: "0 6 * * *", // Daily at 6 AM
        lastRun: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
        nextRun: new Date(Date.now() + 22 * 60 * 60 * 1000), // 22 hours from now
        config: { fiscal_year: "FY25", auto_allocation: true },
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "job-2",
        name: "Data Sync",
        type: "data_sync",
        status: "running",
        schedule: "*/15 * * * *", // Every 15 minutes
        lastRun: new Date(Date.now() - 12 * 60 * 1000), // 12 minutes ago
        nextRun: new Date(Date.now() + 3 * 60 * 1000), // 3 minutes from now
        config: { sources: ["jira", "sharepoint", "teams", "servicenow"] },
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "job-3",
        name: "Compliance Check",
        type: "compliance_check",
        status: "running",
        schedule: "0 8 * * 1", // Weekly on Monday at 8 AM
        lastRun: new Date(Date.now() - 25 * 60 * 1000), // 25 minutes ago
        nextRun: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), // 4 days from now
        config: { frameworks: ["fisma", "nist", "omb_a11"] },
        isActive: true,
        createdAt: new Date(),
      },
    ];
    jobs.forEach(j => this.automationJobs.set(j.id, j));

    // Initialize workflow approvals
    const approvals: WorkflowApproval[] = [
      {
        id: "approval-1",
        type: "budget_amendment",
        title: "Budget Amendment",
        description: "$2.3M reallocation request",
        amount: 2300000,
        status: "pending",
        requesterId: "admin-1",
        approverId: null,
        metadata: { from_category: "Operations", to_category: "Security" },
        createdAt: new Date(),
        approvedAt: null,
      },
      {
        id: "approval-2",
        type: "it_investment",
        title: "IT Investment",
        description: "Cloud infrastructure upgrade",
        amount: 1500000,
        status: "pending",
        requesterId: "admin-1",
        approverId: null,
        metadata: { project_id: "project-2", category: "Infrastructure" },
        createdAt: new Date(),
        approvedAt: null,
      },
    ];
    approvals.forEach(a => this.workflowApprovals.set(a.id, a));
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser,
      id,
      role: insertUser.role || 'user',
      email: insertUser.email || null,
      fullName: insertUser.fullName || null, 
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  // Project methods
  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values());
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = {
      ...insertProject,
      id,
      description: insertProject.description || null,
      startDate: insertProject.startDate || null,
      endDate: insertProject.endDate || null,
      externalId: insertProject.externalId || null,
      automationEnabled: insertProject.automationEnabled || true,
      lastUpdated: new Date(),
    };
    this.projects.set(id, project);
    return project;
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;
    
    const updatedProject = { ...project, ...updates, lastUpdated: new Date() };
    this.projects.set(id, updatedProject);
    return updatedProject;
  }

  async deleteProject(id: string): Promise<boolean> {
    return this.projects.delete(id);
  }

  // Budget allocation methods
  async getBudgetAllocations(): Promise<BudgetAllocation[]> {
    return Array.from(this.budgetAllocations.values());
  }

  async getBudgetAllocationsByFiscalYear(year: string): Promise<BudgetAllocation[]> {
    return Array.from(this.budgetAllocations.values()).filter(a => a.fiscalYear === year);
  }

  async createBudgetAllocation(insertAllocation: InsertBudgetAllocation): Promise<BudgetAllocation> {
    const id = randomUUID();
    const allocation: BudgetAllocation = {
      ...insertAllocation,
      id,
      isAutomated: insertAllocation.isAutomated || true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.budgetAllocations.set(id, allocation);
    return allocation;
  }

  async updateBudgetAllocation(id: string, updates: Partial<BudgetAllocation>): Promise<BudgetAllocation | undefined> {
    const allocation = this.budgetAllocations.get(id);
    if (!allocation) return undefined;
    
    const updatedAllocation = { ...allocation, ...updates, updatedAt: new Date() };
    this.budgetAllocations.set(id, updatedAllocation);
    return updatedAllocation;
  }

  // Automation job methods
  async getAutomationJobs(): Promise<AutomationJob[]> {
    return Array.from(this.automationJobs.values());
  }

  async getActiveAutomationJobs(): Promise<AutomationJob[]> {
    return Array.from(this.automationJobs.values()).filter(job => job.isActive);
  }

  async getAutomationJob(id: string): Promise<AutomationJob | undefined> {
    return this.automationJobs.get(id);
  }

  async createAutomationJob(insertJob: InsertAutomationJob): Promise<AutomationJob> {
    const id = randomUUID();
    const job: AutomationJob = {
      ...insertJob,
      id,
      schedule: insertJob.schedule || null,
      lastRun: insertJob.lastRun || null,
      nextRun: insertJob.nextRun || null,
      config: insertJob.config || null,
      isActive: insertJob.isActive || true,
      createdAt: new Date(),
    };
    this.automationJobs.set(id, job);
    return job;
  }

  async updateAutomationJob(id: string, updates: Partial<AutomationJob>): Promise<AutomationJob | undefined> {
    const job = this.automationJobs.get(id);
    if (!job) return undefined;
    
    const updatedJob = { ...job, ...updates };
    this.automationJobs.set(id, updatedJob);
    return updatedJob;
  }

  // File processing methods
  async getFileProcessingJobs(): Promise<FileProcessingJob[]> {
    return Array.from(this.fileProcessingJobs.values());
  }

  async getFileProcessingJob(id: string): Promise<FileProcessingJob | undefined> {
    return this.fileProcessingJobs.get(id);
  }

  async createFileProcessingJob(insertJob: InsertFileProcessingJob): Promise<FileProcessingJob> {
    const id = randomUUID();
    const job: FileProcessingJob = {
      ...insertJob,
      id,
      progress: insertJob.progress || 0,
      extractedData: insertJob.extractedData || null,
      errorMessage: insertJob.errorMessage || null,
      createdAt: new Date(),
      completedAt: null,
    };
    this.fileProcessingJobs.set(id, job);
    return job;
  }

  async updateFileProcessingJob(id: string, updates: Partial<FileProcessingJob>): Promise<FileProcessingJob | undefined> {
    const job = this.fileProcessingJobs.get(id);
    if (!job) return undefined;
    
    const updatedJob = { ...job, ...updates };
    if (updates.status === "completed" && !job.completedAt) {
      updatedJob.completedAt = new Date();
    }
    this.fileProcessingJobs.set(id, updatedJob);
    return updatedJob;
  }

  // Workflow approval methods
  async getWorkflowApprovals(): Promise<WorkflowApproval[]> {
    return Array.from(this.workflowApprovals.values());
  }

  async getPendingWorkflowApprovals(): Promise<WorkflowApproval[]> {
    return Array.from(this.workflowApprovals.values()).filter(a => a.status === "pending");
  }

  async getWorkflowApproval(id: string): Promise<WorkflowApproval | undefined> {
    return this.workflowApprovals.get(id);
  }

  async createWorkflowApproval(insertApproval: InsertWorkflowApproval): Promise<WorkflowApproval> {
    const id = randomUUID();
    const approval: WorkflowApproval = {
      ...insertApproval,
      id,
      description: insertApproval.description || null,
      amount: insertApproval.amount || null,
      requesterId: insertApproval.requesterId || null,
      approverId: insertApproval.approverId || null,
      metadata: insertApproval.metadata || {},
      createdAt: new Date(),
      approvedAt: null,
    };
    this.workflowApprovals.set(id, approval);
    return approval;
  }

  async updateWorkflowApproval(id: string, updates: Partial<WorkflowApproval>): Promise<WorkflowApproval | undefined> {
    const approval = this.workflowApprovals.get(id);
    if (!approval) return undefined;
    
    const updatedApproval = { ...approval, ...updates };
    if ((updates.status === "approved" || updates.status === "rejected") && !approval.approvedAt) {
      updatedApproval.approvedAt = new Date();
    }
    this.workflowApprovals.set(id, updatedApproval);
    return updatedApproval;
  }

  // System log methods
  async getSystemLogs(limit: number = 100): Promise<SystemLog[]> {
    const logs = Array.from(this.systemLogs.values())
      .sort((a, b) => b.timestamp!.getTime() - a.timestamp!.getTime())
      .slice(0, limit);
    return logs;
  }

  async createSystemLog(insertLog: InsertSystemLog): Promise<SystemLog> {
    const id = randomUUID();
    const log: SystemLog = {
      ...insertLog,
      id,
      metadata: insertLog.metadata || {},
      timestamp: new Date(),
    };
    this.systemLogs.set(id, log);
    return log;
  }

  // Compliance score methods
  async getComplianceScores(): Promise<ComplianceScore[]> {
    return Array.from(this.complianceScores.values());
  }

  async getComplianceScore(projectId: string): Promise<ComplianceScore | undefined> {
    return Array.from(this.complianceScores.values()).find(s => s.projectId === projectId);
  }

  async createComplianceScore(insertScore: InsertComplianceScore): Promise<ComplianceScore> {
    const id = randomUUID();
    const score: ComplianceScore = {
      ...insertScore,
      id,
      projectId: insertScore.projectId || null,
      fismaScore: insertScore.fismaScore || null,
      nistScore: insertScore.nistScore || null,
      ombA11Score: insertScore.ombA11Score || null,
      overall: insertScore.overall || null,
      automatedCheck: insertScore.automatedCheck || true,
      lastAssessed: new Date(),
    };
    this.complianceScores.set(id, score);
    return score;
  }

  async updateComplianceScore(id: string, updates: Partial<ComplianceScore>): Promise<ComplianceScore | undefined> {
    const score = this.complianceScores.get(id);
    if (!score) return undefined;
    
    const updatedScore = { 
      ...score, 
      ...updates, 
      lastAssessed: new Date() 
    };
    this.complianceScores.set(id, updatedScore);
    return updatedScore;
  }
}

export const storage = new MemStorage();
