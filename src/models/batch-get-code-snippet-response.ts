import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSnippetErrorSchema, type CodeSnippetError } from "./code-snippet-error.js";
import { codeSnippetResultSchema, type CodeSnippetResult } from "./code-snippet-result.js";

export type BatchGetCodeSnippetResponse = {
  /** The retrieved code snippets associated with the provided finding ARNs. */
  codeSnippetResults?: CodeSnippetResult[];
  /**
   * Any errors Amazon Inspector encountered while trying to retrieve the requested code snippets.
   */
  errors?: CodeSnippetError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetCodeSnippetResponseSchema: Schema<BatchGetCodeSnippetResponse> =
  s.object<BatchGetCodeSnippetResponse>(
    {
      codeSnippetResults: s.optional(s.array(s.lazy(() => codeSnippetResultSchema))),
      errors: s.optional(s.array(s.lazy(() => codeSnippetErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
