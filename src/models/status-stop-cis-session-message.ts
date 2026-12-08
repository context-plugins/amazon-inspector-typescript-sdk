import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the message. */
export const StatusStopCisSessionMessage = {
  Success: "SUCCESS",
  Failed: "FAILED",
  Interrupted: "INTERRUPTED",
  UnsupportedOs: "UNSUPPORTED_OS",
} as const;
export type StatusStopCisSessionMessage =
  | (typeof StatusStopCisSessionMessage)[keyof typeof StatusStopCisSessionMessage]
  | (string & {});

export const statusStopCisSessionMessageSchema: EnumSchema<StatusStopCisSessionMessage> =
  s.enumOf<StatusStopCisSessionMessage>(StatusStopCisSessionMessage);
