import { IconGitBranch } from "@tabler/icons-react";
import { useRepositoryStore } from "../../stores/repositoryStore";

export const CurrentBranch = () => {
  const repositoryInfo = useRepositoryStore((s) => s.repositoryInfo);

  if (!repositoryInfo) {
    return null;
  }

  const branchName = repositoryInfo.is_detached
    ? "HEAD detached"
    : repositoryInfo.current_branch || "No branch";

  const repoState = repositoryInfo.repo_state;
  const STATE_LABELS: Record<string, string> = {
    merge: "MERGING",
    rebase: "REBASING",
    "cherry-pick": "CHERRY‑PICKING",
    revert: "REVERTING",
    bisect: "BISECTING",
  };
  const stateLabel = repoState && repoState !== "clean" ? (STATE_LABELS[repoState] ?? null) : null;

  return (
    <div className="current-branch border-border bg-bg-well text-text-primary py-card-y flex items-center gap-2 border-b px-3">
      <IconGitBranch size={14} stroke={1.75} className="text-badge-branch shrink-0" aria-hidden />
      <span
        className="branch-name min-w-0 shrink truncate font-mono font-medium"
        title={branchName}
      >
        {branchName}
      </span>
      {stateLabel && (
        <span className="repo-state-label text-warning bg-warning-bg text-2xs shrink-0 rounded px-1.5 py-0.5 font-bold">
          {stateLabel}
        </span>
      )}
    </div>
  );
};
