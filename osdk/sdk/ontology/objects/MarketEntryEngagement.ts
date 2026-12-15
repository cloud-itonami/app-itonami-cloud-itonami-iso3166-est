import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { JurisdictionAssessment } from './JurisdictionAssessment.js';
import type { ComplianceCheck } from './ComplianceCheck.js';
import type { ProcurementFiling } from './ProcurementFiling.js';
import type { GovernorDecision } from './GovernorDecision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MarketEntryEngagement {
  export type PropertyKeys =
    | 'ariregisterRegistered'
    | 'createdAt'
    | 'egressPermitted'
    | 'engagementEnd'
    | 'engagementId'
    | 'engagementPhase'
    | 'engagementStart'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasEresidency'
    | 'operatorCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly complianceChecks: ComplianceCheck.ObjectSet;
    readonly engagements: JurisdictionAssessment.ObjectSet;
    readonly governorDecisions: GovernorDecision.ObjectSet;
    readonly procurementFilings: ProcurementFiling.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AriregisterRegistered'
     */
    readonly ariregisterRegistered: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EngagementEnd'
     */
    readonly engagementEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EngagementId'
     */
    readonly engagementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EngagementPhase'
     */
    readonly engagementPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EngagementStart'
     */
    readonly engagementStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasEresidency'
     */
    readonly hasEresidency: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorCode'
     */
    readonly operatorCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MarketEntryEngagement, MarketEntryEngagement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryEngagement.Props = keyof MarketEntryEngagement.Props,
  > = $Osdk.Instance<MarketEntryEngagement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryEngagement.Props = keyof MarketEntryEngagement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MarketEntryEngagement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MarketEntryEngagement';
  primaryKeyApiName: 'engagementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MarketEntryEngagement.ObjectSet;
    props: MarketEntryEngagement.Props;
    linksType: MarketEntryEngagement.Links;
    strictProps: MarketEntryEngagement.StrictProps;
    requiredProps: 'engagementId';
    apiName: 'MarketEntryEngagement';
    description: 'An engagement record for an operator seeking to enter the public-procurement market in a given jurisdiction, tracking phases, filings, and compliance status.';
    displayName: 'Market-Entry Engagement';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      complianceChecks: $ObjectMetadata.Link<ComplianceCheck, true>;
      engagements: $ObjectMetadata.Link<JurisdictionAssessment, true>;
      governorDecisions: $ObjectMetadata.Link<GovernorDecision, true>;
      procurementFilings: $ObjectMetadata.Link<ProcurementFiling, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'engagementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AriregisterRegistered'
       */
      ariregisterRegistered: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EngagementEnd'
       */
      engagementEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EngagementId'
       */
      engagementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EngagementPhase'
       */
      engagementPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EngagementStart'
       */
      engagementStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasEresidency'
       */
      hasEresidency: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorCode'
       */
      operatorCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MarketEntryEngagement';
    status: 'ACTIVE';
    titleProperty: 'engagementId';
    type: 'object';
    visibility: undefined;
  };
}

export const MarketEntryEngagement = {
  type: 'object',
  apiName: 'MarketEntryEngagement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'engagementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MarketEntryEngagement',
  },
} satisfies MarketEntryEngagement & { internalDoNotUseMetadata: { rid: string } } as MarketEntryEngagement;
