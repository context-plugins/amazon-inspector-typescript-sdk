import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeRepositoryOnDemandScanSchema,
  type CodeRepositoryOnDemandScan,
} from "./code-repository-on-demand-scan.js";
import {
  projectCodeSecurityScanConfigurationSchema,
  type ProjectCodeSecurityScanConfiguration,
} from "./project-code-security-scan-configuration.js";

export type CodeRepositoryMetadata = {
  /** The name of the project in the code repository. */
  projectName: string;
  /**
   * The Amazon Resource Name (ARN) of the code security integration associated with the repository.
   */
  integrationArn?: string;
  /** The type of repository provider (such as GitHub, GitLab, etc.). */
  providerType: string;
  /** The visibility setting of the repository (public or private). */
  providerTypeVisibility: string;
  /** The ID of the last commit that was scanned in the repository. */
  lastScannedCommitId?: string;
  scanConfiguration?: ProjectCodeSecurityScanConfiguration;
  onDemandScan?: CodeRepositoryOnDemandScan;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeRepositoryMetadataSchema: Schema<CodeRepositoryMetadata> = s.object<CodeRepositoryMetadata>(
  {
    projectName: s.string(),
    integrationArn: s.optional(s.string()),
    providerType: s.string(),
    providerTypeVisibility: s.string(),
    lastScannedCommitId: s.optional(s.string()),
    scanConfiguration: s.optional(s.lazy(() => projectCodeSecurityScanConfigurationSchema)),
    onDemandScan: s.optional(s.lazy(() => codeRepositoryOnDemandScanSchema)),
  },
  { additionalProperties: s.json() },
);
