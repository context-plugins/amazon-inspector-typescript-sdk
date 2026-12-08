import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceStateSchema, type ResourceState } from "./resource-state.js";
import {
  stateInspector2StatusApiSchema,
  type StateInspector2StatusApi,
} from "./state-inspector2-status-api.js";

export type AccountState = {
  /** The Amazon Web Services account ID. */
  accountId: string;
  state: StateInspector2StatusApi;
  resourceState: ResourceState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountStateSchema: Schema<AccountState> = s.object<AccountState>(
  {
    accountId: s.string(),
    state: stateInspector2StatusApiSchema,
    resourceState: resourceStateSchema,
  },
  { additionalProperties: s.json() },
);
