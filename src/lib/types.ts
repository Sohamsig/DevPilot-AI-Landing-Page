/**
 * TypeScript type definitions for DevPilot AI UI application
 * No Next.js or React imports — standalone domain models only
 */

// Agent Management screen
export type Agent = {
  id: string;
  name: string;
  description?: string;
  status: 'active' | 'paused' | 'stopped';
  createdAt: string; // ISO timestamp
};

// Project Oversight screen
export interface AssignedTask {
  id: string;
  agentId: string;
  projectId: string;
  title: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  dueAt?: string; // ISO timestamp
  createdAt: string; // ISO timestamp
}

export type Project = {
  id: string;
  name: string;
  description?: string;
  agentId: string;
  status: 'draft' | 'active' | 'completed';
  createdAt: string; // ISO timestamp
};

// Run Analytics screen
export type Run = {
  id: string;
  projectId: string;
  agentId: string;
  name: string;
  description?: string;
  startTime: string; // ISO timestamp
  endTime?: string; // ISO timestamp
  status: 'running' | 'completed' | 'failed';
};

// Task Assignment screen
export type Proposal = {
  id: string;
  agentId: string;
  projectId: string;
  title: string;
  content: string;
  version: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string; // ISO timestamp
};

// Activity Feed screen
export type Activity = {
  id: string;
  actorId: string;
  type: 'creation' | 'modification' | 'deletion' | 'assignment' | 'completion';
  entity: 'agent' | 'project' | 'task';
  entityId: string;
  message?: string;
  createdAt: string; // ISO timestamp
};

// Overview Dashboard screen
export type DemoUser = {
  id: string;
  name: string;
  avatar?: string;
  role: 'admin' | 'agent' | 'viewer';
};

export interface OverviewStats {
  totalAgents: number;
  activeAgents: number;
  totalProjects: number;
  activeProjects: number;
  totalTasks: number;
  inProgressTasks: number;
  totalRuns: number;
  completedRuns: number;
}
