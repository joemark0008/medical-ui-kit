# Changesets

Every change to `packages/react` that users should know about ships with a changeset:

```sh
npx changeset
```

Pick the bump (patch, minor, major) and describe the change. The release workflow turns pending
changesets into a "Version Packages" pull request; merging it publishes `@joemark0008/medkit` to npm.
