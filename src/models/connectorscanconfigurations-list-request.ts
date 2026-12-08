import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectorscanconfigurationsListRequest = {
  /** The list of Amazon Web Services Config connector ARNs to filter results. */
  awsConfigConnectorArns?: string[];
  /**
   * The maximum number of results to return in a single call. Valid range is 1 to 50. To retrieve
   * the remaining results, make another request with the nextToken value returned from this
   * request.
   */
  maxResults?: number;
  /**
   * A token to use for paginating results. Set this value to null for the first request. For
   * subsequent calls, use the nextToken value returned from the previous request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorscanconfigurationsListRequestSchema: Schema<ConnectorscanconfigurationsListRequest> =
  s.object<ConnectorscanconfigurationsListRequest>(
    {
      awsConfigConnectorArns: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
