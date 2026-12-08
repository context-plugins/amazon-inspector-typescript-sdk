import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current health state of the agent. */
export const AgentHealthAssessmentRunAgent = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
  Unknown: "UNKNOWN",
} as const;
export type AgentHealthAssessmentRunAgent =
  | (typeof AgentHealthAssessmentRunAgent)[keyof typeof AgentHealthAssessmentRunAgent]
  | (string & {});

export const agentHealthAssessmentRunAgentSchema: EnumSchema<AgentHealthAssessmentRunAgent> =
  s.enumOf<AgentHealthAssessmentRunAgent>(AgentHealthAssessmentRunAgent);
