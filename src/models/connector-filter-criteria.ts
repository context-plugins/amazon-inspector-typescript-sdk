import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  awsConfigConnectorArnFilterSchema,
  type AwsConfigConnectorArnFilter,
} from "./aws-config-connector-arn-filter.js";
import { connectorArnFilterSchema, type ConnectorArnFilter } from "./connector-arn-filter.js";
import { connectorTypeFilterSchema, type ConnectorTypeFilter } from "./connector-type-filter.js";
import { providerFilterSchema, type ProviderFilter } from "./provider-filter.js";
import { stringFilterSchema, type StringFilter } from "./string-filter.js";

export type ConnectorFilterCriteria = {
  /** Filter by connector ARNs. */
  connectorArns?: ConnectorArnFilter[];
  /** Filter by Amazon Web Services account IDs. */
  accounts?: StringFilter[];
  /** Filter by Amazon Web Services Config connector ARNs. */
  awsConfigConnectorArns?: AwsConfigConnectorArnFilter[];
  /** Filter by connector type. */
  connectorType?: ConnectorTypeFilter[];
  /** Filter by cloud provider. */
  provider?: ProviderFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorFilterCriteriaSchema: Schema<ConnectorFilterCriteria> =
  s.object<ConnectorFilterCriteria>(
    {
      connectorArns: s.optional(s.array(s.lazy(() => connectorArnFilterSchema))),
      accounts: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      awsConfigConnectorArns: s.optional(s.array(s.lazy(() => awsConfigConnectorArnFilterSchema))),
      connectorType: s.optional(s.array(s.lazy(() => connectorTypeFilterSchema))),
      provider: s.optional(s.array(s.lazy(() => providerFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
