import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EncryptionkeyUpdateRequest = {
  /** A KMS key ID for the encryption key. */
  kmsKeyId: string;
  /** The scan type for the encryption key. */
  scanType: string;
  /** The resource type for the encryption key. */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionkeyUpdateRequestSchema: Schema<EncryptionkeyUpdateRequest> =
  s.object<EncryptionkeyUpdateRequest>(
    {
      kmsKeyId: s.string(),
      scanType: s.string(),
      resourceType: s.string(),
    },
    { additionalProperties: s.json() },
  );
