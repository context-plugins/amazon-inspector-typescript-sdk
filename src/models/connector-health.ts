import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorStatusSchema, type ConnectorStatus } from "./connector-status.js";

export type ConnectorHealth = {
  /** The health status of the connector. */
  connectorStatus: ConnectorStatus;
  /** The date and time when the connector health was last checked. */
  lastCheckedAt: string;
  /** A message providing additional details about the connector health status. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorHealthSchema: Schema<ConnectorHealth> = s.object<ConnectorHealth>(
  {
    connectorStatus: connectorStatusSchema,
    lastCheckedAt: s.string(),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
