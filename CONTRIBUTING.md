# Contributing

`main` is the production branch. Use short-lived `feature/<name>`, `fix/<name>`,
or `chore/<name>` branches for changes. This website does not use a separate
integration branch.

## Changes

1. Update `main` and create a working branch from it.
2. Open a pull request targeting `main`.
3. Run `npm ci`, `npm run lint`, and `npm run build`; check the deployment preview.
4. Merge the reviewed pull request and delete the working branch.

Merging into `main` triggers the hosting project's production deployment.
Build and publishing settings live in that project rather than a second release
pipeline in this repository.

## Branch protection

Require pull requests on `main`. Block force pushes and branch deletion.
Keep changes on their working branch until validation and review are complete.
