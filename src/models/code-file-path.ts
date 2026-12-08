import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CodeFilePath = {
  /** The name of the file the code vulnerability was found in. */
  fileName: string;
  /** The file path to the code that a vulnerability was found in. */
  filePath: string;
  /** The line number of the first line of code that a vulnerability was found in. */
  startLine: number;
  /** The line number of the last line of code that a vulnerability was found in. */
  endLine: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeFilePathSchema: Schema<CodeFilePath> = s.object<CodeFilePath>(
  {
    fileName: s.string(),
    filePath: s.string(),
    startLine: s.int(),
    endLine: s.int(),
  },
  { additionalProperties: s.json() },
);
