import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assessmentRunNotificationSchema,
  type AssessmentRunNotification,
} from "./assessment-run-notification.js";
import {
  assessmentRunStateChangeSchema,
  type AssessmentRunStateChange,
} from "./assessment-run-state-change.js";
import { attributeSchema, type Attribute } from "./attribute.js";
import { stateSchema, type State } from "./state.js";

export type AssessmentRun = {
  /** The ARN of the assessment run. */
  arn: string;
  /** The auto-generated name for the assessment run. */
  name: string;
  /** The ARN of the assessment template that is associated with the assessment run. */
  assessmentTemplateArn: string;
  /** The state of the assessment run. */
  state: State;
  /** The duration of the assessment run. */
  durationInSeconds: number;
  /** The rules packages selected for the assessment run. */
  rulesPackageArns: string[];
  /** The user-defined attributes that are assigned to every generated finding. */
  userAttributesForFindings: Attribute[];
  /** The time when StartAssessmentRun was called. */
  createdAt: Date;
  /** The time when StartAssessmentRun was called. */
  startedAt?: Date;
  /**
   * The assessment run completion time that corresponds to the rules packages evaluation completion
   * time or failure.
   */
  completedAt?: Date;
  /** The last time when the assessment run's state changed. */
  stateChangedAt: Date;
  /**
   * A Boolean value (true or false) that specifies whether the process of collecting data from the
   * agents is completed.
   */
  dataCollected: boolean;
  /** A list of the assessment run state changes. */
  stateChanges: AssessmentRunStateChange[];
  /**
   * A list of notifications for the event subscriptions. A notification about a particular
   * generated finding is added to this list only once.
   */
  notifications: AssessmentRunNotification[];
  /** Provides a total count of generated findings per severity. */
  findingCounts: Record<string, number>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentRunSchema: Schema<AssessmentRun> = s.object<AssessmentRun>(
  {
    arn: s.string(),
    name: s.string(),
    assessmentTemplateArn: s.string(),
    state: stateSchema,
    durationInSeconds: s.int(),
    rulesPackageArns: s.array(s.string()),
    userAttributesForFindings: s.array(s.lazy(() => attributeSchema)),
    createdAt: s.dateTime(),
    startedAt: s.optional(s.dateTime()),
    completedAt: s.optional(s.dateTime()),
    stateChangedAt: s.dateTime(),
    dataCollected: s.boolean(),
    stateChanges: s.array(s.lazy(() => assessmentRunStateChangeSchema)),
    notifications: s.array(s.lazy(() => assessmentRunNotificationSchema)),
    findingCounts: s.record(s.string(), s.int()),
  },
  { additionalProperties: s.json() },
);
