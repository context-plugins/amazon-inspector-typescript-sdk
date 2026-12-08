import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentFilterSchema, type AgentFilter } from "./agent-filter.js";

export type ListAssessmentRunAgentsRequest = {
  /** The ARN that specifies the assessment run whose agents you want to list. */
  assessmentRunArn: string;
  filter?: AgentFilter;
  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on
   * your first call to the ListAssessmentRunAgents action. Subsequent calls to the action fill
   * nextToken in the request with the value of NextToken from the previous response to continue
   * listing data.
   */
  nextToken?: string;
  /**
   * You can use this parameter to indicate the maximum number of items that you want in the
   * response. The default value is 10. The maximum value is 500.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssessmentRunAgentsRequestSchema: Schema<ListAssessmentRunAgentsRequest> =
  s.object<ListAssessmentRunAgentsRequest>(
    {
      assessmentRunArn: s.string(),
      filter: s.optional(s.lazy(() => agentFilterSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
