import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vulnerabilitySchema, type Vulnerability } from "./vulnerability.js";

export type SearchVulnerabilitiesResponse = {
  /** Details about the listed vulnerability. */
  vulnerabilities: Vulnerability[];
  /** The pagination parameter to be used on the next list operation to retrieve more items. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchVulnerabilitiesResponseSchema: Schema<SearchVulnerabilitiesResponse> =
  s.object<SearchVulnerabilitiesResponse>(
    {
      vulnerabilities: s.array(s.lazy(() => vulnerabilitySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
