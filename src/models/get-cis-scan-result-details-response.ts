import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cisScanResultDetailsSchema, type CisScanResultDetails } from "./cis-scan-result-details.js";

export type GetCisScanResultDetailsResponse = {
  /** The scan result details. */
  scanResultDetails?: CisScanResultDetails[];
  /**
   * The pagination token from a previous request that's used to retrieve the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCisScanResultDetailsResponseSchema: Schema<GetCisScanResultDetailsResponse> =
  s.object<GetCisScanResultDetailsResponse>(
    {
      scanResultDetails: s.optional(s.array(s.lazy(() => cisScanResultDetailsSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
