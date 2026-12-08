import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveAttributesFromFindingsRequest = {
  /** The ARNs that specify the findings that you want to remove attributes from. */
  findingArns: string[];
  /** The array of attribute keys that you want to remove from specified findings. */
  attributeKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeAttributesFromFindingsRequestSchema: Schema<RemoveAttributesFromFindingsRequest> =
  s.object<RemoveAttributesFromFindingsRequest>(
    {
      findingArns: s.array(s.string()),
      attributeKeys: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
