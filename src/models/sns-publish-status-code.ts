import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status code of the SNS notification. */
export const SnsPublishStatusCode = {
  Success: "SUCCESS",
  TopicDoesNotExist: "TOPIC_DOES_NOT_EXIST",
  AccessDenied: "ACCESS_DENIED",
  InternalError: "INTERNAL_ERROR",
} as const;
export type SnsPublishStatusCode =
  | (typeof SnsPublishStatusCode)[keyof typeof SnsPublishStatusCode]
  | (string & {});

export const snsPublishStatusCodeSchema: EnumSchema<SnsPublishStatusCode> =
  s.enumOf<SnsPublishStatusCode>(SnsPublishStatusCode);
