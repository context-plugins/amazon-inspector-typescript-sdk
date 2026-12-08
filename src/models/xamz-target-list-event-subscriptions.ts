import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListEventSubscriptions = {
  InspectorServiceListEventSubscriptions: "InspectorService.ListEventSubscriptions",
} as const;
export type XAmzTargetListEventSubscriptions =
  | (typeof XAmzTargetListEventSubscriptions)[keyof typeof XAmzTargetListEventSubscriptions]
  | (string & {});

export const xAmzTargetListEventSubscriptionsSchema: EnumSchema<XAmzTargetListEventSubscriptions> =
  s.enumOf<XAmzTargetListEventSubscriptions>(XAmzTargetListEventSubscriptions);
