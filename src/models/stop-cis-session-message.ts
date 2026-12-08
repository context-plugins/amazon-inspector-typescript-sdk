import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computePlatformSchema, type ComputePlatform } from "./compute-platform.js";
import {
  statusStopCisSessionMessageSchema,
  type StatusStopCisSessionMessage,
} from "./status-stop-cis-session-message.js";
import { stopCisMessageProgressSchema, type StopCisMessageProgress } from "./stop-cis-message-progress.js";

export type StopCisSessionMessage = {
  /** The status of the message. */
  status: StatusStopCisSessionMessage;
  /** The reason for the message. */
  reason?: string;
  progress: StopCisMessageProgress;
  computePlatform?: ComputePlatform;
  /** The message benchmark version. */
  benchmarkVersion?: string;
  /** The message benchmark profile. */
  benchmarkProfile?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopCisSessionMessageSchema: Schema<StopCisSessionMessage> = s.object<StopCisSessionMessage>(
  {
    status: statusStopCisSessionMessageSchema,
    reason: s.optional(s.string()),
    progress: stopCisMessageProgressSchema,
    computePlatform: s.optional(s.lazy(() => computePlatformSchema)),
    benchmarkVersion: s.optional(s.string()),
    benchmarkProfile: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
