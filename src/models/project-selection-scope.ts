import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The scope of projects to be selected for scanning within the integrated repositories. Setting the
 * value to ALL applies the scope settings to all existing and future projects imported into Amazon
 * Inspector.
 */
export const ProjectSelectionScope = {
  All: "ALL",
} as const;
export type ProjectSelectionScope =
  | (typeof ProjectSelectionScope)[keyof typeof ProjectSelectionScope]
  | (string & {});

export const projectSelectionScopeSchema: EnumSchema<ProjectSelectionScope> =
  s.enumOf<ProjectSelectionScope>(ProjectSelectionScope);
