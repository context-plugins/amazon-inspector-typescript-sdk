import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MachineImageDetails = {
  /** The machine image ID (e.g., ami-0abcdef1234567890) */
  machineImageId: string;
  /** Human-readable image name */
  name?: string;
  /** Account ID that owns the image */
  ownerAccountId?: string;
  /** OS platform (Linux/Windows) */
  platform?: string;
  /** CPU architecture (x86_64/arm64) */
  architecture?: string;
  /** When the image was created */
  creationDate?: Date;
  /** Image state (available/pending/deregistered) */
  state?: string;
  /** Whether the image is publicly shared */
  isPublic?: boolean;
  /** Root device type (ebs/instance-store) — AWS-specific */
  rootDeviceType?: string;
  /** Virtualization type (hvm/paravirtual) — AWS-specific */
  virtualizationType?: string;
  /** Source resource the image was created from (nullable) */
  sourceResourceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const machineImageDetailsSchema: Schema<MachineImageDetails> = s.object<MachineImageDetails>(
  {
    machineImageId: s.string(),
    name: s.optional(s.string()),
    ownerAccountId: s.optional(s.string()),
    platform: s.optional(s.string()),
    architecture: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    state: s.optional(s.string()),
    isPublic: s.optional(s.boolean()),
    rootDeviceType: s.optional(s.string()),
    virtualizationType: s.optional(s.string()),
    sourceResourceId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
