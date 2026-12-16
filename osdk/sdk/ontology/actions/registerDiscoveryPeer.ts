import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDiscoveryPeer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    discoveryMethod: {
      displayName: 'DiscoveryMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    discoveryTimestamp: {
      displayName: 'DiscoveryTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    peerHostname: {
      displayName: 'PeerHostname';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    peerPort: {
      displayName: 'PeerPort';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    trusted: {
      displayName: 'Trusted';
      multiplicity: false;
      nullable: true;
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
   * Registers a new peer node into the discovery record set, validating hostname format and port range before admission.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly discoveryMethod: ActionParam.PrimitiveType<'string'>;

    readonly discoveryTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly peerHostname: ActionParam.PrimitiveType<'string'>;

    readonly peerPort: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly trusted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new peer node into the discovery record set, validating hostname format and port range before admission.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDiscoveryPeer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDiscoveryPeer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new peer node into the discovery record set, validating hostname format and port range before admission.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} discoveryMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} [discoveryTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} peerHostname
 * @param {ActionParam.PrimitiveType<"integer">} peerPort
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [trusted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerDiscoveryPeer extends ActionDefinition<registerDiscoveryPeer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDiscoveryPeer';
    description: 'Registers a new peer node into the discovery record set, validating hostname format and port range before admission.';
    displayName: 'Register Discovery Peer';
    modifiedEntities: {
      NetworkDiscoveryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDiscoveryPeer.ParamsDefinition;
    rid: 'ri.action.register-discovery-peer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-discovery-peer';

    signatures: registerDiscoveryPeer.Signatures;
  };
  apiName: 'registerDiscoveryPeer';
  type: 'action';
  unsanitizedApiName: 'register-discovery-peer';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDiscoveryPeer: registerDiscoveryPeer = {
  apiName: 'registerDiscoveryPeer',
  type: 'action',
  unsanitizedApiName: 'register-discovery-peer',
  osdkMetadata: $osdkMetadata,
};
