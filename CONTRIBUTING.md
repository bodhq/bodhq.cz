# Branch workflow

- `main`: stable production branch; use as the production branch.
- `develop`: integration branch; use preview deployments for testing.
- `feature/<name>`, `fix/<name>`, `chore/<name>`: short-lived branches created from `develop`.

## Changes

1. Create a working branch from the latest `develop`.
2. Open a pull request targeting `develop`.
3. Run `npm ci`, `npm run lint`, and `npm run build`; check the deployment preview.
4. Squash merge the pull request and delete the working branch.
5. Release through a pull request from `develop` to `main`. Use a merge commit to preserve shared history between these long-lived branches.

For an urgent production fix, branch from `main`, open a pull request to `main`, then merge `main` back into `develop`.

## Branch protection

Require pull requests and passing checks on `main` and `develop`. Block force
pushes and branch deletion.
