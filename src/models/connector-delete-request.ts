import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectorDeleteRequest = {
  /** The Amazon Resource Name (ARN) of the connector to delete. */
  connectorArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorDeleteRequestSchema: Schema<ConnectorDeleteRequest> = s.object<ConnectorDeleteRequest>(
  {
    connectorArn: s.string(),
  },
  { additionalProperties: s.json() },
);
