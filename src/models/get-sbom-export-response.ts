import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSchema, type Destination } from "./destination.js";
import { resourceFilterCriteriaSchema, type ResourceFilterCriteria } from "./resource-filter-criteria.js";

export type GetSbomExportResponse = {
  /** The report ID of the software bill of materials (SBOM) report. */
  reportId?: string;
  /** The format of the software bill of materials (SBOM) report. */
  format?: string;
  /** The status of the software bill of materials (SBOM) report. */
  status?: string;
  /** An error code. */
  errorCode?: string;
  /** An error message. */
  errorMessage?: string;
  s3Destination?: Destination;
  filterCriteria?: ResourceFilterCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSbomExportResponseSchema: Schema<GetSbomExportResponse> = s.object<GetSbomExportResponse>(
  {
    reportId: s.optional(s.string()),
    format: s.optional(s.string()),
    status: s.optional(s.string()),
    errorCode: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    s3Destination: s.optional(s.lazy(() => destinationSchema)),
    filterCriteria: s.optional(s.lazy(() => resourceFilterCriteriaSchema)),
  },
  { additionalProperties: s.json() },
);
