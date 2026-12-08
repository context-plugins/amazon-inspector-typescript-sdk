import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Destination = {
  /** The name of the Amazon S3 bucket to export findings to. */
  bucketName: string;
  /** The prefix that the findings will be written under. */
  keyPrefix?: string;
  /** The ARN of the KMS key used to encrypt data when exporting findings. */
  kmsKeyArn: string;
  /**
   * The Amazon Web Services account ID of the expected owner of the Amazon S3 bucket. If the actual
   * bucket owner does not match, the export request fails.
   */
  expectedBucketOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationSchema: Schema<Destination> = s.object<Destination>(
  {
    bucketName: s.string(),
    keyPrefix: s.optional(s.string()),
    kmsKeyArn: s.string(),
    expectedBucketOwner: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
