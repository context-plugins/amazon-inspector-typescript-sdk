import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type InspectorListTagsForResourceResponse = {
  /** A collection of key and value pairs. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inspectorListTagsForResourceResponseSchema: Schema<InspectorListTagsForResourceResponse> =
  s.object<InspectorListTagsForResourceResponse>(
    {
      tags: s.array(s.lazy(() => tagSchema)),
    },
    { additionalProperties: s.json() },
  );
