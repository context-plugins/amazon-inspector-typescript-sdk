import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StateInspector2StatusApi = {
  /** The status of Amazon Inspector for the account. */
  status: string;
  /** The error code explaining why the account failed to enable Amazon Inspector. */
  errorCode: string;
  /** The error message received when the account failed to enable Amazon Inspector. */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stateInspector2StatusApiSchema: Schema<StateInspector2StatusApi> =
  s.object<StateInspector2StatusApi>(
    {
      status: s.string(),
      errorCode: s.string(),
      errorMessage: s.string(),
    },
    { additionalProperties: s.json() },
  );
