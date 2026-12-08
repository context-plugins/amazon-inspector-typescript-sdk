import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createIntegrationDetailSchema, type CreateIntegrationDetail } from "./create-integration-detail.js";
import { typeSchema, type Type } from "./type.js";

export type CodesecurityIntegrationCreateRequest = {
  /** The name of the code security integration. */
  name: string;
  /** The type of repository provider for the integration. */
  type: Type;
  /** Exactly one member is set. */
  details?: CreateIntegrationDetail;
  /** The tags to apply to the code security integration. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codesecurityIntegrationCreateRequestSchema: Schema<CodesecurityIntegrationCreateRequest> =
  s.object<CodesecurityIntegrationCreateRequest>(
    {
      name: s.string(),
      type: typeSchema,
      details: s.optional(s.lazy(() => createIntegrationDetailSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
