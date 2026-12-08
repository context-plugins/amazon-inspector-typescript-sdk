import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failedItemDetailsSchema, type FailedItemDetails } from "./failed-item-details.js";
import { rulesPackageSchema, type RulesPackage } from "./rules-package.js";

export type DescribeRulesPackagesResponse = {
  /** Information about the rules package. */
  rulesPackages: RulesPackage[];
  /**
   * Rules package details that cannot be described. An error code is provided for each failed item.
   */
  failedItems: Record<string, FailedItemDetails>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRulesPackagesResponseSchema: Schema<DescribeRulesPackagesResponse> =
  s.object<DescribeRulesPackagesResponse>(
    {
      rulesPackages: s.array(s.lazy(() => rulesPackageSchema)),
      failedItems: s.record(
        s.string(),
        s.lazy(() => failedItemDetailsSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
