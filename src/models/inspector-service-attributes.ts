import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InspectorServiceAttributes = {
  /** The schema version of this data type. */
  schemaVersion: number;
  /** The ARN of the assessment run during which the finding is generated. */
  assessmentRunArn?: string;
  /** The ARN of the rules package that is used to generate the finding. */
  rulesPackageArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inspectorServiceAttributesSchema: Schema<InspectorServiceAttributes> =
  s.object<InspectorServiceAttributes>(
    {
      schemaVersion: s.int(),
      assessmentRunArn: s.optional(s.string()),
      rulesPackageArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
