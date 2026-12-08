import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";
import { severityFindingFilterSchema, type SeverityFindingFilter } from "./severity-finding-filter.js";
import { timestampRangeSchema, type TimestampRange } from "./timestamp-range.js";

export type FindingFilter = {
  /**
   * For a record to match a filter, one of the values that is specified for this data type property
   * must be the exact match of the value of the agentId property of the Finding data type.
   */
  agentIds?: string[];
  /**
   * For a record to match a filter, one of the values that is specified for this data type property
   * must be the exact match of the value of the autoScalingGroup property of the Finding data type.
   */
  autoScalingGroups?: string[];
  /**
   * For a record to match a filter, one of the values that is specified for this data type property
   * must be the exact match of the value of the ruleName property of the Finding data type.
   */
  ruleNames?: string[];
  /**
   * For a record to match a filter, one of the values that is specified for this data type property
   * must be the exact match of the value of the severity property of the Finding data type.
   */
  severities?: SeverityFindingFilter[];
  /**
   * For a record to match a filter, one of the values that is specified for this data type property
   * must be the exact match of the value of the rulesPackageArn property of the Finding data type.
   */
  rulesPackageArns?: string[];
  /**
   * For a record to match a filter, the list of values that are specified for this data type
   * property must be contained in the list of values of the attributes property of the Finding data
   * type.
   */
  attributes?: Attribute[];
  /**
   * For a record to match a filter, the value that is specified for this data type property must be
   * contained in the list of values of the userAttributes property of the Finding data type.
   */
  userAttributes?: Attribute[];
  creationTimeRange?: TimestampRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingFilterSchema: Schema<FindingFilter> = s.object<FindingFilter>(
  {
    agentIds: s.optional(s.array(s.string())),
    autoScalingGroups: s.optional(s.array(s.string())),
    ruleNames: s.optional(s.array(s.string())),
    severities: s.optional(s.array(s.lazy(() => severityFindingFilterSchema))),
    rulesPackageArns: s.optional(s.array(s.string())),
    attributes: s.optional(s.array(s.lazy(() => attributeSchema))),
    userAttributes: s.optional(s.array(s.lazy(() => attributeSchema))),
    creationTimeRange: s.optional(s.lazy(() => timestampRangeSchema)),
  },
  { additionalProperties: s.json() },
);
