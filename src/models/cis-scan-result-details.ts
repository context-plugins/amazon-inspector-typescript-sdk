import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  levelCisScanResultDetailsSchema,
  type LevelCisScanResultDetails,
} from "./level-cis-scan-result-details.js";
import {
  statusCisScanResultDetailsSchema,
  type StatusCisScanResultDetails,
} from "./status-cis-scan-result-details.js";

export type CisScanResultDetails = {
  /** The CIS scan result details' scan ARN. */
  scanArn: string;
  /** The CIS scan result details' account ID. */
  accountId?: string;
  /** The CIS scan result details' target resource ID. */
  targetResourceId?: string;
  /** The CIS scan result details' platform. */
  platform?: string;
  /** The CIS scan result details' status. */
  status?: StatusCisScanResultDetails;
  /** The CIS scan result details' status reason. */
  statusReason?: string;
  /** The CIS scan result details' check ID. */
  checkId?: string;
  /** The CIS scan result details' title. */
  title?: string;
  /** The account ID that's associated with the CIS scan result details. */
  checkDescription?: string;
  /** The CIS scan result details' remediation. */
  remediation?: string;
  /** The CIS scan result details' level. */
  level?: LevelCisScanResultDetails;
  /** The CIS scan result details' finding ARN. */
  findingArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisScanResultDetailsSchema: Schema<CisScanResultDetails> = s.object<CisScanResultDetails>(
  {
    scanArn: s.string(),
    accountId: s.optional(s.string()),
    targetResourceId: s.optional(s.string()),
    platform: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusCisScanResultDetailsSchema)),
    statusReason: s.optional(s.string()),
    checkId: s.optional(s.string()),
    title: s.optional(s.string()),
    checkDescription: s.optional(s.string()),
    remediation: s.optional(s.string()),
    level: s.optional(s.lazy(() => levelCisScanResultDetailsSchema)),
    findingArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
