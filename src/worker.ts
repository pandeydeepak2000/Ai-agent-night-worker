import "dotenv/config";
import { nextPending } from "./runtime/orchestrator.js";
import { runJob } from "./runtime/runner.js";
import { config } from "./runtime/config.js";
import { ensureStore } from "./runtime/store.js";

let stopping = false;
process.on("SIGINT", () => { stopping = true; });
process.on("SIGTERM", () => { stopping = true; });

async function main() {
  await ensureStore();
  console.log("[Night Worker] started; polling persistent queue.");
  while (!stopping) {
    const job = await nextPending();
    if (job) {
      console.log(`[Orchestrator] starting ${job.id}`);
      await runJob(job);
      console.log(`[Orchestrator] ${job.id}: ${job.status}`);
    } else {
      await new Promise(resolve => setTimeout(resolve, config.pollMs));
    }
  }
  console.log("[Night Worker] stopped gracefully.");
}
main().catch(error => { console.error(error); process.exitCode = 1; });
