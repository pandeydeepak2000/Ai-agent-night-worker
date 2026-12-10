import type { Job } from "../types.js";
import { planJob } from "../agents.js";
import { config } from "./config.js";
import { saveJob } from "./store.js";

export async function runJob(job: Job): Promise<void> {
  const started = Date.now();
  job.status = "running";
  await saveJob(job);
  try {
    const plan = planJob(job);
    if (plan.length > config.maxStepsPerJob) throw new Error("Job exceeds configured step limit.");
    const result = {
      jobId: job.id,
      generatedAt: new Date().toISOString(),
      mode: "planning-only",
      note: "No shell, browser, deployment, or authenticated account actions are executed automatically.",
      plan,
    };
    const { mkdir, writeFile } = await import("node:fs/promises");
    const { join } = await import("node:path");
    await mkdir("./data/reports", { recursive: true });
    await writeFile(join("./data/reports", job.id + ".json"), JSON.stringify(result, null, 2) + "\n");
    if (Date.now() - started > config.maxJobMinutes * 60_000) throw new Error("Job time limit exceeded.");
    job.status = "completed";
  } catch (error) {
    job.status = "failed";
    job.error = error instanceof Error ? error.message : String(error);
  }
  await saveJob(job);
}
