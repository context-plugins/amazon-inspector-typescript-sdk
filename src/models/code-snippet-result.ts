import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeLineSchema, type CodeLine } from "./code-line.js";
import { suggestedFixSchema, type SuggestedFix } from "./suggested-fix.js";

export type CodeSnippetResult = {
  /** The ARN of a finding that the code snippet is associated with. */
  findingArn?: string;
  /** The line number of the first line of a code snippet. */
  startLine?: number;
  /** The line number of the last line of a code snippet. */
  endLine?: number;
  /** Contains information on the retrieved code snippet. */
  codeSnippet?: CodeLine[];
  /** Details of a suggested code fix. */
  suggestedFixes?: SuggestedFix[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeSnippetResultSchema: Schema<CodeSnippetResult> = s.object<CodeSnippetResult>(
  {
    findingArn: s.optional(s.string()),
    startLine: s.optional(s.int()),
    endLine: s.optional(s.int()),
    codeSnippet: s.optional(s.array(s.lazy(() => codeLineSchema))),
    suggestedFixes: s.optional(s.array(s.lazy(() => suggestedFixSchema))),
  },
  { additionalProperties: s.json() },
);
