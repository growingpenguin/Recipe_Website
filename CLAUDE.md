# Recipe_Website

Project instructions for Claude Code.

## Git workflow (GitFlow)

Whenever you create, modify, or add files and need to commit changes, always follow the GitFlow branching process:

1. Create a new feature branch from `develop`.
2. Make and commit all changes on the feature branch.
3. Merge the feature branch into `develop` after the changes are reviewed and tested.
4. Merge `develop` into `main` only when the changes are ready for release.

Do not commit or push changes directly to `develop` or `main`.

Use branch names such as:

```
feature/<short-description>
```

Before making any repository changes, check the current branch and ensure that you are working on the correct feature branch.
