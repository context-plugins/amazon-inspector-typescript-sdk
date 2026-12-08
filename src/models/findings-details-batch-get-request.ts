import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FindingsDetailsBatchGetRequest = {
  /** A list of finding ARNs. */
  findingArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingsDetailsBatchGetRequestSchema: Schema<FindingsDetailsBatchGetRequest> =
  s.object<FindingsDetailsBatchGetRequest>(
    {
      findingArns: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
