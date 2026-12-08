import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The repository event that triggers continuous integration scans for the project. */
export const SupportedEventInspector2CoverageApi = {
  PullRequest: "PULL_REQUEST",
  Push: "PUSH",
} as const;
export type SupportedEventInspector2CoverageApi =
  | (typeof SupportedEventInspector2CoverageApi)[keyof typeof SupportedEventInspector2CoverageApi]
  | (string & {});

export const supportedEventInspector2CoverageApiSchema: EnumSchema<SupportedEventInspector2CoverageApi> =
  s.enumOf<SupportedEventInspector2CoverageApi>(SupportedEventInspector2CoverageApi);
