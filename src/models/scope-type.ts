import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of scope. Valid values are TENANT, which scans all resources in the Azure tenant, and
 * SUBSCRIPTION, which scans only the resources in the specified Azure subscriptions.
 */
export const ScopeType = {
  Tenant: "TENANT",
  Subscription: "SUBSCRIPTION",
} as const;
export type ScopeType = (typeof ScopeType)[keyof typeof ScopeType] | (string & {});

export const scopeTypeSchema: EnumSchema<ScopeType> = s.enumOf<ScopeType>(ScopeType);
