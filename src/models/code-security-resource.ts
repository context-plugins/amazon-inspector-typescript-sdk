import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type CodeSecurityResource = {
  /** The unique identifier of the project in the code repository. */
  projectId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeSecurityResourceSchema: Schema<CodeSecurityResource> = s.object<CodeSecurityResource>(
  {
    projectId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
