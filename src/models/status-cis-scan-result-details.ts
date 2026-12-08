import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The CIS scan result details' status. */
export const StatusCisScanResultDetails = {
  Passed: "PASSED",
  Failed: "FAILED",
  Skipped: "SKIPPED",
} as const;
export type StatusCisScanResultDetails =
  | (typeof StatusCisScanResultDetails)[keyof typeof StatusCisScanResultDetails]
  | (string & {});

export const statusCisScanResultDetailsSchema: EnumSchema<StatusCisScanResultDetails> =
  s.enumOf<StatusCisScanResultDetails>(StatusCisScanResultDetails);
