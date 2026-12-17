import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objJurisdictionDossier = defineObject({
  apiName: "JurisdictionDossier",
  displayName: "Jurisdiction Dossier",
  pluralDisplayName: "Jurisdiction Dossiers",
  description: "A thin-dossier jurisdiction record for Sudan (SDN), capturing the limited verifiable regulatory evidence and the six-check governor scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3166Code: str(),
    dossierMaturity: str(),
    evidenceCompleteness: dbl(),
    lastVerifiedAt: ts(),
    isStable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheck = defineObject({
  apiName: "GovernorCheck",
  displayName: "Governor Check",
  pluralDisplayName: "Governor Checks",
  description: "A single compliance check within the six-check Governor pipeline for Sudan market-entry verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkCode: str(),
    checkLabel: str(),
    severity: str(),
    passRate: dbl(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryOperation = defineObject({
  apiName: "MarketEntryOperation",
  displayName: "Market-Entry Operation",
  pluralDisplayName: "Market-Entry Operations",
  description: "A market-entry operation instance flowing through the langgraph-clj StateGraph pipeline for a given jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationId: str(),
    currentPhase: str(),
    startedAt: ts(),
    completedAt: ts(),
    isTerminal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record in the audit ledger capturing a compliance decision or state transition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entrySequence: int(),
    eventKind: str(),
    recordedAt: ts(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryFact = defineObject({
  apiName: "RegulatoryFact",
  displayName: "Regulatory Fact",
  pluralDisplayName: "Regulatory Facts",
  description: "A single verified or unverified regulatory fact from the jurisdiction fact catalog (src/marketentry/facts.cljk).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factKey: str(),
    sourceAuthority: str(),
    isVerified: bool(),
    confidenceScore: dbl(),
    catalogedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorAssessment = defineObject({
  apiName: "AdvisorAssessment",
  displayName: "Advisor Assessment",
  pluralDisplayName: "Advisor Assessments",
  description: "An assessment produced by the MarketEntry-LLM mock advisor during a compliance evaluation cycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentId: str(),
    recommendation: str(),
    confidenceLevel: dbl(),
    generatedAt: ts(),
    requiresHumanReview: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJurisdictionContainsGovernorCheck = defineLink({
  apiName: "jurisdictionContainsGovernorCheck",
  one: {
    object: objJurisdictionDossier,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheck,
    metadata: {
      apiName: "jurisdictionDossier",
      displayName: "jurisdictionDossier",
      pluralDisplayName: "jurisdictionDossier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionCatalogsRegulatoryFact = defineLink({
  apiName: "jurisdictionCatalogsRegulatoryFact",
  one: {
    object: objJurisdictionDossier,
    metadata: {
      apiName: "regulatoryFacts",
      displayName: "regulatoryFacts",
      pluralDisplayName: "regulatoryFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryFact,
    metadata: {
      apiName: "jurisdictionDossier",
      displayName: "jurisdictionDossier",
      pluralDisplayName: "jurisdictionDossier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMarketEntryOperationTriggersGovernorCheck = defineLink({
  apiName: "marketEntryOperationTriggersGovernorCheck",
  one: {
    object: objMarketEntryOperation,
    metadata: {
      apiName: "triggeredChecks",
      displayName: "triggeredChecks",
      pluralDisplayName: "triggeredChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheck,
    metadata: {
      apiName: "marketEntryOperation",
      displayName: "marketEntryOperation",
      pluralDisplayName: "marketEntryOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMarketEntryOperationProducesAuditLedgerEntry = defineLink({
  apiName: "marketEntryOperationProducesAuditLedgerEntry",
  one: {
    object: objMarketEntryOperation,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "marketEntryOperation",
      displayName: "marketEntryOperation",
      pluralDisplayName: "marketEntryOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisorAssessmentInformsMarketEntryOperation = defineLink({
  apiName: "advisorAssessmentInformsMarketEntryOperation",
  one: {
    object: objAdvisorAssessment,
    metadata: {
      apiName: "informedOperations",
      displayName: "informedOperations",
      pluralDisplayName: "informedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryOperation,
    metadata: {
      apiName: "advisorAssessment",
      displayName: "advisorAssessment",
      pluralDisplayName: "advisorAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEvaluateJurisdictionCompliance = defineCreateObjectAction({
  objectType: objMarketEntryOperation,
  apiName: "evaluate-jurisdiction-compliance",
  displayName: "Evaluate Jurisdiction Compliance",
  description: "Initiates a new market-entry operation and runs the six-check Governor pipeline for the given jurisdiction dossier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationId: reqStr(),
    currentPhase: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the append-only audit ledger recording a compliance decision or state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entrySequence: reqInt(),
    eventKind: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCatalogRegulatoryFact = defineCreateObjectAction({
  objectType: objRegulatoryFact,
  apiName: "catalog-regulatory-fact",
  displayName: "Catalog Regulatory Fact",
  description: "Adds or updates a regulatory fact in the jurisdiction fact catalog with verification status and confidence scoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factKey: reqStr(),
    sourceAuthority: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateAdvisorAssessment = defineCreateObjectAction({
  objectType: objAdvisorAssessment,
  apiName: "generate-advisor-assessment",
  displayName: "Generate Advisor Assessment",
  description: "Invokes the MarketEntry-LLM mock advisor to produce a recommendation for a market-entry operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentId: reqStr(),
    recommendation: reqStr(),
    confidenceLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Marks an audit ledger entry as immutable and sealed, preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entrySequence: reqInt(),
    eventKind: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
