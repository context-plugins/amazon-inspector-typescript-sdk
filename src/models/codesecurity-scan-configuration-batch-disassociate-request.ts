import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  disassociateConfigurationRequestSchema,
  type DisassociateConfigurationRequest,
} from "./disassociate-configuration-request.js";

export type CodesecurityScanConfigurationBatchDisassociateRequest = {
  /** A list of code repositories to disassociate from the specified scan configuration. */
  disassociateConfigurationRequests: DisassociateConfigurationRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codesecurityScanConfigurationBatchDisassociateRequestSchema: Schema<CodesecurityScanConfigurationBatchDisassociateRequest> =
  s.object<CodesecurityScanConfigurationBatchDisassociateRequest>(
    {
      disassociateConfigurationRequests: s.array(s.lazy(() => disassociateConfigurationRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
