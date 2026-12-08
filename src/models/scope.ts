import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keySchema, type Key } from "./key.js";

export type Scope = {
  /** The type of the scope. */
  key?: Key;
  /** The resource identifier for the specified scope type. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scopeSchema: Schema<Scope> = s.object<Scope>(
  {
    key: s.optional(s.lazy(() => keySchema)),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
