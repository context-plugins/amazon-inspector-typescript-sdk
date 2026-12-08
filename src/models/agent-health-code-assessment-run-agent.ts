import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The detailed health state of the agent. */
export const AgentHealthCodeAssessmentRunAgent = {
  Idle: "IDLE",
  Running: "RUNNING",
  Shutdown: "SHUTDOWN",
  Unhealthy: "UNHEALTHY",
  Throttled: "THROTTLED",
  Unknown: "UNKNOWN",
} as const;
export type AgentHealthCodeAssessmentRunAgent =
  | (typeof AgentHealthCodeAssessmentRunAgent)[keyof typeof AgentHealthCodeAssessmentRunAgent]
  | (string & {});

export const agentHealthCodeAssessmentRunAgentSchema: EnumSchema<AgentHealthCodeAssessmentRunAgent> =
  s.enumOf<AgentHealthCodeAssessmentRunAgent>(AgentHealthCodeAssessmentRunAgent);
