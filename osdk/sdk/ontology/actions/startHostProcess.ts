import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace startHostProcess {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    hostVersion: {
      displayName: 'HostVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRunning: {
      displayName: 'IsRunning';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    platform: {
      displayName: 'Platform';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    processId: {
      displayName: 'ProcessId';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Launches a new Watashi host process instance and records its startup metadata.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hostVersion: ActionParam.PrimitiveType<'string'>;

    readonly isRunning: ActionParam.PrimitiveType<'boolean'>;

    readonly platform?: ActionParam.PrimitiveType<'string'> | null;

    readonly processId: ActionParam.PrimitiveType<'integer'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Launches a new Watashi host process instance and records its startup metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: startHostProcess.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<startHostProcess.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Launches a new Watashi host process instance and records its startup metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hostVersion
 * @param {ActionParam.PrimitiveType<"boolean">} isRunning
 * @param {ActionParam.PrimitiveType<"string">} [platform]
 * @param {ActionParam.PrimitiveType<"integer">} processId
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface startHostProcess extends ActionDefinition<startHostProcess.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'startHostProcess';
    description: 'Launches a new Watashi host process instance and records its startup metadata.';
    displayName: 'Start Host Process';
    modifiedEntities: {
      WatashiHostProcess: {
        created: true;
        modified: false;
      };
    };
    parameters: startHostProcess.ParamsDefinition;
    rid: 'ri.action.start-host-process';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'start-host-process';

    signatures: startHostProcess.Signatures;
  };
  apiName: 'startHostProcess';
  type: 'action';
  unsanitizedApiName: 'start-host-process';
  osdkMetadata: typeof $osdkMetadata;
}

export const startHostProcess: startHostProcess = {
  apiName: 'startHostProcess',
  type: 'action',
  unsanitizedApiName: 'start-host-process',
  osdkMetadata: $osdkMetadata,
};
