import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusInspector2CissessionApiSchema,
  type StatusInspector2CissessionApi,
} from "./status-inspector2-cissession-api.js";

export type CisSessionMessage = {
  /** The rule ID for the CIS session message. */
  ruleId: string;
  /** The status of the CIS session message. */
  status: StatusInspector2CissessionApi;
  /** The CIS rule details for the CIS session message. */
  cisRuleDetails: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisSessionMessageSchema: Schema<CisSessionMessage> = s.object<CisSessionMessage>(
  {
    ruleId: s.string(),
    status: statusInspector2CissessionApiSchema,
    cisRuleDetails: s.string(),
  },
  { additionalProperties: s.json() },
);
