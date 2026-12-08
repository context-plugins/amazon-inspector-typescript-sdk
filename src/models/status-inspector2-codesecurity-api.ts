import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the code security integration. */
export const StatusInspector2CodesecurityApi = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Disabling: "DISABLING",
} as const;
export type StatusInspector2CodesecurityApi =
  | (typeof StatusInspector2CodesecurityApi)[keyof typeof StatusInspector2CodesecurityApi]
  | (string & {});

export const statusInspector2CodesecurityApiSchema: EnumSchema<StatusInspector2CodesecurityApi> =
  s.enumOf<StatusInspector2CodesecurityApi>(StatusInspector2CodesecurityApi);
