import { config } from "./runtime/config.js";
export function assertSafeGoal(goal: string): void {
  if (!goal.trim()) throw new Error("Job goal cannot be empty.");
  if (goal.length > 2000) throw new Error("Job goal is too long (max 2000 characters).");
}
export const limits = { maxJobMinutes: config.maxJobMinutes, maxStepsPerJob: config.maxStepsPerJob };
