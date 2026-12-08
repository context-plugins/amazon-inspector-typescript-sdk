import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsEksWorkloadInfoSchema, type AwsEksWorkloadInfo } from "./aws-eks-workload-info.js";

export type AwsEksMetadataDetails = {
  /** The namespace for an Amazon EKS cluster. */
  namespace?: string;
  /** The list of workloads. */
  workloadInfoList?: AwsEksWorkloadInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsEksMetadataDetailsSchema: Schema<AwsEksMetadataDetails> = s.object<AwsEksMetadataDetails>(
  {
    namespace: s.optional(s.string()),
    workloadInfoList: s.optional(s.array(s.lazy(() => awsEksWorkloadInfoSchema))),
  },
  { additionalProperties: s.json() },
);
