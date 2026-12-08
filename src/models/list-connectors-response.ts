import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorSchema, type Connector } from "./connector.js";

export type ListConnectorsResponse = {
  /** A list of connectors. */
  items: Connector[];
  /**
   * A pagination token. If this value is not null, there are additional results available. Use this
   * token in the nextToken parameter of a subsequent request to retrieve the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConnectorsResponseSchema: Schema<ListConnectorsResponse> = s.object<ListConnectorsResponse>(
  {
    items: s.array(s.lazy(() => connectorSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
