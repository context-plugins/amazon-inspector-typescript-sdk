import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentRunAgentSchema, type AssessmentRunAgent } from "./assessment-run-agent.js";

export type ListAssessmentRunAgentsResponse = {
  /** A list of ARNs that specifies the agents returned by the action. */
  assessmentRunAgents: AssessmentRunAgent[];
  /**
   * When a response is generated, if there is more data to be listed, this parameter is present in
   * the response and contains the value to use for the nextToken parameter in a subsequent
   * pagination request. If there is no more data to be listed, this parameter is set to null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssessmentRunAgentsResponseSchema: Schema<ListAssessmentRunAgentsResponse> =
  s.object<ListAssessmentRunAgentsResponse>(
    {
      assessmentRunAgents: s.array(s.lazy(() => assessmentRunAgentSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
