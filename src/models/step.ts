import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Step = {
  /** The component ID. */
  componentId: string;
  /** The component type. */
  componentType: string;
  /**
   * The component ARN. The ARN can be null and is not displayed in the Amazon Web Services console.
   */
  componentArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepSchema: Schema<Step> = s.object<Step>(
  {
    componentId: s.string(),
    componentType: s.string(),
    componentArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
