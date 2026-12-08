import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateFilterResponse = {
  /** The Amazon Resource Number (ARN) of the successfully updated filter. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFilterResponseSchema: Schema<UpdateFilterResponse> = s.object<UpdateFilterResponse>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
