import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusInspector2CodesecurityApiSchema,
  type StatusInspector2CodesecurityApi,
} from "./status-inspector2-codesecurity-api.js";

export type CreateCodeSecurityIntegrationResponse = {
  /** The Amazon Resource Name (ARN) of the created code security integration. */
  integrationArn: string;
  /** The current status of the code security integration. */
  status: StatusInspector2CodesecurityApi;
  /** The URL used to authorize the integration with the repository provider. */
  authorizationUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCodeSecurityIntegrationResponseSchema: Schema<CreateCodeSecurityIntegrationResponse> =
  s.object<CreateCodeSecurityIntegrationResponse>(
    {
      integrationArn: s.string(),
      status: statusInspector2CodesecurityApiSchema,
      authorizationUrl: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
