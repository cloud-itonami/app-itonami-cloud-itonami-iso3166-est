import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceEngagementPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ariregisterRegistered: {
      displayName: 'AriregisterRegistered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    engagementEnd: {
      displayName: 'EngagementEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    engagementId: {
      displayName: 'EngagementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    engagementPhase: {
      displayName: 'EngagementPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    engagementStart: {
      displayName: 'EngagementStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    hasEresidency: {
      displayName: 'HasEresidency';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    operatorCode: {
      displayName: 'OperatorCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Move an engagement to the next phase (discovery → filing → submit → awarded → servicing), enforcing phase-transition rules.
   */
  export interface Params {
    readonly ariregisterRegistered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly engagementId: ActionParam.PrimitiveType<'string'>;

    readonly engagementPhase: ActionParam.PrimitiveType<'string'>;

    readonly engagementStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasEresidency: ActionParam.PrimitiveType<'boolean'>;

    readonly operatorCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Move an engagement to the next phase (discovery → filing → submit → awarded → servicing), enforcing phase-transition rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceEngagementPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceEngagementPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Move an engagement to the next phase (discovery → filing → submit → awarded → servicing), enforcing phase-transition rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [ariregisterRegistered]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [engagementEnd]
 * @param {ActionParam.PrimitiveType<"string">} engagementId
 * @param {ActionParam.PrimitiveType<"string">} engagementPhase
 * @param {ActionParam.PrimitiveType<"timestamp">} [engagementStart]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasEresidency
 * @param {ActionParam.PrimitiveType<"string">} operatorCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceEngagementPhase extends ActionDefinition<advanceEngagementPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceEngagementPhase';
    description: 'Move an engagement to the next phase (discovery → filing → submit → awarded → servicing), enforcing phase-transition rules.';
    displayName: 'Advance Engagement Phase';
    modifiedEntities: {
      MarketEntryEngagement: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceEngagementPhase.ParamsDefinition;
    rid: 'ri.action.advance-engagement-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-engagement-phase';

    signatures: advanceEngagementPhase.Signatures;
  };
  apiName: 'advanceEngagementPhase';
  type: 'action';
  unsanitizedApiName: 'advance-engagement-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceEngagementPhase: advanceEngagementPhase = {
  apiName: 'advanceEngagementPhase',
  type: 'action',
  unsanitizedApiName: 'advance-engagement-phase',
  osdkMetadata: $osdkMetadata,
};
