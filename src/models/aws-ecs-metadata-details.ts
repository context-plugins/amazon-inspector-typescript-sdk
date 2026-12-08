import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsEcsMetadataDetails = {
  /** The details group information for a task in a cluster. */
  detailsGroup: string;
  /** The task definition ARN. */
  taskDefinitionArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsEcsMetadataDetailsSchema: Schema<AwsEcsMetadataDetails> = s.object<AwsEcsMetadataDetails>(
  {
    detailsGroup: s.string(),
    taskDefinitionArn: s.string(),
  },
  { additionalProperties: s.json() },
);
