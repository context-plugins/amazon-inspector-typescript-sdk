import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSecurityResourceSchema, type CodeSecurityResource } from "./code-security-resource.js";

export type CodesecurityScanStartRequest = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Exactly one member is set. */
  resource: CodeSecurityResource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codesecurityScanStartRequestSchema: Schema<CodesecurityScanStartRequest> =
  s.object<CodesecurityScanStartRequest>(
    {
      clientToken: s.optional(s.string()),
      resource: codeSecurityResourceSchema,
    },
    { additionalProperties: s.json() },
  );
