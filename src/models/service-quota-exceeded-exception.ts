import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceQuotaExceededException = {
  message: string;
  /** The ID of the resource that exceeds a service quota. */
  resourceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceQuotaExceededExceptionSchema: Schema<ServiceQuotaExceededException> =
  s.object<ServiceQuotaExceededException>(
    {
      message: s.string(),
      resourceId: s.string(),
    },
    { additionalProperties: s.json() },
  );
