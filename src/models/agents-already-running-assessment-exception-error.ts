import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentAlreadyRunningAssessmentSchema,
  type AgentAlreadyRunningAssessment,
} from "./agent-already-running-assessment.js";

export type AgentsAlreadyRunningAssessmentExceptionError = {
  /** Details of the exception error. */
  message: string;
  agents: AgentAlreadyRunningAssessment[];
  agentsTruncated: boolean;
  /** You can immediately retry your request. */
  canRetry: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentsAlreadyRunningAssessmentExceptionErrorSchema: Schema<AgentsAlreadyRunningAssessmentExceptionError> =
  s.object<AgentsAlreadyRunningAssessmentExceptionError>(
    {
      message: s.string(),
      agents: s.array(s.lazy(() => agentAlreadyRunningAssessmentSchema)),
      agentsTruncated: s.boolean(),
      canRetry: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
