import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace catalogRegulatoryFact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogedAt: {
      displayName: 'CatalogedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    factKey: {
      displayName: 'FactKey';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sourceAuthority: {
      displayName: 'SourceAuthority';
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
   * Adds or updates a regulatory fact in the jurisdiction fact catalog with verification status and confidence scoring.
   */
  export interface Params {
    readonly catalogedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factKey: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly sourceAuthority: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds or updates a regulatory fact in the jurisdiction fact catalog with verification status and confidence scoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: catalogRegulatoryFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<catalogRegulatoryFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds or updates a regulatory fact in the jurisdiction fact catalog with verification status and confidence scoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [catalogedAt]
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factKey
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"string">} sourceAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface catalogRegulatoryFact extends ActionDefinition<catalogRegulatoryFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'catalogRegulatoryFact';
    description: 'Adds or updates a regulatory fact in the jurisdiction fact catalog with verification status and confidence scoring.';
    displayName: 'Catalog Regulatory Fact';
    modifiedEntities: {
      RegulatoryFact: {
        created: true;
        modified: false;
      };
    };
    parameters: catalogRegulatoryFact.ParamsDefinition;
    rid: 'ri.action.catalog-regulatory-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'catalog-regulatory-fact';

    signatures: catalogRegulatoryFact.Signatures;
  };
  apiName: 'catalogRegulatoryFact';
  type: 'action';
  unsanitizedApiName: 'catalog-regulatory-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const catalogRegulatoryFact: catalogRegulatoryFact = {
  apiName: 'catalogRegulatoryFact',
  type: 'action',
  unsanitizedApiName: 'catalog-regulatory-fact',
  osdkMetadata: $osdkMetadata,
};
