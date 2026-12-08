import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkPathSchema, type NetworkPath } from "./network-path.js";
import { portRangeSchema, type PortRange } from "./port-range.js";

export type NetworkReachabilityDetails = {
  openPortRange: PortRange;
  /** The protocol associated with a finding. */
  protocol: string;
  networkPath: NetworkPath;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkReachabilityDetailsSchema: Schema<NetworkReachabilityDetails> =
  s.object<NetworkReachabilityDetails>(
    {
      openPortRange: portRangeSchema,
      protocol: s.string(),
      networkPath: networkPathSchema,
    },
    { additionalProperties: s.json() },
  );
