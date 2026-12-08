import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateIntegrationDetailsSchema,
  type UpdateIntegrationDetails,
} from "./update-integration-details.js";

export type CodesecurityIntegrationUpdateRequest = {
  /** The Amazon Resource Name (ARN) of the code security integration to update. */
  integrationArn: string;
  /** Exactly one member is set. */
  details: UpdateIntegrationDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codesecurityIntegrationUpdateRequestSchema: Schema<CodesecurityIntegrationUpdateRequest> =
  s.object<CodesecurityIntegrationUpdateRequest>(
    {
      integrationArn: s.string(),
      details: updateIntegrationDetailsSchema,
    },
    { additionalProperties: s.json() },
  );
