import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Code that indicates the type of error that is generated. */
export const ErrorCodeRoledoesnotexistorinvalidtrustrelationship = {
  RoleDoesNotExistOrInvalidTrustRelationship: "ROLE_DOES_NOT_EXIST_OR_INVALID_TRUST_RELATIONSHIP",
  RoleDoesNotHaveCorrectPolicy: "ROLE_DOES_NOT_HAVE_CORRECT_POLICY",
} as const;
export type ErrorCodeRoledoesnotexistorinvalidtrustrelationship =
  | (typeof ErrorCodeRoledoesnotexistorinvalidtrustrelationship)[keyof typeof ErrorCodeRoledoesnotexistorinvalidtrustrelationship]
  | (string & {});

export const errorCodeRoledoesnotexistorinvalidtrustrelationshipSchema: EnumSchema<ErrorCodeRoledoesnotexistorinvalidtrustrelationship> =
  s.enumOf<ErrorCodeRoledoesnotexistorinvalidtrustrelationship>(
    ErrorCodeRoledoesnotexistorinvalidtrustrelationship,
  );
