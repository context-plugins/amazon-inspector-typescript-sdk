import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  localeDescribeRulesPackagesRequestSchema,
  type LocaleDescribeRulesPackagesRequest,
} from "./locale-describe-rules-packages-request.js";

export type DescribeRulesPackagesRequest = {
  /** The ARN that specifies the rules package that you want to describe. */
  rulesPackageArns: string[];
  /** The locale that you want to translate a rules package description into. */
  locale?: LocaleDescribeRulesPackagesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRulesPackagesRequestSchema: Schema<DescribeRulesPackagesRequest> =
  s.object<DescribeRulesPackagesRequest>(
    {
      rulesPackageArns: s.array(s.string()),
      locale: s.optional(s.lazy(() => localeDescribeRulesPackagesRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
