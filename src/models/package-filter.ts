import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { numberFilterSchema, type NumberFilter } from "./number-filter.js";
import { stringFilterSchema, type StringFilter } from "./string-filter.js";

export type PackageFilter = {
  name?: StringFilter;
  version?: StringFilter;
  epoch?: NumberFilter;
  release?: StringFilter;
  architecture?: StringFilter;
  sourceLayerHash?: StringFilter;
  sourceLambdaLayerArn?: StringFilter;
  filePath?: StringFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packageFilterSchema: Schema<PackageFilter> = s.object<PackageFilter>(
  {
    name: s.optional(s.lazy(() => stringFilterSchema)),
    version: s.optional(s.lazy(() => stringFilterSchema)),
    epoch: s.optional(s.lazy(() => numberFilterSchema)),
    release: s.optional(s.lazy(() => stringFilterSchema)),
    architecture: s.optional(s.lazy(() => stringFilterSchema)),
    sourceLayerHash: s.optional(s.lazy(() => stringFilterSchema)),
    sourceLambdaLayerArn: s.optional(s.lazy(() => stringFilterSchema)),
    filePath: s.optional(s.lazy(() => stringFilterSchema)),
  },
  { additionalProperties: s.json() },
);
