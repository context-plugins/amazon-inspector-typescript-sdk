import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSubscribeToEvent = {
  InspectorServiceSubscribeToEvent: "InspectorService.SubscribeToEvent",
} as const;
export type XAmzTargetSubscribeToEvent =
  | (typeof XAmzTargetSubscribeToEvent)[keyof typeof XAmzTargetSubscribeToEvent]
  | (string & {});

export const xAmzTargetSubscribeToEventSchema: EnumSchema<XAmzTargetSubscribeToEvent> =
  s.enumOf<XAmzTargetSubscribeToEvent>(XAmzTargetSubscribeToEvent);
