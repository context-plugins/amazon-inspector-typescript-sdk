import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentHealthCodeSchema, type AgentHealthCode } from "./agent-health-code.js";
import { agentHealthSchema, type AgentHealth } from "./agent-health.js";

export type AgentFilter = {
  /** The current health state of the agent. Values can be set to HEALTHY or UNHEALTHY. */
  agentHealths: AgentHealth[];
  /**
   * The detailed health state of the agent. Values can be set to IDLE, RUNNING, SHUTDOWN,
   * UNHEALTHY, THROTTLED, and UNKNOWN.
   */
  agentHealthCodes: AgentHealthCode[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentFilterSchema: Schema<AgentFilter> = s.object<AgentFilter>(
  {
    agentHealths: s.array(s.lazy(() => agentHealthSchema)),
    agentHealthCodes: s.array(s.lazy(() => agentHealthCodeSchema)),
  },
  { additionalProperties: s.json() },
);
