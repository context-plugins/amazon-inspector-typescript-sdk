import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CodeRepositoryDetails = {
  /** The name of the project in the code repository. */
  projectName?: string;
  /**
   * The Amazon Resource Name (ARN) of the code security integration associated with the repository.
   */
  integrationArn?: string;
  /** The type of repository provider (such as GitHub, GitLab, etc.). */
  providerType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeRepositoryDetailsSchema: Schema<CodeRepositoryDetails> = s.object<CodeRepositoryDetails>(
  {
    projectName: s.optional(s.string()),
    integrationArn: s.optional(s.string()),
    providerType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
