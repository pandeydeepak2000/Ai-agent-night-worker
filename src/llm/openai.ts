import { config } from "../runtime/config.js";
import type { PlannedTask } from "../agents.js";

interface ChatCompletionResponse {
  choices?: Array<{ message?: { content?: string | null } }>;
}
export async function createPlan(goal: string): Promise<PlannedTask[] | null> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    signal: AbortSignal.timeout(45_000),
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "You are the planning agent for a supervised software automation worker. Return JSON only: {\"tasks\":[{\"title\":string,\"description\":string,\"requiresApproval\":boolean}]}. Create 3-8 concrete, ordered tasks. Mark requiresApproval true for any code modification, shell command, browser interaction, GitHub write, deployment, purchase, account change, or external side effect. Do not claim to execute anything. Never request secrets in task descriptions." },
        { role: "user", content: goal }
      ]
    })
  });
  if (!response.ok) throw new Error(`OpenAI planning request failed: HTTP ${response.status}`);
  const data = await response.json() as ChatCompletionResponse;
  const raw = data.choices?.[0]?.message?.content;
  if (!raw) throw new Error("OpenAI returned an empty planning response.");
  const parsed = JSON.parse(raw) as { tasks?: unknown };
  if (!Array.isArray(parsed.tasks)) throw new Error("Planner response did not contain a tasks array.");
  const tasks = parsed.tasks.slice(0, config.maxStepsPerJob).map((item: any) => {
    if (!item || typeof item.title !== "string" || typeof item.description !== "string") {
      throw new Error("Planner returned an invalid task.");
    }
    return {
      title: item.title.slice(0, 120),
      description: item.description.slice(0, 1200),
      requiresApproval: item.requiresApproval === true
    };
  });
  if (tasks.length === 0) throw new Error("Planner returned no usable tasks.");
  return tasks;
}
