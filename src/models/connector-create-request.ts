import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { providerDetailCreateSchema, type ProviderDetailCreate } from "./provider-detail-create.js";

export type ConnectorCreateRequest = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no
   * more than one time. If this token matches a previous request, the service ignores the request
   * but does not return an error.
   */
  clientToken?: string;
  /** The name of the connector. */
  name: string;
  /** The cloud provider for the connector. @default "AZURE" */
  provider?: "AZURE";
  /** A description of the connector. */
  description?: string;
  /** Exactly one member is set. */
  providerDetail: ProviderDetailCreate;
  /** The tags to apply to the connector. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorCreateRequestSchema: Schema<ConnectorCreateRequest> = s.object<ConnectorCreateRequest>(
  {
    clientToken: s.optional(s.string()),
    name: s.string(),
    provider: s.defaulted(s.literal("AZURE"), "AZURE"),
    description: s.optional(s.string()),
    providerDetail: providerDetailCreateSchema,
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
