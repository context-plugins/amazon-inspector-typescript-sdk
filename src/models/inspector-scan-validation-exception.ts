import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonUnknownoperationSchema, type ReasonUnknownoperation } from "./reason-unknownoperation.js";
import {
  validationExceptionFieldSchema,
  type ValidationExceptionField,
} from "./validation-exception-field.js";

export type InspectorScanValidationException = {
  message: string;
  /** The reason for the validation failure. */
  reason: ReasonUnknownoperation;
  /** The fields that failed validation. */
  fields?: ValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inspectorScanValidationExceptionSchema: Schema<InspectorScanValidationException> =
  s.object<InspectorScanValidationException>(
    {
      message: s.string(),
      reason: reasonUnknownoperationSchema,
      fields: s.optional(s.array(s.lazy(() => validationExceptionFieldSchema))),
    },
    { additionalProperties: s.json() },
  );
