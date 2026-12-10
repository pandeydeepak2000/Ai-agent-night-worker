import { randomUUID } from "node:crypto";
import type { Job } from "../types.js";
import { assertSafeGoal } from "../safety.js";
import { listJobs, saveJob } from "./store.js";

export async function enqueue(goal: string): Promise<Job> {
  assertSafeGoal(goal);
  const job: Job = { id: randomUUID(), goal, status: "pending", createdAt: new Date().toISOString() };
  await saveJob(job);
  return job;
}
export async function nextPending(): Promise<Job | undefined> {
  return (await listJobs()).filter(j => j.status === "pending").sort((a,b) => a.createdAt.localeCompare(b.createdAt))[0];
}
