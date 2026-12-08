import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AgentHealthCode = {
  Idle: "IDLE",
  Running: "RUNNING",
  Shutdown: "SHUTDOWN",
  Unhealthy: "UNHEALTHY",
  Throttled: "THROTTLED",
  Unknown: "UNKNOWN",
} as const;
export type AgentHealthCode = (typeof AgentHealthCode)[keyof typeof AgentHealthCode] | (string & {});

export const agentHealthCodeSchema: EnumSchema<AgentHealthCode> = s.enumOf<AgentHealthCode>(AgentHealthCode);
