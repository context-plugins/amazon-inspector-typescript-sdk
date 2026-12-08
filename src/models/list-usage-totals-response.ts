import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usageTotalSchema, type UsageTotal } from "./usage-total.js";

export type ListUsageTotalsResponse = {
  /** The pagination parameter to be used on the next list operation to retrieve more items. */
  nextToken?: string;
  /** An object with details on the total usage for the requested account. */
  totals?: UsageTotal[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUsageTotalsResponseSchema: Schema<ListUsageTotalsResponse> =
  s.object<ListUsageTotalsResponse>(
    {
      nextToken: s.optional(s.string()),
      totals: s.optional(s.array(s.lazy(() => usageTotalSchema))),
    },
    { additionalProperties: s.json() },
  );
