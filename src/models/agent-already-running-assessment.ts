import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgentAlreadyRunningAssessment = {
  /**
   * ID of the agent that is running on an EC2 instance that is already participating in another
   * started assessment run.
   */
  agentId: string;
  /** The ARN of the assessment run that has already been started. */
  assessmentRunArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentAlreadyRunningAssessmentSchema: Schema<AgentAlreadyRunningAssessment> =
  s.object<AgentAlreadyRunningAssessment>(
    {
      agentId: s.string(),
      assessmentRunArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
