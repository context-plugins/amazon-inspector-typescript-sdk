import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCodeSecurityIntegrationResponse = {
  /** The Amazon Resource Name (ARN) of the deleted code security integration. */
  integrationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCodeSecurityIntegrationResponseSchema: Schema<DeleteCodeSecurityIntegrationResponse> =
  s.object<DeleteCodeSecurityIntegrationResponse>(
    {
      integrationArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
