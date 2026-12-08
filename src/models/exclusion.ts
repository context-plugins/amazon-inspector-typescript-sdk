import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";
import { scopeSchema, type Scope } from "./scope.js";

export type Exclusion = {
  /** The ARN that specifies the exclusion. */
  arn: string;
  /** The name of the exclusion. */
  title: string;
  /** The description of the exclusion. */
  description: string;
  /** The recommendation for the exclusion. */
  recommendation: string;
  /** The AWS resources for which the exclusion pertains. */
  scopes: Scope[];
  /** The system-defined attributes for the exclusion. */
  attributes?: Attribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exclusionSchema: Schema<Exclusion> = s.object<Exclusion>(
  {
    arn: s.string(),
    title: s.string(),
    description: s.string(),
    recommendation: s.string(),
    scopes: s.array(s.lazy(() => scopeSchema)),
    attributes: s.optional(s.array(s.lazy(() => attributeSchema))),
  },
  { additionalProperties: s.json() },
);
