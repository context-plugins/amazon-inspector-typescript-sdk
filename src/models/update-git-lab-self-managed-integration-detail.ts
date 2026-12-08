import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateGitLabSelfManagedIntegrationDetail = {
  /**
   * The authorization code received from the self-managed GitLab instance to update the
   * integration.
   */
  authCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGitLabSelfManagedIntegrationDetailSchema: Schema<UpdateGitLabSelfManagedIntegrationDetail> =
  s.object<UpdateGitLabSelfManagedIntegrationDetail>(
    {
      authCode: s.string(),
    },
    { additionalProperties: s.json() },
  );
