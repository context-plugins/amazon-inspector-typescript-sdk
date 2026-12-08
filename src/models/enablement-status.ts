import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The enablement status of the connector, which indicates whether the connector is active and
 * scanning resources.
 */
export const EnablementStatus = {
  Enabled: "ENABLED",
  PendingEnablement: "PENDING_ENABLEMENT",
  FailedToEnable: "FAILED_TO_ENABLE",
  PendingUpdate: "PENDING_UPDATE",
  FailedToUpdate: "FAILED_TO_UPDATE",
  PendingDeletion: "PENDING_DELETION",
  Deleted: "DELETED",
  FailedToDelete: "FAILED_TO_DELETE",
} as const;
export type EnablementStatus = (typeof EnablementStatus)[keyof typeof EnablementStatus] | (string & {});

export const enablementStatusSchema: EnumSchema<EnablementStatus> =
  s.enumOf<EnablementStatus>(EnablementStatus);
