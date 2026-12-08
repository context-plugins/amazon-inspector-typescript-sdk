import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateExclusionsPreviewRequest = {
  /**
   * The ARN that specifies the assessment template for which you want to create an exclusions
   * preview.
   */
  assessmentTemplateArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createExclusionsPreviewRequestSchema: Schema<CreateExclusionsPreviewRequest> =
  s.object<CreateExclusionsPreviewRequest>(
    {
      assessmentTemplateArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
