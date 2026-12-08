import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ContinuousIntegrationScanSupportedEvent = {
  PullRequest: "PULL_REQUEST",
  Push: "PUSH",
} as const;
export type ContinuousIntegrationScanSupportedEvent =
  | (typeof ContinuousIntegrationScanSupportedEvent)[keyof typeof ContinuousIntegrationScanSupportedEvent]
  | (string & {});

export const continuousIntegrationScanSupportedEventSchema: EnumSchema<ContinuousIntegrationScanSupportedEvent> =
  s.enumOf<ContinuousIntegrationScanSupportedEvent>(ContinuousIntegrationScanSupportedEvent);
