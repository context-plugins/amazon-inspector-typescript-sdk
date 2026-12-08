import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsEcsMetadataDetailsSchema, type AwsEcsMetadataDetails } from "./aws-ecs-metadata-details.js";
import { awsEksMetadataDetailsSchema, type AwsEksMetadataDetails } from "./aws-eks-metadata-details.js";

/** Exactly one member is set. */
export type ClusterMetadata = {
  awsEcsMetadataDetails?: AwsEcsMetadataDetails;
  awsEksMetadataDetails?: AwsEksMetadataDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterMetadataSchema: Schema<ClusterMetadata> = s.object<ClusterMetadata>(
  {
    awsEcsMetadataDetails: s.optional(s.lazy(() => awsEcsMetadataDetailsSchema)),
    awsEksMetadataDetails: s.optional(s.lazy(() => awsEksMetadataDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
