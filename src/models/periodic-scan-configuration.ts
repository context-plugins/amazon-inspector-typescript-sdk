import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { frequencySchema, type Frequency } from "./frequency.js";

export type PeriodicScanConfiguration = {
  /**
   * The frequency at which periodic scans are performed (such as weekly or monthly). If you don't
   * provide the frequencyExpression Amazon Inspector chooses day for the scan to run. If you
   * provide the frequencyExpression, the schedule must match the specified frequency.
   */
  frequency?: Frequency;
  /** The schedule expression for periodic scans, in cron format. */
  frequencyExpression?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const periodicScanConfigurationSchema: Schema<PeriodicScanConfiguration> =
  s.object<PeriodicScanConfiguration>(
    {
      frequency: s.optional(s.lazy(() => frequencySchema)),
      frequencyExpression: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
