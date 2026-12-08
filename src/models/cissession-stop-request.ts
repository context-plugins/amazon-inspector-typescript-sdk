import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stopCisSessionMessageSchema, type StopCisSessionMessage } from "./stop-cis-session-message.js";

export type CissessionStopRequest = {
  /** A unique identifier for the scan job. */
  scanJobId: string;
  /** The unique token that identifies the CIS session. */
  sessionToken: string;
  message: StopCisSessionMessage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cissessionStopRequestSchema: Schema<CissessionStopRequest> = s.object<CissessionStopRequest>(
  {
    scanJobId: s.string(),
    sessionToken: s.string(),
    message: stopCisSessionMessageSchema,
  },
  { additionalProperties: s.json() },
);
