import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProviderFilter = {
  /** The comparison operator for the provider filter. @default "EQUALS" */
  comparison?: "EQUALS";
  /** The cloud provider value to filter by. @default "AZURE" */
  value?: "AZURE";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const providerFilterSchema: Schema<ProviderFilter> = s.object<ProviderFilter>(
  {
    comparison: s.defaulted(s.literal("EQUALS"), "EQUALS"),
    value: s.defaulted(s.literal("AZURE"), "AZURE"),
  },
  { additionalProperties: s.json() },
);
