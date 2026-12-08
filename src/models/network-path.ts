import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stepSchema, type Step } from "./step.js";

export type NetworkPath = {
  /** The details on the steps in the network path. */
  steps?: Step[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkPathSchema: Schema<NetworkPath> = s.object<NetworkPath>(
  {
    steps: s.optional(s.array(s.lazy(() => stepSchema))),
  },
  { additionalProperties: s.json() },
);
