import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, jsonb, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("user"),
  fullName: text("full_name"),
  email: text("email"),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  budget: integer("budget").notNull(),
  status: text("status").notNull(),
  compliance: integer("compliance").notNull(),
  description: text("description"),
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  lastUpdated: timestamp("last_updated").default(sql`now()`),
  externalId: text("external_id"), // For JIRA, ServiceNow integration
  automationEnabled: boolean("automation_enabled").default(true),
});

export const budgetAllocations = pgTable("budget_allocations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  category: text("category").notNull(),
  percentage: real("percentage").notNull(),
  amount: integer("amount").notNull(),
  fiscalYear: text("fiscal_year").notNull(),
  isAutomated: boolean("is_automated").default(true),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`),
});

export const automationJobs = pgTable("automation_jobs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // budget_calc, data_sync, compliance_check, etc.
  status: text("status").notNull(), // running, completed, failed, scheduled
  schedule: text("schedule"), // cron expression
  lastRun: timestamp("last_run"),
  nextRun: timestamp("next_run"),
  config: jsonb("config"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const fileProcessingJobs = pgTable("file_processing_jobs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fileName: text("file_name").notNull(),
  fileType: text("file_type").notNull(),
  filePath: text("file_path").notNull(),
  status: text("status").notNull(), // queued, processing, completed, failed
  progress: integer("progress").default(0),
  extractedData: jsonb("extracted_data"),
  errorMessage: text("error_message"),
  createdAt: timestamp("created_at").default(sql`now()`),
  completedAt: timestamp("completed_at"),
});

export const workflowApprovals = pgTable("workflow_approvals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(), // budget_amendment, it_investment, acquisition
  title: text("title").notNull(),
  description: text("description"),
  amount: integer("amount"),
  status: text("status").notNull(), // pending, approved, rejected
  requesterId: varchar("requester_id").references(() => users.id),
  approverId: varchar("approver_id").references(() => users.id),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").default(sql`now()`),
  approvedAt: timestamp("approved_at"),
});

export const systemLogs = pgTable("system_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  level: text("level").notNull(), // info, warning, error, success
  message: text("message").notNull(),
  source: text("source").notNull(),
  metadata: jsonb("metadata"),
  timestamp: timestamp("timestamp").default(sql`now()`),
});

export const complianceScores = pgTable("compliance_scores", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: varchar("project_id").references(() => projects.id),
  fismaScore: integer("fisma_score"),
  nistScore: integer("nist_score"),
  ombA11Score: integer("omb_a11_score"),
  overall: integer("overall"),
  lastAssessed: timestamp("last_assessed").default(sql`now()`),
  automatedCheck: boolean("automated_check").default(true),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertProjectSchema = createInsertSchema(projects).omit({ id: true, lastUpdated: true });
export const insertBudgetAllocationSchema = createInsertSchema(budgetAllocations).omit({ id: true, createdAt: true, updatedAt: true });
export const insertAutomationJobSchema = createInsertSchema(automationJobs).omit({ id: true, createdAt: true });
export const insertFileProcessingJobSchema = createInsertSchema(fileProcessingJobs).omit({ id: true, createdAt: true, completedAt: true });
export const insertWorkflowApprovalSchema = createInsertSchema(workflowApprovals).omit({ id: true, createdAt: true, approvedAt: true });
export const insertSystemLogSchema = createInsertSchema(systemLogs).omit({ id: true, timestamp: true });
export const insertComplianceScoreSchema = createInsertSchema(complianceScores).omit({ id: true, lastAssessed: true });

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type BudgetAllocation = typeof budgetAllocations.$inferSelect;
export type InsertBudgetAllocation = z.infer<typeof insertBudgetAllocationSchema>;
export type AutomationJob = typeof automationJobs.$inferSelect;
export type InsertAutomationJob = z.infer<typeof insertAutomationJobSchema>;
export type FileProcessingJob = typeof fileProcessingJobs.$inferSelect;
export type InsertFileProcessingJob = z.infer<typeof insertFileProcessingJobSchema>;
export type WorkflowApproval = typeof workflowApprovals.$inferSelect;
export type InsertWorkflowApproval = z.infer<typeof insertWorkflowApprovalSchema>;
export type SystemLog = typeof systemLogs.$inferSelect;
export type InsertSystemLog = z.infer<typeof insertSystemLogSchema>;
export type ComplianceScore = typeof complianceScores.$inferSelect;
export type InsertComplianceScore = z.infer<typeof insertComplianceScoreSchema>;
