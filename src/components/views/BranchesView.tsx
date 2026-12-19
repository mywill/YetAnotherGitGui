import { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { IconSearch, IconTrash } from "@tabler/icons-react";
import { CurrentBranch } from "../sidebar/CurrentBranch";
import { BranchTagList } from "../sidebar/BranchTagList";
import { SectionActionButton } from "../files/SectionHeader";
import { DetailsPanelLoading } from "../common/DetailsPanelStates";
import { useBranchFilterStore } from "../../stores/branchFilterStore";
import { useDialogStore } from "../../stores/dialogStore";
import { useRepositoryStore } from "../../stores/repositoryStore";
import { useSelectionStore } from "../../stores/selectionStore";
import * as git from "../../services/git";
import { runQuickCleanup } from "../../utils/cleanupActions";
import type { BranchInfo } from "../../types";

export const BranchesView = () => {
  const [running, setRunning] = useState(false);
  const branches = useRepositoryStore((s) => s.branches);
  const refsLoading = useRepositoryStore((s) => s.refsLoading);
  const showConfirm = useDialogStore((s) => s.showConfirm);
  const setActiveView = useSelectionStore((s) => s.setActiveView);
  const loadBranchesAndTags = useRepositoryStore((s) => s.loadBranchesAndTags);

  const filterQuery = useBranchFilterStore((s) => s.query);
  const setFilterQuery = useBranchFilterStore((s) => s.setQuery);
  const clearFilter = useBranchFilterStore((s) => s.clear);
  const filterInputRef = useRef<HTMLInputElement>(null);

  // Clear filter on unmount so it doesn't leak across view switches.
  useEffect(() => () => clearFilter(), [clearFilter]);

  const handleFilterKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        if (filterQuery) {
          clearFilter();
        } else {
          e.currentTarget.blur();
        }
      }
    },
    [clearFilter, filterQuery]
  );

  const handleQuickGone = () =>
    runQuickCleanup<BranchInfo>({
      fetchCandidates: () => git.listGoneBranches(),
      emptyMessage: "No local branches have a deleted remote.",
      confirmTitle: () => "Delete branches with deleted remote",
      confirmMessage: (candidates, list) =>
        `Delete ${candidates.length} local branch${candidates.length === 1 ? "" : "es"} whose remote branch was deleted on the server? This cannot be undone.\n\n${list}`,
      confirmLabel: "Delete",
      itemNoun: { singular: "branch", plural: "branches" },
      pastTenseVerb: "Deleted",
      failVerb: "delete",
      formatItemForDialog: (b) => b.name,
      runBulk: (candidates) => git.deleteBranches(candidates.map((b) => b.name)),
      refresh: () => loadBranchesAndTags(),
      mixedFailureFallbackView: "cleanup",
      setRunning,
      showConfirm,
      setActiveView,
    });

  if (refsLoading && branches.length === 0) {
    return (
      <DetailsPanelLoading className="branches-loading flex-1" label="Loading branches & tags..." />
    );
  }

  return (
    <div className="branches-view bg-bg-canvas flex flex-1 flex-col overflow-hidden">
      <CurrentBranch />
      <div className="border-border flex items-center gap-2 border-b px-3 py-1.5">
        <span className="text-text-primary shrink-0 text-xs font-medium">Filter</span>
        <div className="relative flex min-w-0 flex-1 items-center">
          <span
            className="text-text-muted pointer-events-none absolute left-1.5 inline-flex size-3 shrink-0 items-center justify-center"
            aria-hidden="true"
          >
            <IconSearch size={10} stroke={1.8} aria-hidden />
          </span>
          <input
            ref={filterInputRef}
            type="search"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            onKeyDown={handleFilterKeyDown}
            aria-label="Filter branches and tags"
            placeholder="Filter branches and tags"
            className={clsx(
              "branch-filter-input text-2xs border-border bg-bg-canvas/60 hover:bg-bg-canvas focus:border-text-muted focus-ring w-full min-w-0 rounded border py-0.5 pr-5 pl-6 font-mono transition-colors duration-150"
            )}
          />
          {filterQuery && (
            <button
              type="button"
              onClick={clearFilter}
              aria-label="Clear filter"
              className="text-text-muted hover:text-text-primary focus-ring absolute right-0.5 inline-flex size-4 items-center justify-center rounded"
              tabIndex={-1}
            >
              {"×"}
            </button>
          )}
        </div>
        <SectionActionButton
          onClick={handleQuickGone}
          title="Delete branches with no remote"
          ariaLabel="Prune branches"
          disabled={running}
        >
          <IconTrash size={12} stroke={2} aria-hidden />
          <span>{running ? "Pruning…" : "Prune branches"}</span>
        </SectionActionButton>
      </div>
      <div className="p-list-pad flex-1 overflow-y-auto">
        <BranchTagList />
      </div>
    </div>
  );
};
