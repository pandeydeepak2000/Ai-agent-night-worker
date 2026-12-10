import type { Job } from "./types.js";
import { limits } from "./safety.js";

export interface PlannedTask {
  title: string;
  description: string;
  requiresApproval: boolean;
}
export function planJob(job: Job): PlannedTask[] {
  return [
    { title: "Understand the goal", description: job.goal, requiresApproval: false },
    { title: "Prepare a proposed solution", description: "Produce a reviewable plan and list affected resources.", requiresApproval: false },
    { title: "Human review gate", description: "Approval is required before shell, browser, GitHub write, deployment, or authenticated account actions.", requiresApproval: true },
    { title: "QA report", description: "Record checks, results, and remaining risks.", requiresApproval: false },
  ].slice(0, limits.maxStepsPerJob);
}
