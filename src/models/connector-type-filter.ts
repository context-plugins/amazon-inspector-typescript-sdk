import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  valueInspector2ConnectorApiSchema,
  type ValueInspector2ConnectorApi,
} from "./value-inspector2-connector-api.js";

export type ConnectorTypeFilter = {
  /** The comparison operator for the connector type filter. @default "EQUALS" */
  comparison?: "EQUALS";
  /** The connector type value to filter by. */
  value: ValueInspector2ConnectorApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorTypeFilterSchema: Schema<ConnectorTypeFilter> = s.object<ConnectorTypeFilter>(
  {
    comparison: s.defaulted(s.literal("EQUALS"), "EQUALS"),
    value: valueInspector2ConnectorApiSchema,
  },
  { additionalProperties: s.json() },
);
