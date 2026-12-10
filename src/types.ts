export type JobStatus = "pending" | "running" | "completed" | "failed";
export interface Job {
  id: string;
  goal: string;
  status: JobStatus;
  createdAt: string;
  error?: string;
}
