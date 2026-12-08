import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectorArnFilter = {
  /** The comparison operator for the connector ARN filter. @default "EQUALS" */
  comparison?: "EQUALS";
  /** The connector ARN value to filter by. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorArnFilterSchema: Schema<ConnectorArnFilter> = s.object<ConnectorArnFilter>(
  {
    comparison: s.defaulted(s.literal("EQUALS"), "EQUALS"),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
