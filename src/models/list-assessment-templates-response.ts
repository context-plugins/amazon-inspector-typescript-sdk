import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAssessmentTemplatesResponse = {
  /** A list of ARNs that specifies the assessment templates returned by the action. */
  assessmentTemplateArns: string[];
  /**
   * When a response is generated, if there is more data to be listed, this parameter is present in
   * the response and contains the value to use for the nextToken parameter in a subsequent
   * pagination request. If there is no more data to be listed, this parameter is set to null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssessmentTemplatesResponseSchema: Schema<ListAssessmentTemplatesResponse> =
  s.object<ListAssessmentTemplatesResponse>(
    {
      assessmentTemplateArns: s.array(s.string()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
