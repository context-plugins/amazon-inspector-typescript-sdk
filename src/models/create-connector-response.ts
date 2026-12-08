import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateConnectorResponse = {
  /** The Amazon Resource Name (ARN) of the created connector. */
  connectorArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createConnectorResponseSchema: Schema<CreateConnectorResponse> =
  s.object<CreateConnectorResponse>(
    {
      connectorArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
