import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2Configuration = {
  /** The scan method that is applied to the instance. */
  scanMode: string;
  /** Whether to activate Amazon Inspector VM scanner for Amazon EC2 scanning. */
  activateVmScanner?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2ConfigurationSchema: Schema<Ec2Configuration> = s.object<Ec2Configuration>(
  {
    scanMode: s.string(),
    activateVmScanner: s.optional(s.boolean()),
    _keysMap: {
      activateVmScanner: "activateVMScanner",
    },
  },
  { additionalProperties: s.json() },
);
