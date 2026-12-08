import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateExclusionsPreviewResponse = {
  /**
   * Specifies the unique identifier of the requested exclusions preview. You can use the unique
   * identifier to retrieve the exclusions preview when running the GetExclusionsPreview API.
   */
  previewToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createExclusionsPreviewResponseSchema: Schema<CreateExclusionsPreviewResponse> =
  s.object<CreateExclusionsPreviewResponse>(
    {
      previewToken: s.string(),
    },
    { additionalProperties: s.json() },
  );
