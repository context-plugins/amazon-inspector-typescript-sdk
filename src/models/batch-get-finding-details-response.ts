import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingDetailSchema, type FindingDetail } from "./finding-detail.js";
import { findingDetailsErrorSchema, type FindingDetailsError } from "./finding-details-error.js";

export type BatchGetFindingDetailsResponse = {
  /** A finding's vulnerability details. */
  findingDetails?: FindingDetail[];
  /** Error information for findings that details could not be returned for. */
  errors?: FindingDetailsError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetFindingDetailsResponseSchema: Schema<BatchGetFindingDetailsResponse> =
  s.object<BatchGetFindingDetailsResponse>(
    {
      findingDetails: s.optional(s.array(s.lazy(() => findingDetailSchema))),
      errors: s.optional(s.array(s.lazy(() => findingDetailsErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
