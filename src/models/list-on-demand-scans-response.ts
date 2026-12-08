import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { onDemandScanSchema, type OnDemandScan } from "./on-demand-scan.js";

export type ListOnDemandScansResponse = {
  /** The list of on-demand scans that match the request. */
  items: OnDemandScan[];
  /**
   * A pagination token to use in a subsequent request to retrieve the next page of results. This
   * field is absent when there are no more results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOnDemandScansResponseSchema: Schema<ListOnDemandScansResponse> =
  s.object<ListOnDemandScansResponse>(
    {
      items: s.array(s.lazy(() => onDemandScanSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
