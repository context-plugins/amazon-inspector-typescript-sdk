import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An input option that can be set to either START_EVALUATION or SKIP_EVALUATION. START_EVALUATION
 * (the default value), stops the AWS agent from collecting data and begins the results evaluation
 * and the findings generation process. SKIP_EVALUATION cancels the assessment run immediately,
 * after which no findings are generated.
 */
export const StopAction = {
  StartEvaluation: "START_EVALUATION",
  SkipEvaluation: "SKIP_EVALUATION",
} as const;
export type StopAction = (typeof StopAction)[keyof typeof StopAction] | (string & {});

export const stopActionSchema: EnumSchema<StopAction> = s.enumOf<StopAction>(StopAction);
