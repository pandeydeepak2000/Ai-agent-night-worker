import type { Job } from "./types.js";
import { limits } from "./safety.js";
import { createPlan } from "./llm/openai.js";

export interface PlannedTask {
  title: string;
  description: string;
  requiresApproval: boolean;
}
export function fallbackPlan(job: Job): PlannedTask[] {
  return [
    { title: "Understand the goal", description: job.goal, requiresApproval: false },
    { title: "Prepare a proposed solution", description: "Produce a reviewable plan and list affected resources.", requiresApproval: false },
    { title: "Human review gate", description: "Approval is required before shell, browser, GitHub write, deployment, or authenticated account actions.", requiresApproval: true },
    { title: "QA report", description: "Record checks, results, and remaining risks.", requiresApproval: false },
  ].slice(0, limits.maxStepsPerJob);
}
export async function planJob(job: Job): Promise<{ tasks: PlannedTask[]; provider: "openai" | "fallback" }> {
  const modelPlan = await createPlan(job.goal);
  return modelPlan
    ? { tasks: modelPlan, provider: "openai" }
    : { tasks: fallbackPlan(job), provider: "fallback" };
}
