import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the host from which the finding is generated. */
export const AssetType = {
  Ec2Instance: "ec2-instance",
} as const;
export type AssetType = (typeof AssetType)[keyof typeof AssetType] | (string & {});

export const assetTypeSchema: EnumSchema<AssetType> = s.enumOf<AssetType>(AssetType);
