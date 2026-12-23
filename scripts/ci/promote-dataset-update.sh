#!/usr/bin/env bash
# Merges a dataset update that passed staging into master.
# Usage: promote-dataset-update.sh <commit> <push-url>
#
# Prints PROMOTED or SKIPPED for the CI job to report. Takes the exact commit the
# pipeline tested, not develop's tip, which may have moved on since.
set -euo pipefail

COMMIT="$1"
PUSH_URL="$2"
MARKER='[AUTOMATIC_DATASET_UPDATE]'

git fetch --quiet origin +refs/heads/master:refs/remotes/origin/master

if git merge-base --is-ancestor "$COMMIT" origin/master; then
    echo "Already on master"
    exit 0
fi

# Anything besides dataset updates is a developer's to release.
unreleased=$(git log --no-merges --fixed-strings --invert-grep --grep="$MARKER" --format='%h %s' "origin/master..$COMMIT")

if [ -n "$unreleased" ]; then
    echo "SKIPPED: develop has unreleased work"
    echo "$unreleased"
    exit 0
fi

git checkout --quiet --detach origin/master
# Not a fast-forward: master carries its own merge commits. The marker is repeated
# so that a failed production deploy still sends an alert.
git merge --no-ff -m "Merge branch 'develop'" -m "$MARKER" "$COMMIT"
git push "$PUSH_URL" HEAD:refs/heads/master

echo "PROMOTED"
