import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The health status of the Amazon Inspector Agent. */
export const AgentHealthAgentPreview = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
  Unknown: "UNKNOWN",
} as const;
export type AgentHealthAgentPreview =
  | (typeof AgentHealthAgentPreview)[keyof typeof AgentHealthAgentPreview]
  | (string & {});

export const agentHealthAgentPreviewSchema: EnumSchema<AgentHealthAgentPreview> =
  s.enumOf<AgentHealthAgentPreview>(AgentHealthAgentPreview);
