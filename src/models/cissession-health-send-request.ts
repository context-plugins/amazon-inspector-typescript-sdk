import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CissessionHealthSendRequest = {
  /** A unique identifier for the scan job. */
  scanJobId: string;
  /** The unique token that identifies the CIS session. */
  sessionToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cissessionHealthSendRequestSchema: Schema<CissessionHealthSendRequest> =
  s.object<CissessionHealthSendRequest>(
    {
      scanJobId: s.string(),
      sessionToken: s.string(),
    },
    { additionalProperties: s.json() },
  );
