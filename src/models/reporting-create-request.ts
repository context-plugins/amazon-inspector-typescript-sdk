import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSchema, type Destination } from "./destination.js";
import { filterCriteriaSchema, type FilterCriteria } from "./filter-criteria.js";

export type ReportingCreateRequest = {
  filterCriteria?: FilterCriteria;
  /** The format to generate the report in. */
  reportFormat: string;
  s3Destination: Destination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportingCreateRequestSchema: Schema<ReportingCreateRequest> = s.object<ReportingCreateRequest>(
  {
    filterCriteria: s.optional(s.lazy(() => filterCriteriaSchema)),
    reportFormat: s.string(),
    s3Destination: destinationSchema,
  },
  { additionalProperties: s.json() },
);
