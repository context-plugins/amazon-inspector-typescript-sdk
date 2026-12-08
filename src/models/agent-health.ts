import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AgentHealth = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
  Unknown: "UNKNOWN",
} as const;
export type AgentHealth = (typeof AgentHealth)[keyof typeof AgentHealth] | (string & {});

export const agentHealthSchema: EnumSchema<AgentHealth> = s.enumOf<AgentHealth>(AgentHealth);
