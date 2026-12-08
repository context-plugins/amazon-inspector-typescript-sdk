import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The detail applied to the CIS scan. */
export const DetailLevel = {
  Organization: "ORGANIZATION",
  Member: "MEMBER",
} as const;
export type DetailLevel = (typeof DetailLevel)[keyof typeof DetailLevel] | (string & {});

export const detailLevelSchema: EnumSchema<DetailLevel> = s.enumOf<DetailLevel>(DetailLevel);
