import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFilterResponse = {
  /** The Amazon Resource Number (ARN) of the filter that has been deleted. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFilterResponseSchema: Schema<DeleteFilterResponse> = s.object<DeleteFilterResponse>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
