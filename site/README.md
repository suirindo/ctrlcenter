# The documentation site

[boostctrl.github.io/ctrlcenter](https://boostctrl.github.io/ctrlcenter/),
built with [Starlight](https://starlight.astro.build/).

```bash
npm ci                    # at the repository's root: the app's packages
cd site && npm ci
npm run dev               # at http://localhost:4321/ctrlcenter/
npm run build             # into dist/, and check every link
cd ..
npx playwright-core install chromium
node site/scripts/smoke.mjs # axe, phone-width overflow, and search keyboard checks
```

CI builds it on every push. `.github/workflows/docs.yml` publishes it when
`main` moves, which is at a release; run by hand on `develop`
(`gh workflow run docs.yml --ref develop`), it publishes what's there now,
with a line on each page saying it describes the next release.

## Where each page comes from

| Pages | Edit |
| --- | --- |
| The front page, Start here, Reference | `src/content/docs/` |
| Guide | the in-app Help: `app/help/topics/` and `lib/help-topics.ts` |
| An integration's page | its entry in `lib/services/`, and `src/notes/integrations/<id>.md` for anything more |
| Security, Contributing | `SECURITY.md` and `CONTRIBUTING.md` |
| Pictures | `npm run screenshots`, at the repository's root |

`scripts/generate.mjs` makes the second to the last from the app each time the
site is built, so git ignores them.

## Writing for it

- For someone who runs CtrlCenter at home and has never read its code.
- The steps first. Why comes after, if they need it.
- Link to a page from the site's root, with a slash at the end:
  `/guide/alerts/`.
- A `config.yaml` example opens with ` ```yaml title="config.yaml" `, and
  `lib/docs.test.ts` checks that the app reads all of it. The same test fails
  on an environment variable, a setting or a kind of widget that
  `reference/` doesn't mention.
