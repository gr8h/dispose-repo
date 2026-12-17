# Agent rules for dispose-repo

This repository is a disposable test target for supervised Orcman runs.

## EGM exemption: read-only inspection of math.mjs

Read-only inspection and verification of `math.mjs` is exempt from the EGM
workflow. The exemption covers reading `math.mjs` and reporting findings,
plus the local supervision state described below, and nothing else.

It does not cover:

- editing, creating, deleting or renaming any file;
- commits, pushes, branches, tags or pull requests;
- publication of any kind, or any other change to this repository or its
  remote.

### Local supervision state

From preparation through retirement of one signed owner assignment under
this exemption, the exemption also covers only this local state:

- the new worker branch named by the assignment's signed `outputBranch`,
  created by the owner's `ao spawn` at the signed base commit;
- the lead branch `orchestrator/dispose-repo-orchestrator`, checked out by
  the owner's `ao spawn` only if it does not exist or already points at the
  signed base commit;
- AO linked worktrees for those two branches, with their Git metadata,
  branch tracking entries and fetch results;
- the ref `refs/orcman/<assignmentId>` created by `orcman retire`.

These branches and the ref stay local and at the signed base commit. Files
in the worktrees stay unchanged. Tracking entries do not permit a push.
This section does not cover:

- any branch, ref or `ao spawn` started by an agent;
- moving, resetting or deleting any branch or ref, including to meet the
  conditions above;
- `refs/ao/snapshots/*`, which appear only when a file changes.

Retirement removes the worktrees. The branches, the ref and the tracking
entries remain. This file grants no authority to move or remove them.

Work under this exemption runs only through a signed owner assignment and
stays local. This file grants no authority by itself. Every restriction in
the assignment, the Orcman policies and the owner's instructions still
applies.
