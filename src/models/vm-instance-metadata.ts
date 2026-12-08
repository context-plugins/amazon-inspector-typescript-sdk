import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VmInstanceMetadata = {
  /** The tags associated with the VM instance. */
  tags?: Record<string, string>;
  /** The platform of the VM instance. */
  platform?: string;
  /** The inventory hash of the VM instance. */
  inventoryHash?: string;
  /** The image reference of the VM instance. */
  vmImageReference?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vmInstanceMetadataSchema: Schema<VmInstanceMetadata> = s.object<VmInstanceMetadata>(
  {
    tags: s.optional(s.record(s.string(), s.string())),
    platform: s.optional(s.string()),
    inventoryHash: s.optional(s.string()),
    vmImageReference: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
