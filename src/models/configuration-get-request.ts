import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfigurationGetRequest = {
  /**
   * The 12-digit Amazon Web Services account ID of the member account whose scan configuration you
   * want to retrieve. When specified, you must be the delegated administrator for this member
   * account. If not specified, the operation returns your own configuration.
   */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationGetRequestSchema: Schema<ConfigurationGetRequest> =
  s.object<ConfigurationGetRequest>(
    {
      accountId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
