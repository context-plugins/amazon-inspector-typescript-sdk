import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CodesecurityIntegrationDeleteRequest = {
  /** The Amazon Resource Name (ARN) of the code security integration to delete. */
  integrationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codesecurityIntegrationDeleteRequestSchema: Schema<CodesecurityIntegrationDeleteRequest> =
  s.object<CodesecurityIntegrationDeleteRequest>(
    {
      integrationArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
