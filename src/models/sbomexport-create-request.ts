import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSchema, type Destination } from "./destination.js";
import { resourceFilterCriteriaSchema, type ResourceFilterCriteria } from "./resource-filter-criteria.js";

export type SbomexportCreateRequest = {
  resourceFilterCriteria?: ResourceFilterCriteria;
  /** The output format for the software bill of materials (SBOM) report. */
  reportFormat: string;
  s3Destination: Destination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sbomexportCreateRequestSchema: Schema<SbomexportCreateRequest> =
  s.object<SbomexportCreateRequest>(
    {
      resourceFilterCriteria: s.optional(s.lazy(() => resourceFilterCriteriaSchema)),
      reportFormat: s.string(),
      s3Destination: destinationSchema,
    },
    { additionalProperties: s.json() },
  );
