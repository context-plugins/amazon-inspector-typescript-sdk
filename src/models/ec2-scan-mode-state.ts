import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2ScanModeState = {
  /** The scan method that is applied to the instance. */
  scanMode?: string;
  /** The status of the Amazon EC2 scan mode setting. */
  scanModeStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2ScanModeStateSchema: Schema<Ec2ScanModeState> = s.object<Ec2ScanModeState>(
  {
    scanMode: s.optional(s.string()),
    scanModeStatus: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
