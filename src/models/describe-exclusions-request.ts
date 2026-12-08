import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  localeInspector2OperationsApiSchema,
  type LocaleInspector2OperationsApi,
} from "./locale-inspector2-operations-api.js";

export type DescribeExclusionsRequest = {
  /** The list of ARNs that specify the exclusions that you want to describe. */
  exclusionArns: string[];
  /**
   * The locale into which you want to translate the exclusion's title, description, and
   * recommendation.
   */
  locale?: LocaleInspector2OperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeExclusionsRequestSchema: Schema<DescribeExclusionsRequest> =
  s.object<DescribeExclusionsRequest>(
    {
      exclusionArns: s.array(s.string()),
      locale: s.optional(s.lazy(() => localeInspector2OperationsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
