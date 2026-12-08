import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { providerDetailUpdateSchema, type ProviderDetailUpdate } from "./provider-detail-update.js";

export type ConnectorUpdateRequest = {
  /** The Amazon Resource Name (ARN) of the connector to update. */
  connectorArn: string;
  /** The updated description of the connector. */
  description?: string;
  /** Exactly one member is set. */
  providerDetail?: ProviderDetailUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorUpdateRequestSchema: Schema<ConnectorUpdateRequest> = s.object<ConnectorUpdateRequest>(
  {
    connectorArn: s.string(),
    description: s.optional(s.string()),
    providerDetail: s.optional(s.lazy(() => providerDetailUpdateSchema)),
  },
  { additionalProperties: s.json() },
);
