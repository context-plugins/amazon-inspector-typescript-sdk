import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The CIS scan's status. */
export const Status = {
  Failed: "FAILED",
  Completed: "COMPLETED",
  Cancelled: "CANCELLED",
  InProgress: "IN_PROGRESS",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
