import "dotenv/config";
import { config } from "./runtime/config.js";
console.log("AI Agent Night Worker");
console.log(`Queue polling: every ${config.pollMs}ms; max job runtime: ${config.maxJobMinutes} minutes.`);
console.log('Use "npm run cli -- add \\"your task\\"" to enqueue work.');
console.log('Use "npm run worker" to start the persistent worker.');
