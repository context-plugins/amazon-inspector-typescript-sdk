import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeVulnerabilityDetailsSchema,
  type CodeVulnerabilityDetails,
} from "./code-vulnerability-details.js";
import { epssDetailsSchema, type EpssDetails } from "./epss-details.js";
import { exploitabilityDetailsSchema, type ExploitabilityDetails } from "./exploitability-details.js";
import { inspectorScoreDetailsSchema, type InspectorScoreDetails } from "./inspector-score-details.js";
import {
  networkReachabilityDetailsSchema,
  type NetworkReachabilityDetails,
} from "./network-reachability-details.js";
import {
  packageVulnerabilityDetailsSchema,
  type PackageVulnerabilityDetails,
} from "./package-vulnerability-details.js";
import { remediationSchema, type Remediation } from "./remediation.js";
import { resourceSchema, type Resource } from "./resource.js";

export type Finding = {
  /** The Amazon Resource Number (ARN) of the finding. */
  findingArn: string;
  /** The Amazon Web Services account ID associated with the finding. */
  awsAccountId: string;
  /**
   * The type of the finding. The type value determines the valid values for resource in your
   * request. For more information, see Finding types in the Amazon Inspector user guide.
   */
  type: string;
  /** The description of the finding. */
  description: string;
  /** The title of the finding. */
  title?: string;
  remediation: Remediation;
  /**
   * The severity of the finding. UNTRIAGED applies to PACKAGE_VULNERABILITY type findings that the
   * vendor has not assigned a severity yet. For more information, see Severity levels for findings
   * in the Amazon Inspector user guide.
   */
  severity: string;
  /** The date and time that the finding was first observed. */
  firstObservedAt: Date;
  /**
   * The date and time the finding was last observed. This timestamp for this field remains
   * unchanged until a finding is updated.
   */
  lastObservedAt: Date;
  /** The date and time the finding was last updated at. */
  updatedAt?: Date;
  /** The status of the finding. */
  status: string;
  /**
   * Contains information on the resources involved in a finding. The resource value determines the
   * valid values for type in your request. For more information, see Finding types in the Amazon
   * Inspector user guide.
   */
  resources: Resource[];
  /** The Amazon Inspector score given to the finding. */
  inspectorScore?: number;
  inspectorScoreDetails?: InspectorScoreDetails;
  networkReachabilityDetails?: NetworkReachabilityDetails;
  packageVulnerabilityDetails?: PackageVulnerabilityDetails;
  /**
   * Details on whether a fix is available through a version update. This value can be YES, NO, or
   * PARTIAL. A PARTIAL fix means that some, but not all, of the packages identified in the finding
   * have fixes available through updated versions.
   */
  fixAvailable?: string;
  /** If a finding discovered in your environment has an exploit available. */
  exploitAvailable?: string;
  exploitabilityDetails?: ExploitabilityDetails;
  codeVulnerabilityDetails?: CodeVulnerabilityDetails;
  epss?: EpssDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingSchema: Schema<Finding> = s.object<Finding>(
  {
    findingArn: s.string(),
    awsAccountId: s.string(),
    type: s.string(),
    description: s.string(),
    title: s.optional(s.string()),
    remediation: remediationSchema,
    severity: s.string(),
    firstObservedAt: s.dateTime(),
    lastObservedAt: s.dateTime(),
    updatedAt: s.optional(s.dateTime()),
    status: s.string(),
    resources: s.array(s.lazy(() => resourceSchema)),
    inspectorScore: s.optional(s.float64()),
    inspectorScoreDetails: s.optional(s.lazy(() => inspectorScoreDetailsSchema)),
    networkReachabilityDetails: s.optional(s.lazy(() => networkReachabilityDetailsSchema)),
    packageVulnerabilityDetails: s.optional(s.lazy(() => packageVulnerabilityDetailsSchema)),
    fixAvailable: s.optional(s.string()),
    exploitAvailable: s.optional(s.string()),
    exploitabilityDetails: s.optional(s.lazy(() => exploitabilityDetailsSchema)),
    codeVulnerabilityDetails: s.optional(s.lazy(() => codeVulnerabilityDetailsSchema)),
    epss: s.optional(s.lazy(() => epssDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
