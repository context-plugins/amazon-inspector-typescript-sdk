import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  localeInspector2OperationsApiSchema,
  type LocaleInspector2OperationsApi,
} from "./locale-inspector2-operations-api.js";

export type GetExclusionsPreviewRequest = {
  /**
   * The ARN that specifies the assessment template for which the exclusions preview was requested.
   */
  assessmentTemplateArn: string;
  /** The unique identifier associated of the exclusions preview. */
  previewToken: string;
  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on
   * your first call to the GetExclusionsPreviewRequest action. Subsequent calls to the action fill
   * nextToken in the request with the value of nextToken from the previous response to continue
   * listing data.
   */
  nextToken?: string;
  /**
   * You can use this parameter to indicate the maximum number of items you want in the response.
   * The default value is 100. The maximum value is 500.
   */
  maxResults?: number;
  /**
   * The locale into which you want to translate the exclusion's title, description, and
   * recommendation.
   */
  locale?: LocaleInspector2OperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getExclusionsPreviewRequestSchema: Schema<GetExclusionsPreviewRequest> =
  s.object<GetExclusionsPreviewRequest>(
    {
      assessmentTemplateArn: s.string(),
      previewToken: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      locale: s.optional(s.lazy(() => localeInspector2OperationsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
