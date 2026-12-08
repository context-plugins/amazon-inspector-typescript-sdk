import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FiltersDeleteRequest = {
  /** The Amazon Resource Number (ARN) of the filter to be deleted. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filtersDeleteRequestSchema: Schema<FiltersDeleteRequest> = s.object<FiltersDeleteRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
