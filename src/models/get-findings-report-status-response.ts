import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSchema, type Destination } from "./destination.js";
import { filterCriteriaSchema, type FilterCriteria } from "./filter-criteria.js";

export type GetFindingsReportStatusResponse = {
  /** The ID of the report. */
  reportId?: string;
  /** The status of the report. */
  status?: string;
  /** The error code of the report. */
  errorCode?: string;
  /** The error message of the report. */
  errorMessage?: string;
  destination?: Destination;
  filterCriteria?: FilterCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFindingsReportStatusResponseSchema: Schema<GetFindingsReportStatusResponse> =
  s.object<GetFindingsReportStatusResponse>(
    {
      reportId: s.optional(s.string()),
      status: s.optional(s.string()),
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      destination: s.optional(s.lazy(() => destinationSchema)),
      filterCriteria: s.optional(s.lazy(() => filterCriteriaSchema)),
    },
    { additionalProperties: s.json() },
  );
