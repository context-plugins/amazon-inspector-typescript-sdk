import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the validation failure. */
export const Reason = {
  FailedToGenerateSbom: "FAILED_TO_GENERATE_SBOM",
  Other: "OTHER",
} as const;
export type Reason = (typeof Reason)[keyof typeof Reason] | (string & {});

export const reasonSchema: EnumSchema<Reason> = s.enumOf<Reason>(Reason);
