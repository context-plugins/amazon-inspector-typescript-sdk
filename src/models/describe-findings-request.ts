import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { localeSchema, type Locale } from "./locale.js";

export type DescribeFindingsRequest = {
  /** The ARN that specifies the finding that you want to describe. */
  findingArns: string[];
  /**
   * The locale into which you want to translate a finding description, recommendation, and the
   * short description that identifies the finding.
   */
  locale?: Locale;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFindingsRequestSchema: Schema<DescribeFindingsRequest> =
  s.object<DescribeFindingsRequest>(
    {
      findingArns: s.array(s.string()),
      locale: s.optional(s.lazy(() => localeSchema)),
    },
    { additionalProperties: s.json() },
  );
