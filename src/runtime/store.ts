import { mkdir, readdir, readFile, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Job } from "../types.js";
import { config } from "./config.js";

const jobsDir = join(config.dataDir, "jobs");
export async function ensureStore() { await mkdir(jobsDir, { recursive: true }); }
export async function listJobs(): Promise<Job[]> {
  await ensureStore();
  const names = (await readdir(jobsDir)).filter(n => n.endsWith(".json"));
  const jobs: Job[] = [];
  for (const name of names) jobs.push(JSON.parse(await readFile(join(jobsDir, name), "utf8")) as Job);
  return jobs;
}
export async function saveJob(job: Job) {
  await ensureStore();
  const target = join(jobsDir, job.id + ".json");
  const temp = target + ".tmp";
  await writeFile(temp, JSON.stringify(job, null, 2) + "\n", { mode: 0o600 });
  await rename(temp, target);
}
