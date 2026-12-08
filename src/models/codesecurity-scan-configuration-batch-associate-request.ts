import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  associateConfigurationRequestSchema,
  type AssociateConfigurationRequest,
} from "./associate-configuration-request.js";

export type CodesecurityScanConfigurationBatchAssociateRequest = {
  /** A list of code repositories to associate with the specified scan configuration. */
  associateConfigurationRequests: AssociateConfigurationRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codesecurityScanConfigurationBatchAssociateRequestSchema: Schema<CodesecurityScanConfigurationBatchAssociateRequest> =
  s.object<CodesecurityScanConfigurationBatchAssociateRequest>(
    {
      associateConfigurationRequests: s.array(s.lazy(() => associateConfigurationRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
