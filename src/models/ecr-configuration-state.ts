import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ecrRescanDurationStateSchema, type EcrRescanDurationState } from "./ecr-rescan-duration-state.js";

export type EcrConfigurationState = {
  rescanDurationState?: EcrRescanDurationState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecrConfigurationStateSchema: Schema<EcrConfigurationState> = s.object<EcrConfigurationState>(
  {
    rescanDurationState: s.optional(s.lazy(() => ecrRescanDurationStateSchema)),
  },
  { additionalProperties: s.json() },
);
