import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type SetTagsForResourceRequest = {
  /** The ARN of the assessment template that you want to set tags to. */
  resourceArn: string;
  /** A collection of key and value pairs that you want to set to the assessment template. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setTagsForResourceRequestSchema: Schema<SetTagsForResourceRequest> =
  s.object<SetTagsForResourceRequest>(
    {
      resourceArn: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
