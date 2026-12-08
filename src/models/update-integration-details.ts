import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateGitHubIntegrationDetailSchema,
  type UpdateGitHubIntegrationDetail,
} from "./update-git-hub-integration-detail.js";
import {
  updateGitLabSelfManagedIntegrationDetailSchema,
  type UpdateGitLabSelfManagedIntegrationDetail,
} from "./update-git-lab-self-managed-integration-detail.js";

/** Exactly one member is set. */
export type UpdateIntegrationDetails = {
  gitlabSelfManaged?: UpdateGitLabSelfManagedIntegrationDetail;
  github?: UpdateGitHubIntegrationDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateIntegrationDetailsSchema: Schema<UpdateIntegrationDetails> =
  s.object<UpdateIntegrationDetails>(
    {
      gitlabSelfManaged: s.optional(s.lazy(() => updateGitLabSelfManagedIntegrationDetailSchema)),
      github: s.optional(s.lazy(() => updateGitHubIntegrationDetailSchema)),
    },
    { additionalProperties: s.json() },
  );
