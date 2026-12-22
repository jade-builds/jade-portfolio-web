import { ALGORITHM_CATALOG, ALGORITHM_CATEGORIES } from "./catalog";
import { problem as bfCarpet } from "./problems/bf-carpet";
import { problem as bfDividePowerGrid } from "./problems/bf-divide-power-grid";
import { problem as bfFatigue } from "./problems/bf-fatigue";
import { problem as bfFindPrime } from "./problems/bf-find-prime";
import { problem as bfMinRectangle } from "./problems/bf-min-rectangle";
import { problem as bfMockExam } from "./problems/bf-mock-exam";
import { problem as bfVowelDictionary } from "./problems/bf-vowel-dictionary";
import { problem as bfsFillPuzzlePieces } from "./problems/bfs-fill-puzzle-pieces";
import { problem as bfsGameMapShortestPath } from "./problems/bfs-game-map-shortest-path";
import { problem as bfsPickUpItem } from "./problems/bfs-pick-up-item";
import { problem as bfsWordConversion } from "./problems/bfs-word-conversion";
import { problem as bsImmigration } from "./problems/bs-immigration";
import { problem as bsSteppingStone } from "./problems/bs-stepping-stone";
import { problem as dfsNetwork } from "./problems/dfs-network";
import { problem as dfsTargetNumber } from "./problems/dfs-target-number";
import { problem as dfsTravelRoute } from "./problems/dfs-travel-route";
import { problem as dpArithmeticOperations } from "./problems/dp-arithmetic-operations";
import { problem as dpExpressWithN } from "./problems/dp-express-with-n";
import { problem as dpIntegerTriangle } from "./problems/dp-integer-triangle";
import { problem as dpThievery } from "./problems/dp-thievery";
import { problem as dpWayToSchool } from "./problems/dp-way-to-school";
import { problem as graphFarthestNode } from "./problems/graph-farthest-node";
import { problem as graphNumberOfRooms } from "./problems/graph-number-of-rooms";
import { problem as graphRanking } from "./problems/graph-ranking";
import { problem as greedyConnectIslands } from "./problems/greedy-connect-islands";
import { problem as greedyGymSuit } from "./problems/greedy-gym-suit";
import { problem as greedyJoystick } from "./problems/greedy-joystick";
import { problem as greedyLifeboat } from "./problems/greedy-lifeboat";
import { problem as greedyMakeBigNumber } from "./problems/greedy-make-big-number";
import { problem as greedySpeedCamera } from "./problems/greedy-speed-camera";
import { problem as hashBestAlbum } from "./problems/hash-best-album";
import { problem as hashClothes } from "./problems/hash-clothes";
import { problem as hashPhoneBook } from "./problems/hash-phone-book";
import { problem as hashPonketmon } from "./problems/hash-ponketmon";
import { HASH_UNFINISHED_RUNNER_DETAIL } from "./problems/hash-unfinished-runner";
import { problem as heapDiskController } from "./problems/heap-disk-controller";
import { problem as heapDualPriorityQueue } from "./problems/heap-dual-priority-queue";
import { problem as heapMoreSpicy } from "./problems/heap-more-spicy";
import { problem as sortHIndex } from "./problems/sort-h-index";
import { problem as sortKthNumber } from "./problems/sort-kth-number";
import { problem as sortLargestNumber } from "./problems/sort-largest-number";
import { problem as sqBridgeTruck } from "./problems/sq-bridge-truck";
import { problem as sqCorrectParentheses } from "./problems/sq-correct-parentheses";
import { problem as sqFeatureDevelopment } from "./problems/sq-feature-development";
import { problem as sqHateSameNumber } from "./problems/sq-hate-same-number";
import { problem as sqProcess } from "./problems/sq-process";
import { problem as sqStockPrice } from "./problems/sq-stock-price";
import type {
  AlgorithmCatalogItem,
  AlgorithmCategory,
  AlgorithmCategoryId,
  AlgorithmCategoryProgress,
  AlgorithmProblemDetail,
  AlgorithmStats,
} from "./types";

const PROBLEM_DETAILS: readonly AlgorithmProblemDetail[] = [
  // 1. 해시 (5)
  hashPonketmon,
  HASH_UNFINISHED_RUNNER_DETAIL,
  hashPhoneBook,
  hashClothes,
  hashBestAlbum,
  // 2. 스택 / 큐 (6)
  sqHateSameNumber,
  sqFeatureDevelopment,
  sqCorrectParentheses,
  sqProcess,
  sqBridgeTruck,
  sqStockPrice,
  // 3. 힙 (3)
  heapMoreSpicy,
  heapDiskController,
  heapDualPriorityQueue,
  // 4. 정렬 (3)
  sortKthNumber,
  sortLargestNumber,
  sortHIndex,
  // 5. 완전탐색 (7)
  bfMinRectangle,
  bfMockExam,
  bfFindPrime,
  bfCarpet,
  bfFatigue,
  bfDividePowerGrid,
  bfVowelDictionary,
  // 6. 탐욕법 (6)
  greedyGymSuit,
  greedyJoystick,
  greedyMakeBigNumber,
  greedyLifeboat,
  greedyConnectIslands,
  greedySpeedCamera,
  // 7. 동적계획법 (5)
  dpExpressWithN,
  dpIntegerTriangle,
  dpWayToSchool,
  dpArithmeticOperations,
  dpThievery,
  // 8. 깊이 / 너비 우선 탐색 (7)
  dfsTargetNumber,
  dfsNetwork,
  bfsGameMapShortestPath,
  bfsWordConversion,
  dfsTravelRoute,
  bfsPickUpItem,
  bfsFillPuzzlePieces,
  // 9. 이분탐색 (2)
  bsImmigration,
  bsSteppingStone,
  // 10. 그래프 (3)
  graphFarthestNode,
  graphRanking,
  graphNumberOfRooms,
];

export const PUBLISHED_PROBLEMS: Record<string, AlgorithmProblemDetail> =
  Object.fromEntries(PROBLEM_DETAILS.map((detail) => [detail.slug, detail]));

const PROBLEM_DETAIL_MAP = new Map<string, AlgorithmProblemDetail>(
  PROBLEM_DETAILS.map((detail) => [detail.slug, detail]),
);

const CATEGORY_MAP = new Map<AlgorithmCategoryId, AlgorithmCategory>(
  ALGORITHM_CATEGORIES.map((category) => [category.id, category]),
);

export type {
  AlgorithmApproach,
  AlgorithmBenchmarkRow,
  AlgorithmCatalogItem,
  AlgorithmCategory,
  AlgorithmCategoryId,
  AlgorithmCategoryProgress,
  AlgorithmDryRun,
  AlgorithmDryRunStep,
  AlgorithmExampleIO,
  AlgorithmExecutionVerification,
  AlgorithmFollowUp,
  AlgorithmImplementation,
  AlgorithmLevel,
  AlgorithmProblemDetail,
  AlgorithmRuntimeVerification,
  AlgorithmSpec,
  AlgorithmSpecConstraint,
  AlgorithmStats,
  AlgorithmStatus,
  AlgorithmTestCaseResult,
} from "./types";

export { ALGORITHM_CATALOG, ALGORITHM_CATEGORIES } from "./catalog";

export function getAlgorithmCategories(): readonly AlgorithmCategory[] {
  return ALGORITHM_CATEGORIES;
}

export function getAlgorithmCategoryById(
  id: AlgorithmCategoryId,
): AlgorithmCategory | undefined {
  return CATEGORY_MAP.get(id);
}

export function getAlgorithmCatalog(): readonly AlgorithmCatalogItem[] {
  return ALGORITHM_CATALOG;
}

export function getCatalogItemBySlug(
  slug: string,
): AlgorithmCatalogItem | undefined {
  return ALGORITHM_CATALOG.find((item) => item.slug === slug);
}

export function getPublishedCatalogItems(): readonly AlgorithmCatalogItem[] {
  return ALGORITHM_CATALOG.filter((item) => item.status === "published");
}

export function getPublishedProblems(): readonly AlgorithmProblemDetail[] {
  return PROBLEM_DETAILS;
}

export function getProblemDetailBySlug(
  slug: string,
): AlgorithmProblemDetail | undefined {
  return PROBLEM_DETAIL_MAP.get(slug);
}

export function getAlgorithmProblemDetail(
  slug: string,
): AlgorithmProblemDetail | undefined {
  return PROBLEM_DETAIL_MAP.get(slug);
}

export function getAlgorithmStats(): AlgorithmStats {
  const categoryProgress = {} as Record<
    AlgorithmCategoryId,
    AlgorithmCategoryProgress
  >;

  for (const category of ALGORITHM_CATEGORIES) {
    categoryProgress[category.id] = {
      categoryId: category.id,
      published: 0,
      total: 0,
    };
  }

  let publishedCount = 0;

  for (const item of ALGORITHM_CATALOG) {
    const progress = categoryProgress[item.categoryId];
    progress.total += 1;
    if (item.status === "published") {
      progress.published += 1;
      publishedCount += 1;
    }
  }

  return {
    publishedCount,
    totalCount: ALGORITHM_CATALOG.length,
    categoryProgress,
  };
}
