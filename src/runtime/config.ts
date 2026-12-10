export const config = {
  dataDir: process.env.DATA_DIR ?? "./data",
  pollMs: Number(process.env.WORKER_POLL_MS ?? 5000),
  maxConcurrentJobs: Number(process.env.MAX_CONCURRENT_JOBS ?? 1),
  maxJobMinutes: Number(process.env.MAX_JOB_MINUTES ?? 30),
  maxStepsPerJob: Number(process.env.MAX_STEPS_PER_JOB ?? 12),
};
