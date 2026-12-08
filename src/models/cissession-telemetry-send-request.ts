import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cisSessionMessageSchema, type CisSessionMessage } from "./cis-session-message.js";

export type CissessionTelemetrySendRequest = {
  /** A unique identifier for the scan job. */
  scanJobId: string;
  /** The unique token that identifies the CIS session. */
  sessionToken: string;
  /** The CIS session telemetry messages. */
  messages: CisSessionMessage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cissessionTelemetrySendRequestSchema: Schema<CissessionTelemetrySendRequest> =
  s.object<CissessionTelemetrySendRequest>(
    {
      scanJobId: s.string(),
      sessionToken: s.string(),
      messages: s.array(s.lazy(() => cisSessionMessageSchema)),
    },
    { additionalProperties: s.json() },
  );
