import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The health status of the connector. */
export const ConnectorStatus = {
  Connected: "CONNECTED",
  Degraded: "DEGRADED",
  FailedToConnect: "FAILED_TO_CONNECT",
  PendingAuthorization: "PENDING_AUTHORIZATION",
  PendingConfiguration: "PENDING_CONFIGURATION",
  Unknown: "UNKNOWN",
} as const;
export type ConnectorStatus = (typeof ConnectorStatus)[keyof typeof ConnectorStatus] | (string & {});

export const connectorStatusSchema: EnumSchema<ConnectorStatus> = s.enumOf<ConnectorStatus>(ConnectorStatus);
