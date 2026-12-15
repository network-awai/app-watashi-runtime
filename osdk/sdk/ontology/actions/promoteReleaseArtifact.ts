import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteReleaseArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactName: {
      displayName: 'ArtifactName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    artifactType: {
      displayName: 'ArtifactType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    buildCommit: {
      displayName: 'BuildCommit';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    builtAt: {
      displayName: 'BuiltAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isSigned: {
      displayName: 'IsSigned';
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
   * Promotes a built artifact to a target environment and updates its signed status.
   */
  export interface Params {
    readonly artifactName: ActionParam.PrimitiveType<'string'>;

    readonly artifactType: ActionParam.PrimitiveType<'string'>;

    readonly buildCommit: ActionParam.PrimitiveType<'string'>;

    readonly builtAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSigned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes a built artifact to a target environment and updates its signed status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteReleaseArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteReleaseArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promotes a built artifact to a target environment and updates its signed status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactName
 * @param {ActionParam.PrimitiveType<"string">} artifactType
 * @param {ActionParam.PrimitiveType<"string">} buildCommit
 * @param {ActionParam.PrimitiveType<"timestamp">} [builtAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSigned]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteReleaseArtifact extends ActionDefinition<promoteReleaseArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteReleaseArtifact';
    description: 'Promotes a built artifact to a target environment and updates its signed status.';
    displayName: 'Promote Release Artifact';
    modifiedEntities: {
      DeploymentArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteReleaseArtifact.ParamsDefinition;
    rid: 'ri.action.promote-release-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-release-artifact';

    signatures: promoteReleaseArtifact.Signatures;
  };
  apiName: 'promoteReleaseArtifact';
  type: 'action';
  unsanitizedApiName: 'promote-release-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteReleaseArtifact: promoteReleaseArtifact = {
  apiName: 'promoteReleaseArtifact',
  type: 'action',
  unsanitizedApiName: 'promote-release-artifact',
  osdkMetadata: $osdkMetadata,
};
