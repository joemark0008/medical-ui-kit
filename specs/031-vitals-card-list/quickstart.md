# Quickstart: validate vitals-card-list

```sh
. ~/.nvm/nvm.sh && nvm use 22
npx vitest run apps/www/registry/medkit/vitals-card-list   # item tests
npm run typecheck -w apps/www && npx eslint apps/www && npx prettier --check apps/www packages
npm run registry:build -w apps/www && test -f apps/www/public/r/vitals-card-list.json
npm run build -w packages/react
```

Docs: open `https://medical-ui-kit.joemarkgimeno.com/docs/vitals-card-list` — the page is grouped
under Vitals Card designs, demo shows six fictional vitals (one high, one critical), the
variant/dense switch changes the look only.
