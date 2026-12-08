import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EncryptionkeyResetRequest = {
  /** The scan type the key encrypts. */
  scanType: string;
  /** The resource type the key encrypts. */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionkeyResetRequestSchema: Schema<EncryptionkeyResetRequest> =
  s.object<EncryptionkeyResetRequest>(
    {
      scanType: s.string(),
      resourceType: s.string(),
    },
    { additionalProperties: s.json() },
  );
