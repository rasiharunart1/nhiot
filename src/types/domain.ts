export type ProjectStatus =
  | "Lead"
  | "Negotiation"
  | "Waiting DP"
  | "Development"
  | "Hardware Assembly"
  | "Firmware Development"
  | "Testing"
  | "Deployment"
  | "Maintenance"
  | "Done"
  | "Cancelled";

export type Priority = "Low" | "Medium" | "High" | "Urgent";
export type TaskStatus = "Todo" | "In Progress" | "Review" | "Done";

export type Project = {
  id: string;
  name: string;
  clientName: string;
  category: string;
  status: ProjectStatus;
  deadline: string;
  progress: number;
  priority: Priority;
  price: number;
  description: string;
};

export type Task = {
  id: string;
  projectId: string;
  title: string;
  description: string;
  assignee: string;
  status: TaskStatus;
  priority: Priority;
  deadline: string;
};

export type Requirement = {
  id: string;
  projectId: string;
  title: string;
  description: string;
  approved: boolean;
  revisionCount: number;
};

export type Revision = {
  id: string;
  projectId: string;
  description: string;
  source: string;
  approved: boolean;
  createdAt: string;
};
