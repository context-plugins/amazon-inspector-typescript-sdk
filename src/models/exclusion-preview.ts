import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";
import { scopeSchema, type Scope } from "./scope.js";

export type ExclusionPreview = {
  /** The name of the exclusion preview. */
  title: string;
  /** The description of the exclusion preview. */
  description: string;
  /** The recommendation for the exclusion preview. */
  recommendation: string;
  /** The AWS resources for which the exclusion preview pertains. */
  scopes: Scope[];
  /** The system-defined attributes for the exclusion preview. */
  attributes?: Attribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exclusionPreviewSchema: Schema<ExclusionPreview> = s.object<ExclusionPreview>(
  {
    title: s.string(),
    description: s.string(),
    recommendation: s.string(),
    scopes: s.array(s.lazy(() => scopeSchema)),
    attributes: s.optional(s.array(s.lazy(() => attributeSchema))),
  },
  { additionalProperties: s.json() },
);
