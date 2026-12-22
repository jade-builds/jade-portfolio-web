import { K8S_SECTIONS, K8S_TOPIC_CATALOG } from "./catalog";
import { CORE_CONCEPTS_CLUSTER_AND_PODS } from "./topics/core-concepts-cluster-and-pods";
import { CORE_CONCEPTS_DEPLOYMENTS_AND_NAMESPACES } from "./topics/core-concepts-deployments-and-namespaces";
import { topic as coreConceptsImperativeAndYamlWorkflow } from "./topics/core-concepts-imperative-and-yaml-workflow";
import { topic as configurationCommandsArgsAndEnv } from "./topics/configuration-commands-args-and-env";
import { topic as configurationConfigmapsAndSecrets } from "./topics/configuration-configmaps-and-secrets";
import { topic as configurationResourcesAndQuotas } from "./topics/configuration-resources-and-quotas";
import { topic as configurationDockerImagesAndBuild } from "./topics/configuration-docker-images-and-build";
import { topic as multiContainerSharedNetworkAndVolumes } from "./topics/multi-container-shared-network-and-volumes";
import { topic as multiContainerInitContainers } from "./topics/multi-container-init-containers";
import { topic as multiContainerSidecarAdapterAmbassador } from "./topics/multi-container-sidecar-adapter-ambassador";
import { topic as observabilityProbesAndLifecycle } from "./topics/observability-probes-and-lifecycle";
import { topic as observabilityLogsAndMetrics } from "./topics/observability-logs-and-metrics";
import { topic as observabilityDebuggingAndEphemeral } from "./topics/observability-debugging-and-ephemeral";
import { topic as podDesignLabelsSelectorsAnnotations } from "./topics/pod-design-labels-selectors-annotations";
import { topic as podDesignRollingBlueGreenCanary } from "./topics/pod-design-rolling-blue-green-canary";
import { topic as podDesignJobsAndCronjobs } from "./topics/pod-design-jobs-and-cronjobs";
import { topic as podDesignSchedulingConstraints } from "./topics/pod-design-scheduling-constraints";
import { topic as servicesNetworkingServiceTypes } from "./topics/services-networking-service-types";
import { topic as servicesNetworkingIngressRouting } from "./topics/services-networking-ingress-routing";
import { topic as servicesNetworkingNetworkPolicies } from "./topics/services-networking-network-policies";
import { topic as servicesNetworkingDnsAndTroubleshooting } from "./topics/services-networking-dns-and-troubleshooting";
import { topic as statePersistenceVolumesAndPvPvc } from "./topics/state-persistence-volumes-and-pv-pvc";
import { topic as statePersistenceStorageclassDynamic } from "./topics/state-persistence-storageclass-dynamic";
import { topic as statePersistenceStatefulPatterns } from "./topics/state-persistence-stateful-patterns";
import { topic as securityRbacServiceAccounts } from "./topics/security-rbac-service-accounts";
import { topic as securityRbacRolesAndBindings } from "./topics/security-rbac-roles-and-bindings";
import { topic as securityRbacSecurityContextAndAdmission } from "./topics/security-rbac-security-context-and-admission";
import { topic as crdHelmKustomizeCrdAndOperators } from "./topics/crd-helm-kustomize-crd-and-operators";
import { topic as crdHelmKustomizeHelmLifecycle } from "./topics/crd-helm-kustomize-helm-lifecycle";
import { topic as crdHelmKustomizeKustomizeOverlays } from "./topics/crd-helm-kustomize-kustomize-overlays";
import { topic as examStrategyContextAndShellSpeed } from "./topics/exam-strategy-context-and-shell-speed";
import { topic as examStrategyDocsNavigationAndTime } from "./topics/exam-strategy-docs-navigation-and-time";
import { topic as examStrategyMockChecklistAndVerification } from "./topics/exam-strategy-mock-checklist-and-verification";
import type {
  K8sSection,
  K8sSectionId,
  K8sSectionProgress,
  K8sStats,
  K8sTopicCatalogItem,
  K8sTopicDetail,
} from "./types";

export type {
  K8sCodeSnippet,
  K8sCoreConcept,
  K8sExamTrap,
  K8sOfficialDoc,
  K8sSection,
  K8sSectionId,
  K8sSectionProgress,
  K8sStats,
  K8sTopicCatalogItem,
  K8sTopicDetail,
  K8sTopicStatus,
} from "./types";

const TOPIC_DETAILS: readonly K8sTopicDetail[] = [
  CORE_CONCEPTS_CLUSTER_AND_PODS,
  CORE_CONCEPTS_DEPLOYMENTS_AND_NAMESPACES,
  coreConceptsImperativeAndYamlWorkflow,
  configurationCommandsArgsAndEnv,
  configurationConfigmapsAndSecrets,
  configurationResourcesAndQuotas,
  configurationDockerImagesAndBuild,
  multiContainerSharedNetworkAndVolumes,
  multiContainerInitContainers,
  multiContainerSidecarAdapterAmbassador,
  observabilityProbesAndLifecycle,
  observabilityLogsAndMetrics,
  observabilityDebuggingAndEphemeral,
  podDesignLabelsSelectorsAnnotations,
  podDesignRollingBlueGreenCanary,
  podDesignJobsAndCronjobs,
  podDesignSchedulingConstraints,
  servicesNetworkingServiceTypes,
  servicesNetworkingIngressRouting,
  servicesNetworkingNetworkPolicies,
  servicesNetworkingDnsAndTroubleshooting,
  statePersistenceVolumesAndPvPvc,
  statePersistenceStorageclassDynamic,
  statePersistenceStatefulPatterns,
  securityRbacServiceAccounts,
  securityRbacRolesAndBindings,
  securityRbacSecurityContextAndAdmission,
  crdHelmKustomizeCrdAndOperators,
  crdHelmKustomizeHelmLifecycle,
  crdHelmKustomizeKustomizeOverlays,
  examStrategyContextAndShellSpeed,
  examStrategyDocsNavigationAndTime,
  examStrategyMockChecklistAndVerification,
];

const TOPIC_DETAIL_MAP = new Map<string, K8sTopicDetail>(
  TOPIC_DETAILS.map((detail) => [detail.slug, detail]),
);

const SECTION_ORDER_MAP = new Map<K8sSectionId, number>(
  K8S_SECTIONS.map((section) => [section.id, section.order]),
);

function sortCatalogItems(
  a: K8sTopicCatalogItem,
  b: K8sTopicCatalogItem,
): number {
  const orderA = SECTION_ORDER_MAP.get(a.sectionId) ?? Number.MAX_SAFE_INTEGER;
  const orderB = SECTION_ORDER_MAP.get(b.sectionId) ?? Number.MAX_SAFE_INTEGER;
  if (orderA !== orderB) return orderA - orderB;
  return a.orderInSection - b.orderInSection;
}

const ORDERED_PUBLISHED_CATALOG: readonly K8sTopicCatalogItem[] = [
  ...K8S_TOPIC_CATALOG,
]
  .filter((item) => item.status === "published" && TOPIC_DETAIL_MAP.has(item.slug))
  .sort(sortCatalogItems);

export function getK8sSections(): readonly K8sSection[] {
  return K8S_SECTIONS;
}

export function getK8sSectionById(id: K8sSectionId): K8sSection | undefined {
  return K8S_SECTIONS.find((section) => section.id === id);
}

export function getK8sCatalog(): readonly K8sTopicCatalogItem[] {
  return K8S_TOPIC_CATALOG;
}

export function getK8sTopicsBySection(
  sectionId: K8sSectionId,
): K8sTopicCatalogItem[] {
  return K8S_TOPIC_CATALOG.filter((item) => item.sectionId === sectionId).sort(
    (a, b) => a.orderInSection - b.orderInSection,
  );
}

export function getPublishedK8sTopics(): K8sTopicDetail[] {
  const ordered: K8sTopicDetail[] = [];
  for (const item of ORDERED_PUBLISHED_CATALOG) {
    const detail = TOPIC_DETAIL_MAP.get(item.slug);
    if (detail) {
      ordered.push(detail);
    }
  }
  return ordered;
}

export function getK8sTopicDetailBySlug(
  slug: string,
): K8sTopicDetail | undefined {
  return TOPIC_DETAIL_MAP.get(slug);
}

export function getAdjacentPublishedK8sTopics(slug: string): {
  prev: K8sTopicCatalogItem | null;
  next: K8sTopicCatalogItem | null;
} {
  const index = ORDERED_PUBLISHED_CATALOG.findIndex((item) => item.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? ORDERED_PUBLISHED_CATALOG[index - 1] : null,
    next:
      index < ORDERED_PUBLISHED_CATALOG.length - 1
        ? ORDERED_PUBLISHED_CATALOG[index + 1]
        : null,
  };
}

export function getK8sStats(): K8sStats {
  const sectionProgress = K8S_SECTIONS.reduce(
    (acc, section) => {
      acc[section.id] = { published: 0, total: 0 };
      return acc;
    },
    {} as Record<K8sSectionId, K8sSectionProgress>,
  );

  let publishedCount = 0;

  for (const item of K8S_TOPIC_CATALOG) {
    sectionProgress[item.sectionId].total += 1;
    if (item.status === "published") {
      sectionProgress[item.sectionId].published += 1;
      publishedCount += 1;
    }
  }

  return {
    publishedCount,
    totalCount: K8S_TOPIC_CATALOG.length,
    sectionProgress,
  };
}
