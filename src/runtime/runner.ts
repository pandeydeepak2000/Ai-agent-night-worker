import type { Job } from "../types.js";
import { planJob } from "../agents.js";
import { config } from "./config.js";
import { saveJob } from "./store.js";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

export async function runJob(job: Job): Promise<void> {
  const started = Date.now();
  job.status = "running";
  await saveJob(job);
  try {
    const planned = await planJob(job);
    if (planned.tasks.length > config.maxStepsPerJob) throw new Error("Job exceeds configured step limit.");
    const result = {
      jobId: job.id,
      generatedAt: new Date().toISOString(),
      mode: "supervised-planning",
      provider: planned.provider,
      note: "Tasks are proposals only. No shell, browser, GitHub write, deployment, or authenticated account action is executed automatically.",
      approvalRequiredBeforeExecution: true,
      plan: planned.tasks,
    };
    await mkdir(join(config.dataDir, "reports"), { recursive: true });
    await writeFile(join(config.dataDir, "reports", job.id + ".json"), JSON.stringify(result, null, 2) + "\n", { mode: 0o600 });
    if (Date.now() - started > config.maxJobMinutes * 60_000) throw new Error("Job time limit exceeded.");
    job.status = "completed";
  } catch (error) {
    job.status = "failed";
    job.error = error instanceof Error ? error.message : String(error);
  }
  await saveJob(job);
}
