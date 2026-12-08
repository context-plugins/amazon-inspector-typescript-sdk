import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { startCisSessionMessageSchema, type StartCisSessionMessage } from "./start-cis-session-message.js";

export type CissessionStartRequest = {
  /** A unique identifier for the scan job. */
  scanJobId: string;
  message: StartCisSessionMessage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cissessionStartRequestSchema: Schema<CissessionStartRequest> = s.object<CissessionStartRequest>(
  {
    scanJobId: s.string(),
    message: startCisSessionMessageSchema,
  },
  { additionalProperties: s.json() },
);
