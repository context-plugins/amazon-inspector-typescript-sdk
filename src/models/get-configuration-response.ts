import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amiConfigurationStateSchema, type AmiConfigurationState } from "./ami-configuration-state.js";
import { ec2ConfigurationStateSchema, type Ec2ConfigurationState } from "./ec2-configuration-state.js";
import { ecrConfigurationStateSchema, type EcrConfigurationState } from "./ecr-configuration-state.js";

export type GetConfigurationResponse = {
  ecrConfiguration?: EcrConfigurationState;
  ec2Configuration?: Ec2ConfigurationState;
  amiConfiguration?: AmiConfigurationState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConfigurationResponseSchema: Schema<GetConfigurationResponse> =
  s.object<GetConfigurationResponse>(
    {
      ecrConfiguration: s.optional(s.lazy(() => ecrConfigurationStateSchema)),
      ec2Configuration: s.optional(s.lazy(() => ec2ConfigurationStateSchema)),
      amiConfiguration: s.optional(s.lazy(() => amiConfigurationStateSchema)),
    },
    { additionalProperties: s.json() },
  );
