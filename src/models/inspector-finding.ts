import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetAttributesSchema, type AssetAttributes } from "./asset-attributes.js";
import { assetTypeSchema, type AssetType } from "./asset-type.js";
import { attributeSchema, type Attribute } from "./attribute.js";
import {
  inspectorServiceAttributesSchema,
  type InspectorServiceAttributes,
} from "./inspector-service-attributes.js";
import { severitySchema, type Severity } from "./severity.js";

export type InspectorFinding = {
  /** The ARN that specifies the finding. */
  arn: string;
  /** The schema version of this data type. */
  schemaVersion?: number;
  /** The data element is set to "Inspector". */
  service?: string;
  serviceAttributes?: InspectorServiceAttributes;
  /** The type of the host from which the finding is generated. */
  assetType?: AssetType;
  assetAttributes?: AssetAttributes;
  /** The ID of the finding. */
  id?: string;
  /** The name of the finding. */
  title?: string;
  /** The description of the finding. */
  description?: string;
  /** The recommendation for the finding. */
  recommendation?: string;
  /** The finding severity. Values can be set to High, Medium, Low, and Informational. */
  severity?: Severity;
  /** The numeric value of the finding severity. */
  numericSeverity?: number;
  /** This data element is currently not used. */
  confidence?: number;
  /** This data element is currently not used. */
  indicatorOfCompromise?: boolean;
  /** The system-defined attributes for the finding. */
  attributes: Attribute[];
  /** The user-defined attributes that are assigned to the finding. */
  userAttributes: Attribute[];
  /** The time when the finding was generated. */
  createdAt: Date;
  /** The time when AddAttributesToFindings is called. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inspectorFindingSchema: Schema<InspectorFinding> = s.object<InspectorFinding>(
  {
    arn: s.string(),
    schemaVersion: s.optional(s.int()),
    service: s.optional(s.string()),
    serviceAttributes: s.optional(s.lazy(() => inspectorServiceAttributesSchema)),
    assetType: s.optional(s.lazy(() => assetTypeSchema)),
    assetAttributes: s.optional(s.lazy(() => assetAttributesSchema)),
    id: s.optional(s.string()),
    title: s.optional(s.string()),
    description: s.optional(s.string()),
    recommendation: s.optional(s.string()),
    severity: s.optional(s.lazy(() => severitySchema)),
    numericSeverity: s.optional(s.float64()),
    confidence: s.optional(s.int()),
    indicatorOfCompromise: s.optional(s.boolean()),
    attributes: s.array(s.lazy(() => attributeSchema)),
    userAttributes: s.array(s.lazy(() => attributeSchema)),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
