import "dotenv/config";
import { enqueue } from "./runtime/orchestrator.js";
import { listJobs } from "./runtime/store.js";

const [command, ...args] = process.argv.slice(2);
if (command === "add") {
  const goal = args.join(" ").trim();
  if (!goal) throw new Error('Usage: npm run cli -- add "Describe a task"');
  console.log(JSON.stringify(await enqueue(goal), null, 2));
} else if (command === "list") {
  console.log(JSON.stringify(await listJobs(), null, 2));
} else {
  console.log('Commands: add "<goal>" | list');
}
