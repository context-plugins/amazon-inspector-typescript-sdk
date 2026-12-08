import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusInspector2CodesecurityApiSchema,
  type StatusInspector2CodesecurityApi,
} from "./status-inspector2-codesecurity-api.js";
import { typeSchema, type Type } from "./type.js";

export type GetCodeSecurityIntegrationResponse = {
  /** The Amazon Resource Name (ARN) of the code security integration. */
  integrationArn: string;
  /** The name of the code security integration. */
  name: string;
  /** The type of repository provider for the integration. */
  type: Type;
  /** The current status of the code security integration. */
  status: StatusInspector2CodesecurityApi;
  /** The reason for the current status of the code security integration. */
  statusReason: string;
  /** The timestamp when the code security integration was created. */
  createdOn: string;
  /** The timestamp when the code security integration was last updated. */
  lastUpdateOn: string;
  /**
   * The URL used to authorize the integration with the repository provider. This is only returned
   * if reauthorization is required to fix a connection issue. Otherwise, it is null.
   */
  authorizationUrl?: string;
  /** The tags associated with the code security integration. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCodeSecurityIntegrationResponseSchema: Schema<GetCodeSecurityIntegrationResponse> =
  s.object<GetCodeSecurityIntegrationResponse>(
    {
      integrationArn: s.string(),
      name: s.string(),
      type: typeSchema,
      status: statusInspector2CodesecurityApiSchema,
      statusReason: s.string(),
      createdOn: s.string(),
      lastUpdateOn: s.string(),
      authorizationUrl: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
