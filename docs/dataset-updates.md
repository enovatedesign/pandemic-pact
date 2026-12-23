# Dataset updates

How new Figshare releases reach the site. An hourly GitLab schedule on `develop`
looks for newer files and, when it finds some, releases them without a developer.

```
schedule (develop, hourly, SCHEDULED_TASK=figshare_check)
  └─ check_figshare_updates ── nothing new → done
        └─ Enovabot commits the new file IDs to develop
              └─ unit_tests → deploy_develop → smoke_develop
                    └─ promote_dataset_update merges that commit into master
                          └─ deploy_production → smoke_production
```

Everything below the commit is the ordinary pipeline in
[`decoupled-build.md`](decoupled-build.md).

## What is watched
`scripts/config/figshare-watch.ts` lists each file by article and exact name. When
several files share a name, the highest ID is the newest.

**RRNA is not watched.** Its files have dated names, so bump those IDs by hand in
`scripts/config/data-sources.ts`.

## When it stops
Nothing is committed when a watched name is missing, when a new file drops or
renames a column, or when it is over 20% smaller than the current one.

A new CSV under an unknown name is reported and ignored.

Nothing is promoted when `develop` holds any commit that isn't a dataset update
and isn't on `master` yet. The data stays on staging until someone merges by hand.

Discord gets a message for each of these, for each update, and for a failed
pipeline after one. Problems with a release are announced for two hours after it
is published; after that the job just keeps failing until they are fixed.

## Rolling back
Revert the dataset commit on `develop` and merge to `master`. The job never
re-applies an ID that was pinned before, so it waits for the client's next file.
The old file must still be in the Figshare article, because the generate looks it
up there.

## Running it by hand
See what it would do, changing nothing:

```bash
DRY_RUN=true npm run check-figshare-updates
```

To stop it, deactivate the schedule in GitLab. To release by hand, edit the IDs in
`scripts/config/data-sources.ts` and push to `develop`.

## Setup it relies on
- `ENOVABOT_SSH_PRIVATE_KEY` and `DISCORD_CHANNEL_AUTOMATIC_UPDATES_WEBHOOK` as
  CI/CD variables this project can read.
- Enovabot allowed to push to the protected `develop` and `master` branches.
- The commit marker `[AUTOMATIC_DATASET_UPDATE]`, which is what the promotion and
  failure jobs match on.
