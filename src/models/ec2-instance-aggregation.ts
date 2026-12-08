import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mapFilterSchema, type MapFilter } from "./map-filter.js";
import { stringFilterSchema, type StringFilter } from "./string-filter.js";

export type Ec2InstanceAggregation = {
  /** The AMI IDs associated with the Amazon EC2 instances to aggregate findings for. */
  amis?: StringFilter[];
  /**
   * The operating system types to aggregate findings for. Valid values must be uppercase and
   * underscore separated, examples are ORACLE_LINUX_7 and ALPINE_LINUX_3_8.
   */
  operatingSystems?: StringFilter[];
  /** The Amazon EC2 instance IDs to aggregate findings for. */
  instanceIds?: StringFilter[];
  /** The Amazon EC2 instance tags to aggregate findings for. */
  instanceTags?: MapFilter[];
  /** The order to sort results by. */
  sortOrder?: string;
  /** The value to sort results by. */
  sortBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2InstanceAggregationSchema: Schema<Ec2InstanceAggregation> = s.object<Ec2InstanceAggregation>(
  {
    amis: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    operatingSystems: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    instanceIds: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    instanceTags: s.optional(s.array(s.lazy(() => mapFilterSchema))),
    sortOrder: s.optional(s.string()),
    sortBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
