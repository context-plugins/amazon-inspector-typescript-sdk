import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The connector type value to filter by. */
export const ValueInspector2ConnectorApi = {
  CustomerManaged: "CUSTOMER_MANAGED",
  ServiceLinked: "SERVICE_LINKED",
} as const;
export type ValueInspector2ConnectorApi =
  | (typeof ValueInspector2ConnectorApi)[keyof typeof ValueInspector2ConnectorApi]
  | (string & {});

export const valueInspector2ConnectorApiSchema: EnumSchema<ValueInspector2ConnectorApi> =
  s.enumOf<ValueInspector2ConnectorApi>(ValueInspector2ConnectorApi);
