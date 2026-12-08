import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createGitLabSelfManagedIntegrationDetailSchema,
  type CreateGitLabSelfManagedIntegrationDetail,
} from "./create-git-lab-self-managed-integration-detail.js";

/** Exactly one member is set. */
export type CreateIntegrationDetail = {
  gitlabSelfManaged?: CreateGitLabSelfManagedIntegrationDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIntegrationDetailSchema: Schema<CreateIntegrationDetail> =
  s.object<CreateIntegrationDetail>(
    {
      gitlabSelfManaged: s.optional(s.lazy(() => createGitLabSelfManagedIntegrationDetailSchema)),
    },
    { additionalProperties: s.json() },
  );
