import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsConfigConnectorArnFilter = {
  /**
   * The comparison operator for the Amazon Web Services Config connector ARN filter.
   *
   * @default "EQUALS"
   */
  comparison?: "EQUALS";
  /** The Amazon Web Services Config connector ARN value to filter by. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsConfigConnectorArnFilterSchema: Schema<AwsConfigConnectorArnFilter> =
  s.object<AwsConfigConnectorArnFilter>(
    {
      comparison: s.defaulted(s.literal("EQUALS"), "EQUALS"),
      value: s.string(),
    },
    { additionalProperties: s.json() },
  );
