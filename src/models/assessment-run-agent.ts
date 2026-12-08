import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentHealthAssessmentRunAgentSchema,
  type AgentHealthAssessmentRunAgent,
} from "./agent-health-assessment-run-agent.js";
import {
  agentHealthCodeAssessmentRunAgentSchema,
  type AgentHealthCodeAssessmentRunAgent,
} from "./agent-health-code-assessment-run-agent.js";
import { telemetryMetadataSchema, type TelemetryMetadata } from "./telemetry-metadata.js";

export type AssessmentRunAgent = {
  /** The AWS account of the EC2 instance where the agent is installed. */
  agentId: string;
  /** The ARN of the assessment run that is associated with the agent. */
  assessmentRunArn: string;
  /** The current health state of the agent. */
  agentHealth: AgentHealthAssessmentRunAgent;
  /** The detailed health state of the agent. */
  agentHealthCode: AgentHealthCodeAssessmentRunAgent;
  /** The description for the agent health code. */
  agentHealthDetails?: string;
  /** The Auto Scaling group of the EC2 instance that is specified by the agent ID. */
  autoScalingGroup?: string;
  /** The Amazon Inspector application data metrics that are collected by the agent. */
  telemetryMetadata: TelemetryMetadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentRunAgentSchema: Schema<AssessmentRunAgent> = s.object<AssessmentRunAgent>(
  {
    agentId: s.string(),
    assessmentRunArn: s.string(),
    agentHealth: agentHealthAssessmentRunAgentSchema,
    agentHealthCode: agentHealthCodeAssessmentRunAgentSchema,
    agentHealthDetails: s.optional(s.string()),
    autoScalingGroup: s.optional(s.string()),
    telemetryMetadata: s.array(s.lazy(() => telemetryMetadataSchema)),
  },
  { additionalProperties: s.json() },
);
