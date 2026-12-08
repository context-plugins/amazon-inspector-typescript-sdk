import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cisaDataSchema, type CisaData } from "./cisa-data.js";
import { evidenceSchema, type Evidence } from "./evidence.js";
import { exploitObservedSchema, type ExploitObserved } from "./exploit-observed.js";

export type FindingDetail = {
  /** The finding ARN that the vulnerability details are associated with. */
  findingArn?: string;
  cisaData?: CisaData;
  /** The risk score of the vulnerability. */
  riskScore?: number;
  /** Information on the evidence of the vulnerability. */
  evidences?: Evidence[];
  /**
   * The MITRE adversary tactics, techniques, or procedures (TTPs) associated with the
   * vulnerability.
   */
  ttps?: string[];
  /** The known malware tools or kits that can exploit the vulnerability. */
  tools?: string[];
  exploitObserved?: ExploitObserved;
  /** The reference URLs for the vulnerability data. */
  referenceUrls?: string[];
  /** The Common Weakness Enumerations (CWEs) associated with the vulnerability. */
  cwes?: string[];
  /** The Exploit Prediction Scoring System (EPSS) score of the vulnerability. */
  epssScore?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingDetailSchema: Schema<FindingDetail> = s.object<FindingDetail>(
  {
    findingArn: s.optional(s.string()),
    cisaData: s.optional(s.lazy(() => cisaDataSchema)),
    riskScore: s.optional(s.int()),
    evidences: s.optional(s.array(s.lazy(() => evidenceSchema))),
    ttps: s.optional(s.array(s.string())),
    tools: s.optional(s.array(s.string())),
    exploitObserved: s.optional(s.lazy(() => exploitObservedSchema)),
    referenceUrls: s.optional(s.array(s.string())),
    cwes: s.optional(s.array(s.string())),
    epssScore: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
