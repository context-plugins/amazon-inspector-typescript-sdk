import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cisScanSchema, type CisScan } from "./cis-scan.js";

export type ListCisScansResponse = {
  /** The CIS scans. */
  scans?: CisScan[];
  /**
   * The pagination token from a previous request that's used to retrieve the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCisScansResponseSchema: Schema<ListCisScansResponse> = s.object<ListCisScansResponse>(
  {
    scans: s.optional(s.array(s.lazy(() => cisScanSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
