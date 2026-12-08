import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFilterResponse = {
  /** The Amazon Resource Number (ARN) of the successfully created filter. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFilterResponseSchema: Schema<CreateFilterResponse> = s.object<CreateFilterResponse>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
