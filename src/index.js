
import { plannerAgent } from "./agents/planner.js";
import { executionAgent } from "./agents/execution.js";

const goal = "一年内完成 AI SaaS 创业";

console.log("\n🚀 LifeFlow OS Pro\n");

const plan = plannerAgent(goal);

console.log(plan);

console.log("\n📅 Daily Tasks\n");

console.log(executionAgent());
