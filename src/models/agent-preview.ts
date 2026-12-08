import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentHealthAgentPreviewSchema, type AgentHealthAgentPreview } from "./agent-health-agent-preview.js";

export type AgentPreview = {
  /** The hostname of the EC2 instance on which the Amazon Inspector Agent is installed. */
  hostname?: string;
  /** The ID of the EC2 instance where the agent is installed. */
  agentId: string;
  /** The Auto Scaling group for the EC2 instance where the agent is installed. */
  autoScalingGroup?: string;
  /** The health status of the Amazon Inspector Agent. */
  agentHealth?: AgentHealthAgentPreview;
  /** The version of the Amazon Inspector Agent. */
  agentVersion?: string;
  /**
   * The operating system running on the EC2 instance on which the Amazon Inspector Agent is
   * installed.
   */
  operatingSystem?: string;
  /**
   * The kernel version of the operating system running on the EC2 instance on which the Amazon
   * Inspector Agent is installed.
   */
  kernelVersion?: string;
  /** The IP address of the EC2 instance on which the Amazon Inspector Agent is installed. */
  ipv4Address?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentPreviewSchema: Schema<AgentPreview> = s.object<AgentPreview>(
  {
    hostname: s.optional(s.string()),
    agentId: s.string(),
    autoScalingGroup: s.optional(s.string()),
    agentHealth: s.optional(s.lazy(() => agentHealthAgentPreviewSchema)),
    agentVersion: s.optional(s.string()),
    operatingSystem: s.optional(s.string()),
    kernelVersion: s.optional(s.string()),
    ipv4Address: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
