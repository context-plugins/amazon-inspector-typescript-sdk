import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CodesecurityIntegrationGetRequest = {
  /** The Amazon Resource Name (ARN) of the code security integration to retrieve. */
  integrationArn: string;
  /** The tags associated with the code security integration. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codesecurityIntegrationGetRequestSchema: Schema<CodesecurityIntegrationGetRequest> =
  s.object<CodesecurityIntegrationGetRequest>(
    {
      integrationArn: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
