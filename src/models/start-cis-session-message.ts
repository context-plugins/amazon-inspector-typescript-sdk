import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartCisSessionMessage = {
  /** The unique token that identifies the CIS session. */
  sessionToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startCisSessionMessageSchema: Schema<StartCisSessionMessage> = s.object<StartCisSessionMessage>(
  {
    sessionToken: s.string(),
  },
  { additionalProperties: s.json() },
);
