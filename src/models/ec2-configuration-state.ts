import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ec2ScanModeStateSchema, type Ec2ScanModeState } from "./ec2-scan-mode-state.js";
import { vmScannerStateSchema, type VmScannerState } from "./vm-scanner-state.js";

export type Ec2ConfigurationState = {
  scanModeState?: Ec2ScanModeState;
  vmScannerState?: VmScannerState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2ConfigurationStateSchema: Schema<Ec2ConfigurationState> = s.object<Ec2ConfigurationState>(
  {
    scanModeState: s.optional(s.lazy(() => ec2ScanModeStateSchema)),
    vmScannerState: s.optional(s.lazy(() => vmScannerStateSchema)),
  },
  { additionalProperties: s.json() },
);
