import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";

export type AddAttributesToFindingsRequest = {
  /** The ARNs that specify the findings that you want to assign attributes to. */
  findingArns: string[];
  /** The array of attributes that you want to assign to specified findings. */
  attributes: Attribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addAttributesToFindingsRequestSchema: Schema<AddAttributesToFindingsRequest> =
  s.object<AddAttributesToFindingsRequest>(
    {
      findingArns: s.array(s.string()),
      attributes: s.array(s.lazy(() => attributeSchema)),
    },
    { additionalProperties: s.json() },
  );
