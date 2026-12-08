import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SearchVulnerabilitiesFilterCriteria = {
  /** The IDs for specific vulnerabilities. */
  vulnerabilityIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchVulnerabilitiesFilterCriteriaSchema: Schema<SearchVulnerabilitiesFilterCriteria> =
  s.object<SearchVulnerabilitiesFilterCriteria>(
    {
      vulnerabilityIds: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
