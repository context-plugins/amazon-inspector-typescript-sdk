import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CodesnippetBatchgetRequest = {
  /** An array of finding ARNs for the findings you want to retrieve code snippets from. */
  findingArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codesnippetBatchgetRequestSchema: Schema<CodesnippetBatchgetRequest> =
  s.object<CodesnippetBatchgetRequest>(
    {
      findingArns: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
