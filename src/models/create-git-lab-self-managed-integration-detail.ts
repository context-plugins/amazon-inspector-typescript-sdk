import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateGitLabSelfManagedIntegrationDetail = {
  /** The URL of the self-managed GitLab instance. */
  instanceUrl: string;
  /** The personal access token used to authenticate with the self-managed GitLab instance. */
  accessToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGitLabSelfManagedIntegrationDetailSchema: Schema<CreateGitLabSelfManagedIntegrationDetail> =
  s.object<CreateGitLabSelfManagedIntegrationDetail>(
    {
      instanceUrl: s.string(),
      accessToken: s.string(),
    },
    { additionalProperties: s.json() },
  );
