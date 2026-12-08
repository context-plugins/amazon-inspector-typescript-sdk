import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exclusionPreviewSchema, type ExclusionPreview } from "./exclusion-preview.js";
import { previewStatusSchema, type PreviewStatus } from "./preview-status.js";

export type GetExclusionsPreviewResponse = {
  /** Specifies the status of the request to generate an exclusions preview. */
  previewStatus: PreviewStatus;
  /** Information about the exclusions included in the preview. */
  exclusionPreviews?: ExclusionPreview[];
  /**
   * When a response is generated, if there is more data to be listed, this parameters is present in
   * the response and contains the value to use for the nextToken parameter in a subsequent
   * pagination request. If there is no more data to be listed, this parameter is set to null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getExclusionsPreviewResponseSchema: Schema<GetExclusionsPreviewResponse> =
  s.object<GetExclusionsPreviewResponse>(
    {
      previewStatus: previewStatusSchema,
      exclusionPreviews: s.optional(s.array(s.lazy(() => exclusionPreviewSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
