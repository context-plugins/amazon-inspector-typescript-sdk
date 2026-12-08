import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUnsubscribeFromEvent = {
  InspectorServiceUnsubscribeFromEvent: "InspectorService.UnsubscribeFromEvent",
} as const;
export type XAmzTargetUnsubscribeFromEvent =
  | (typeof XAmzTargetUnsubscribeFromEvent)[keyof typeof XAmzTargetUnsubscribeFromEvent]
  | (string & {});

export const xAmzTargetUnsubscribeFromEventSchema: EnumSchema<XAmzTargetUnsubscribeFromEvent> =
  s.enumOf<XAmzTargetUnsubscribeFromEvent>(XAmzTargetUnsubscribeFromEvent);
