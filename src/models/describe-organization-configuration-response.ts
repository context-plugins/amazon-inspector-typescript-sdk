import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoEnableSchema, type AutoEnable } from "./auto-enable.js";

export type DescribeOrganizationConfigurationResponse = {
  autoEnable?: AutoEnable;
  /**
   * Represents whether your organization has reached the maximum Amazon Web Services account limit
   * for Amazon Inspector.
   */
  maxAccountLimitReached?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOrganizationConfigurationResponseSchema: Schema<DescribeOrganizationConfigurationResponse> =
  s.object<DescribeOrganizationConfigurationResponse>(
    {
      autoEnable: s.optional(s.lazy(() => autoEnableSchema)),
      maxAccountLimitReached: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
