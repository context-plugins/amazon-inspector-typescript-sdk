import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the updated code security integration. */
export const StatusUpdateCodeSecurityIntegrationResponse = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Disabling: "DISABLING",
} as const;
export type StatusUpdateCodeSecurityIntegrationResponse =
  | (typeof StatusUpdateCodeSecurityIntegrationResponse)[keyof typeof StatusUpdateCodeSecurityIntegrationResponse]
  | (string & {});

export const statusUpdateCodeSecurityIntegrationResponseSchema: EnumSchema<StatusUpdateCodeSecurityIntegrationResponse> =
  s.enumOf<StatusUpdateCodeSecurityIntegrationResponse>(StatusUpdateCodeSecurityIntegrationResponse);
