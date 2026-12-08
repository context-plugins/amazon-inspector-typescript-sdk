import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VmScannerState = {
  /** Whether the VM scanner is activated. */
  activated?: boolean;
  /** The date and time the VM scanner was activated. */
  activatedAt?: Date;
  /** The status of the VM scanner. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vmScannerStateSchema: Schema<VmScannerState> = s.object<VmScannerState>(
  {
    activated: s.optional(s.boolean()),
    activatedAt: s.optional(s.dateTime()),
    status: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
