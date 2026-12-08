import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the scope. */
export const Key = {
  InstanceId: "INSTANCE_ID",
  RulesPackageArn: "RULES_PACKAGE_ARN",
} as const;
export type Key = (typeof Key)[keyof typeof Key] | (string & {});

export const keySchema: EnumSchema<Key> = s.enumOf<Key>(Key);
