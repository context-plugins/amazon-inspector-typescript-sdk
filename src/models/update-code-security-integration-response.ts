import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateCodeSecurityIntegrationResponseSchema,
  type StatusUpdateCodeSecurityIntegrationResponse,
} from "./status-update-code-security-integration-response.js";

export type UpdateCodeSecurityIntegrationResponse = {
  /** The Amazon Resource Name (ARN) of the updated code security integration. */
  integrationArn: string;
  /** The current status of the updated code security integration. */
  status: StatusUpdateCodeSecurityIntegrationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCodeSecurityIntegrationResponseSchema: Schema<UpdateCodeSecurityIntegrationResponse> =
  s.object<UpdateCodeSecurityIntegrationResponse>(
    {
      integrationArn: s.string(),
      status: statusUpdateCodeSecurityIntegrationResponseSchema,
    },
    { additionalProperties: s.json() },
  );
