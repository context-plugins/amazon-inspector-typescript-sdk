import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateInspector2StatusApiSchema,
  type StateInspector2StatusApi,
} from "./state-inspector2-status-api.js";

export type ResourceState = {
  ec2: StateInspector2StatusApi;
  ecr: StateInspector2StatusApi;
  lambda?: StateInspector2StatusApi;
  lambdaCode?: StateInspector2StatusApi;
  codeRepository?: StateInspector2StatusApi;
  ami?: StateInspector2StatusApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceStateSchema: Schema<ResourceState> = s.object<ResourceState>(
  {
    ec2: stateInspector2StatusApiSchema,
    ecr: stateInspector2StatusApiSchema,
    lambda: s.optional(s.lazy(() => stateInspector2StatusApiSchema)),
    lambdaCode: s.optional(s.lazy(() => stateInspector2StatusApiSchema)),
    codeRepository: s.optional(s.lazy(() => stateInspector2StatusApiSchema)),
    ami: s.optional(s.lazy(() => stateInspector2StatusApiSchema)),
  },
  { additionalProperties: s.json() },
);
