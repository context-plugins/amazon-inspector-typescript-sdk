import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amiConfigurationSchema, type AmiConfiguration } from "./ami-configuration.js";
import { ec2ConfigurationSchema, type Ec2Configuration } from "./ec2-configuration.js";
import { ecrConfigurationSchema, type EcrConfiguration } from "./ecr-configuration.js";
import {
  updateConfigurationInheritanceSchema,
  type UpdateConfigurationInheritance,
} from "./update-configuration-inheritance.js";

export type ConfigurationUpdateRequest = {
  /**
   * The 12-digit Amazon Web Services account ID of the member account whose scan configuration you
   * want to update. When specified, you must be the delegated administrator for this member
   * account. If not specified, the operation updates your own configuration and propagates changes
   * to any member accounts that have not been individually configured.
   */
  accountId?: string;
  ecrConfiguration?: EcrConfiguration;
  ec2Configuration?: Ec2Configuration;
  amiConfiguration?: AmiConfiguration;
  updateConfigurationInheritance?: UpdateConfigurationInheritance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationUpdateRequestSchema: Schema<ConfigurationUpdateRequest> =
  s.object<ConfigurationUpdateRequest>(
    {
      accountId: s.optional(s.string()),
      ecrConfiguration: s.optional(s.lazy(() => ecrConfigurationSchema)),
      ec2Configuration: s.optional(s.lazy(() => ec2ConfigurationSchema)),
      amiConfiguration: s.optional(s.lazy(() => amiConfigurationSchema)),
      updateConfigurationInheritance: s.optional(s.lazy(() => updateConfigurationInheritanceSchema)),
    },
    { additionalProperties: s.json() },
  );
