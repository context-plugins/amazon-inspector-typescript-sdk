import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CodeLine = {
  /** The content of a line of code */
  content: string;
  /** The line number that a section of code is located at. */
  lineNumber: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeLineSchema: Schema<CodeLine> = s.object<CodeLine>(
  {
    content: s.string(),
    lineNumber: s.int(),
  },
  { additionalProperties: s.json() },
);
