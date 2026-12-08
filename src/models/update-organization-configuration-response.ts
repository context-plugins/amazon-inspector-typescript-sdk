import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoEnableSchema, type AutoEnable } from "./auto-enable.js";

export type UpdateOrganizationConfigurationResponse = {
  autoEnable: AutoEnable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateOrganizationConfigurationResponseSchema: Schema<UpdateOrganizationConfigurationResponse> =
  s.object<UpdateOrganizationConfigurationResponse>(
    {
      autoEnable: autoEnableSchema,
    },
    { additionalProperties: s.json() },
  );
