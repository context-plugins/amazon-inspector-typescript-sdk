import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CodeSnippetError = {
  /** The ARN of the finding that a code snippet couldn't be retrieved for. */
  findingArn: string;
  /** The error code for the error that prevented a code snippet from being retrieved. */
  errorCode: string;
  /** The error message received when Amazon Inspector failed to retrieve a code snippet. */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeSnippetErrorSchema: Schema<CodeSnippetError> = s.object<CodeSnippetError>(
  {
    findingArn: s.string(),
    errorCode: s.string(),
    errorMessage: s.string(),
  },
  { additionalProperties: s.json() },
);
