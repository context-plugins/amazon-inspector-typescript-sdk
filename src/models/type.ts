import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of repository provider for the integration. */
export const Type = {
  GitlabSelfManaged: "GITLAB_SELF_MANAGED",
  Github: "GITHUB",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
