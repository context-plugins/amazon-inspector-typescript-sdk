import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amiTagFilterSchema, type AmiTagFilter } from "./ami-tag-filter.js";

export type AmiScanModeConfiguration = {
  /**
   * The scan mode that determines whether all AMIs are scanned or only those matching the specified
   * tags.
   */
  scanMode: string;
  /** The tag filters used to select which AMIs are scanned when using targeted scanning. */
  tags?: AmiTagFilter[];
  /** Whether to exclude AMIs that are copies of other AMIs from scanning. */
  excludeCopiedAmis?: boolean;
  /**
   * Whether to exclude AMIs created by Amazon Data Lifecycle Manager (DLM) backups from scanning.
   */
  excludeBackupDlmAmis?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amiScanModeConfigurationSchema: Schema<AmiScanModeConfiguration> =
  s.object<AmiScanModeConfiguration>(
    {
      scanMode: s.string(),
      tags: s.optional(s.array(s.lazy(() => amiTagFilterSchema))),
      excludeCopiedAmis: s.optional(s.boolean()),
      excludeBackupDlmAmis: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
