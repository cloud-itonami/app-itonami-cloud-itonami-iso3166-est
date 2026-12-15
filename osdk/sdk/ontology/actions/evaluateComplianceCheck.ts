import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateComplianceCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkId: {
      displayName: 'CheckId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkName: {
      displayName: 'CheckName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkOrder: {
      displayName: 'CheckOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    checkResult: {
      displayName: 'CheckResult';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    engagementId: {
      displayName: 'EngagementId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    evidenceBasis: {
      displayName: 'EvidenceBasis';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHardViolation: {
      displayName: 'IsHardViolation';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Run a single Governor check against the engagement's evidence and record the pass/fail result with grounds.
   */
  export interface Params {
    readonly checkId: ActionParam.PrimitiveType<'string'>;

    readonly checkName: ActionParam.PrimitiveType<'string'>;

    readonly checkOrder: ActionParam.PrimitiveType<'integer'>;

    readonly checkResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementId?: ActionParam.PrimitiveType<'string'> | null;

    readonly evaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly evidenceBasis?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHardViolation: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run a single Governor check against the engagement's evidence and record the pass/fail result with grounds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateComplianceCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateComplianceCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run a single Governor check against the engagement's evidence and record the pass/fail result with grounds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkId
 * @param {ActionParam.PrimitiveType<"string">} checkName
 * @param {ActionParam.PrimitiveType<"integer">} checkOrder
 * @param {ActionParam.PrimitiveType<"string">} [checkResult]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [engagementId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [evidenceBasis]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isHardViolation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateComplianceCheck extends ActionDefinition<evaluateComplianceCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateComplianceCheck';
    description: "Run a single Governor check against the engagement's evidence and record the pass/fail result with grounds.";
    displayName: 'Evaluate Compliance Check';
    modifiedEntities: {
      ComplianceCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateComplianceCheck.ParamsDefinition;
    rid: 'ri.action.evaluate-compliance-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-compliance-check';

    signatures: evaluateComplianceCheck.Signatures;
  };
  apiName: 'evaluateComplianceCheck';
  type: 'action';
  unsanitizedApiName: 'evaluate-compliance-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateComplianceCheck: evaluateComplianceCheck = {
  apiName: 'evaluateComplianceCheck',
  type: 'action',
  unsanitizedApiName: 'evaluate-compliance-check',
  osdkMetadata: $osdkMetadata,
};
