import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateGitHubIntegrationDetail = {
  /** The authorization code received from GitHub to update the integration. */
  code: string;
  /** The installation ID of the GitHub App associated with the integration. */
  installationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGitHubIntegrationDetailSchema: Schema<UpdateGitHubIntegrationDetail> =
  s.object<UpdateGitHubIntegrationDetail>(
    {
      code: s.string(),
      installationId: s.string(),
    },
    { additionalProperties: s.json() },
  );
