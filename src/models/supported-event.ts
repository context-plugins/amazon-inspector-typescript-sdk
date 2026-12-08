import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SupportedEvent = {
  PullRequest: "PULL_REQUEST",
  Push: "PUSH",
} as const;
export type SupportedEvent = (typeof SupportedEvent)[keyof typeof SupportedEvent] | (string & {});

export const supportedEventSchema: EnumSchema<SupportedEvent> = s.enumOf<SupportedEvent>(SupportedEvent);
