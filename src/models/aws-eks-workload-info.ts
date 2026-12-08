import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsEksWorkloadInfo = {
  /** The name of the workload. */
  name: string;
  /** The workload type. */
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsEksWorkloadInfoSchema: Schema<AwsEksWorkloadInfo> = s.object<AwsEksWorkloadInfo>(
  {
    name: s.string(),
    type: s.string(),
  },
  { additionalProperties: s.json() },
);
