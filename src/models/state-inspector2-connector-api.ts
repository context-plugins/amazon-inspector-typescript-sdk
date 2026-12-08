import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the scope configuration. */
export const StateInspector2ConnectorApi = {
  Active: "ACTIVE",
  Pending: "PENDING",
  Error: "ERROR",
  Disabled: "DISABLED",
} as const;
export type StateInspector2ConnectorApi =
  | (typeof StateInspector2ConnectorApi)[keyof typeof StateInspector2ConnectorApi]
  | (string & {});

export const stateInspector2ConnectorApiSchema: EnumSchema<StateInspector2ConnectorApi> =
  s.enumOf<StateInspector2ConnectorApi>(StateInspector2ConnectorApi);
