## [Unreleased]

### Summary

The automated tests also pass on Strapi 5.67.0 with Design System 2.6.0. Checked in the browser on Strapi 5.66.0 with Design System 2.5.0: the UUID management page, its dialogs and the UUID field in the Content Manager work as before. The published package does not change.

### Action

Nothing is required.

### Changed

* Development and CI run on Strapi 5.67.0 (`@strapi/strapi`, `@strapi/database`) and `@strapi/design-system`/`@strapi/icons` 2.6.0, the versions the Strapi 5.67 admin ships. Among the components, Design System 2.6 only changes the global focus outline, which now skips elements with `data-slot`; the plugin has none. Peer ranges are unchanged.
* Development and CI build and test against Strapi 5.66.0 (`@strapi/strapi`, `@strapi/database`) and `@strapi/design-system` / `@strapi/icons` 2.5.0, the versions the Strapi 5.66 admin ships. Dependabot keeps the Design System on 2.5.x. The peer ranges do not change (`@strapi/strapi` ^5.24.0, Design System ^2.0.0).
* Development tooling: eslint-config-prettier 10.2.0, globals 17.15.0, prettier 3.10.2 and styled-components 6.7.0; the lockfile is refreshed within the existing ranges.
* README and docs name Strapi 5.67.0 as the acceptance host.
* `tests/ci-contract.test.js` checks which `date-fns` copy `@base-ui/react` and the `@strapi/*` packages resolve, instead of one fixed lockfile layout: npm now hoists `date-fns` 2.30.0 to the root and nests 4.4.0 with `@base-ui/react` under `@strapi/design-system`.

### Removed

* Four development-only overrides whose reason is gone: `"zod@4.4.3"` (Strapi 5.66.0 pins zod 4.6.7), `"@strapi/data-transfer": { "ws" }` (it pins ws 8.23.0), `"@strapi/content-manager": { "dompurify" }` (it pins dompurify 3.5.0) and `"@microsoft/api-extractor": { "minimatch" }` (api-extractor 7.61.0 depends on minimatch ~11.0.9 and resolves 11.0.12). The `tar`, `glob`, `rimraf` and the other `minimatch` overrides stay, because Strapi 5.66.0, nodemon and `@vue/language-core` still pin the affected versions. `npm audit` reports the same findings before and after (0 in production dependencies).

## [2.1.6](https://github.com/Schero94/strapi-auto-uuid/compare/v2.1.5...v2.1.6) (2026-12-07)


### Bug Fixes

* **deps:** patch dompurify, tar and minimatch advisories (2026-12-07) ([#35](https://github.com/Schero94/strapi-auto-uuid/issues/35)) ([ffa1b25](https://github.com/Schero94/strapi-auto-uuid/commit/ffa1b2594c5ceea7a38e98e16ed7fba3d2135b09))


### Security (development dependencies only, no change to the published package)

* `dompurify` 3.4.17 → 3.5.0 inside `@strapi/content-manager` ([GHSA-qm7q-q8h9-jg8q](https://github.com/advisories/GHSA-qm7q-q8h9-jg8q), moderate, and [GHSA-hrxw-jjj6-2g2j](https://github.com/advisories/GHSA-hrxw-jjj6-2g2j), high: with `SAFE_FOR_TEMPLATES: true`, sanitized output can turn back into a `{{…}}` template expression when it is parsed again; fixed in 3.5.0). Scoped override `"@strapi/content-manager": { "dompurify": "^3.5.0" }`: `@strapi/content-manager` pins 3.4.17 exactly, and the newest release (5.65.0) still does. Its Wysiwyg sanitizer does not set `SAFE_FOR_TEMPLATES`, so the vulnerable path was not reachable. Remove the override once `@strapi/content-manager` depends on dompurify 3.5.0 or newer.
* `tar` 7.5.22 → 7.5.24 inside `@strapi/data-transfer` and `@strapi/cloud-cli` ([GHSA-ph3c-p786-j4rp](https://github.com/advisories/GHSA-ph3c-p786-j4rp), high: a PAX `size=Infinity` header passes validation; fixed in 7.5.24). Scoped overrides `"@strapi/data-transfer": { "tar": "^7.5.24" }` and `"@strapi/cloud-cli": { "tar": "^7.5.24" }`: both pin 7.5.22 exactly, including in 5.65.0. Remove them once Strapi depends on tar 7.5.24 or newer.
* `minimatch` 11.0.8 and 11.0.9 → 11.0.10 ([GHSA-3924-r96c-gp9w](https://github.com/advisories/GHSA-3924-r96c-gp9w), low: a `__proto__` key in the options can poison the shared matcher cache; fixed in 11.0.10). The copies under `eslint` were updated by a lockfile refresh, and the existing scoped overrides for `@strapi/cloud-cli`, `nodemon`, `@microsoft/api-extractor` and `@vue/language-core` now require `^11.0.10`.
* Not fixable here: seven further `tar` advisories (GHSA-p96f-8xj2-g85p, GHSA-rgjp-p5j7-w36x, GHSA-jmj2-9c5q-vw73, GHSA-3wwj-8j6r-q339, GHSA-4pf9-5fpx-xmr6, GHSA-6wwr-g865-f46r, GHSA-98v3-7xjr-fg83) are fixed only in tar 8. tar 8.1.4 still breaks `@strapi/data-transfer`: its backup import passes `new tar.Parser()` to `stream.pipeline()`, which tar 8 no longer supports (`ERR_INVALID_ARG_TYPE`, checked 2026-12-07). tar is only used by the development Strapi's import, export and Cloud CLI and by the `npm` CLI bundled in the release tooling. This plugin never reads tar archives. These alerts are dismissed until Strapi moves to tar 8.

## [2.1.5](https://github.com/Schero94/strapi-auto-uuid/compare/v2.1.4...v2.1.5) (2026-12-01)


### Bug Fixes

* **deps:** raise runtime dependency floors and ship the 2026-12-01 security fixes ([#34](https://github.com/Schero94/strapi-auto-uuid/issues/34)) ([723ccb1](https://github.com/Schero94/strapi-auto-uuid/commit/723ccb1ab94cbe6a15cd272bca9c0acd7ff66add))


Release type: patch (`fix(deps)`).

### Changed

* No dependency range changes: the floors of all runtime dependencies (`uuid` ^14.0.3, `zod` ^4.6.7) already are the versions CI tests, `yup` stays pinned to 0.32.9 (Content-Type Builder validator contract), and `@strapi/utils` stays at ^5.24.0, the `@strapi/strapi` peer floor, because it has to resolve to the host's copy. `peerDependencies` unchanged.

### Security

* **Ships with this release.** No runtime dependency of Auto UUID had an advisory. This release publishes the notes below, so app owners know which updates to run in their own lockfile.
* **Reaches your Strapi app only through its own lockfile.** These packages come from Strapi itself, not from a range this plugin sets, so a new plugin version cannot move them:
  * `cross-spawn` ≥ 7.1.0 (critical, Windows only): `@strapi/utils` → `execa@5.1.1` → `cross-spawn ^7.0.3` already allows the fix. Run `npm update cross-spawn` in the app.
  * `ws` ≥ 8.23.0 in the Strapi transfer CLI: `@strapi/data-transfer` (a dependency of `@strapi/strapi`) pins `ws` 8.21.2 exactly, up to 5.64.0, so `npm update ws` does not reach it. The app can add the same scoped override as this repository, `"overrides": { "@strapi/data-transfer": { "ws": "^8.23.0" } }`, to its own `package.json` until Strapi raises the pin.
  * `glob` and `minimatch` pinned by `@strapi/core`, `@strapi/admin` and `@strapi/cloud-cli`: the same applies. The scoped `overrides` below can be copied into the app's `package.json`.
  npm reads `overrides` only in the root project, so the overrides in this repository fix its own development tree and never reach an app that installs the plugin.
* **Development and CI only** (no effect on an install): `terser` (build tooling), the `minimatch` copies in the build tooling of `@strapi/sdk-plugin`, and the `npm` CLI bundled in semantic-release.

Details per advisory:

* `cross-spawn` 7.0.6 → 7.1.2 by lockfile refresh ([GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), critical: command injection on Windows when spawning batch files; fixed in 7.1.0). Paths: `@strapi/utils` → `execa@5.1.1` → `cross-spawn`, plus eslint, semantic-release and `@strapi/sdk-plugin` (development only). The plugin does not pin `cross-spawn`: `execa`'s range `^7.0.3` already allows 7.1.x, so a Strapi app picks up the fix from its own lockfile with `npm update cross-spawn`.
* `glob` 13.0.6 → 14.0.7 ([GHSA-qxr8-q827-836c](https://github.com/advisories/GHSA-qxr8-q827-836c), moderate: `ignore` patterns lack the `braceExpandMax` limit; affected 13.0.5 to 14.0.5, fixed only in 14.0.6, with no fixed 13.x). Two scoped `overrides` in `package.json`, both for the development Strapi used by build and tests:
  * `"@strapi/core": { "glob": "^14.0.7" }`: `@strapi/core` 5.63.0 pins `glob` 13.0.6 exactly, and the newest release (5.64.0) still pins 13.0.7. `@strapi/core` only calls `glob(pattern, { cwd })` in its file loader, with the patterns `*/*.*(js|json)`, `**/content-types/**/schema.json` and `**/strapi-server.js`; glob 13.0.6 and 14.0.7 return the same files for them. Remove the override once `@strapi/core` depends on glob 14.0.6 or newer.
  * `"@strapi/admin": { "rimraf": "^6.1.4" }`: `@strapi/admin` pins `rimraf` 6.1.3, which depends on `glob` ^13. rimraf 6.1.4 depends on glob ^14. Remove the override once `@strapi/admin` depends on rimraf 6.1.4 or newer.
* `minimatch` 11.0.1 → 11.0.10 inside `@strapi/cloud-cli` ([GHSA-cf2h-pxjq-68xw](https://github.com/advisories/GHSA-cf2h-pxjq-68xw), high: quadratic compile time for long wildcard patterns; affected 11.0.0 to 11.0.6, fixed in 11.0.7). Scoped override `"@strapi/cloud-cli": { "minimatch": "^11.0.7" }` in `package.json`, for the development Strapi only: `@strapi/cloud-cli` 5.63.0 pins `minimatch` 11.0.1 exactly, and the newest release (5.64.0) still does, so a lockfile refresh cannot reach the fix. `@strapi/cloud-cli` only calls `minimatch(path, pattern, { matchBase: true, dot: true })` to skip ignored files when it packs a project for a Strapi Cloud deploy. 11.0.10 has the same exports and options; it only drops Node 18 from `engines`, which this repo does not support anyway. Remove the override once `@strapi/cloud-cli` depends on minimatch 11.0.7 or newer.
* `minimatch` 9.0.9, 10.2.3 and 10.2.6 → 11.0.10 ([GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4), moderate: `minimatch.escape()` output can match more or less than the literal input; affected 7.4.0 to 11.0.7, fixed only in 11.0.8, with no fixed 9.x or 10.x). Three scoped `overrides` in `package.json`, all for build tooling pulled in by `@strapi/sdk-plugin` (development only), because no parent release reaches the fix:
  * `"nodemon": { "minimatch": "^11.0.8" }`: nodemon 3.1.14, the newest release, depends on `minimatch` ^10.2.1.
  * `"@microsoft/api-extractor": { "minimatch": "^11.0.8" }`: api-extractor pins `minimatch` 10.2.3 exactly, and the newest release (7.60.2) still does. It comes in through `vite-plugin-dts` 4.5.4.
  * `"@vue/language-core": { "minimatch": "^11.0.8" }`: `vite-plugin-dts` 4.5.4 (the newest 4.x, which `@strapi/sdk-plugin` requires) pins `@vue/language-core` 2.2.0, which depends on `minimatch` ^9.0.3.
  All three only call the named `minimatch(path, pattern)` function, which 11.x keeps unchanged; 11.x drops the `AST` and `makeRe` exports, which none of them uses, and none of them calls `escape()`. The same copies were also below the older [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) fix (11.0.1), which this clears too. Remove each override once its parent depends on minimatch 11.0.8 or newer.
* `terser` 5.51.2 → 5.51.4 by lockfile refresh ([GHSA-6jpm-p5cq-9q44](https://github.com/advisories/GHSA-6jpm-p5cq-9q44), moderate: the `sourcesContent` of an input source map leaks into the output even with `includeSources: false`; fixed in 5.51.3). Build tooling only (vite and the webpack minimizer of the development Strapi); every dependent range (`^5.x`) already allows the fix.
* `ws` 8.21.2 → 8.23.1 ([GHSA-37g9-w4hg-h9qr](https://github.com/advisories/GHSA-37g9-w4hg-h9qr), high: memory exhaustion through unbounded automatic pong responses; fixed in 8.23.0). Development only: `@strapi/data-transfer` (the development Strapi's transfer CLI) pins `ws` 8.21.2 exactly, and the newest release (5.64.0) still does. Scoped override `"@strapi/data-transfer": { "ws": "^8.23.0" }` in `package.json`. `webpack-bundle-analyzer` (`^8.19.0`) shares the same copy. Remove the override once `@strapi/data-transfer` depends on ws 8.23.0 or newer.
* Not fixable here, `react-router` 6.30.6 ([GHSA-7m2v-44vx-v55w](https://github.com/advisories/GHSA-7m2v-44vx-v55w), moderate: open redirect through a tab character in `redirect()` paths; affected 6.4.0 to 7.18.2, fixed only in 7.18.3 and 8.3.1, with no fixed 6.x). Strapi 5's admin requires `react-router-dom` 6, so it stays on 6.30.6 (development dependency and peer only; the Strapi app supplies its own copy). The vulnerable code is not used: exploiting it needs `redirect()` (or `redirectDocument()`) in a route `loader` or `action` with an attacker-controlled destination. This plugin's admin code imports neither, and the Strapi admin creates its data router (`createBrowserRouter`) with `lazy` routes only, with no `loader` or `action` and no `redirect()` call.
* Known, not fixable here: the `npm` CLI bundled in `@semantic-release/npm` (release tooling, CI only) ships its own `glob` 13.0.6. Bundled packages cannot be overridden, and every npm release up to 12.2.3 bundles glob ^13.0.6. `npm audit` keeps reporting this moderate finding until npm bundles glob 14.0.6 or newer.
* Known, not fixable here: the `npm` CLI bundled in `@semantic-release/npm` (release tooling, CI only) also ships its own `minimatch` 10.2.5. Bundled packages cannot be overridden; it stays until npm bundles minimatch 11.0.8 or newer.

## [2.1.4](https://github.com/Schero94/strapi-auto-uuid/compare/v2.1.3...v2.1.4) (2026-11-25)


### Bug Fixes

* **admin:** clearer click paths, consistent wording and spacing ([#24](https://github.com/Schero94/strapi-auto-uuid/issues/24)) ([084c842](https://github.com/Schero94/strapi-auto-uuid/commit/084c84223efb170a5e6f19db1f23e3746248ebe2))


### Changed

* UUID management page: one "Run check" button in the header replaces the header "Refresh" button and the "Run check" card, which loaded the same scan under two names. After a check the page says the counts are from that check.
* The decorative green banner is gone. The page now starts with the native header (title, version badge, subtitle), so the repair actions are visible on a laptop screen without scrolling.
* Actions are sorted into "Repair" (Repair all, Replace duplicates, Generate missing UUIDs) and "Back up and restore" (Export, Import). Every action card uses the same neutral icon colour; colour no longer differs per card without meaning.
* German copy addresses the reader with "Sie" in instructions and error messages.

## [2.1.3](https://github.com/Schero94/strapi-auto-uuid/compare/v2.1.2...v2.1.3) (2026-11-18)


### Bug Fixes

* **admin:** opt the repair and import dialogs out of the Radix description warning ([#16](https://github.com/Schero94/strapi-auto-uuid/issues/16)) ([3b850fe](https://github.com/Schero94/strapi-auto-uuid/commit/3b850fe4a67153718a7dea5a14ee7a3e63667c27))


### Fixed

- The repair and import dialogs of the UUID management page no longer log the Radix "Missing `Description`" warning (`aria-describedby={undefined}`; the description stays as visible text in the dialog body).

### Tests

- `npm run test:admin` (Vitest project `admin`, jsdom): StrictMode tests for every admin entry point (no duplicate requests, no leaked timers, listeners, connections or observers after unmount, no console errors or warnings), also run against React 19 in an informational CI job. `npm test` now runs the Vitest project `unit` only.

## [2.1.2](https://github.com/Schero94/strapi-auto-uuid/compare/v2.1.1...v2.1.2) (2026-11-17)


### Bug Fixes

* **readme:** make images and layout work on the Strapi marketplace ([#10](https://github.com/Schero94/strapi-auto-uuid/issues/10)) ([bda7ce8](https://github.com/Schero94/strapi-auto-uuid/commit/bda7ce81da3aba89199590d5a3ac329713b9b1e0))


### Fixed

- The README now reads well on the Strapi marketplace and on npm. Images load
  from the project site (GitHub Pages) instead of a branch URL, the screenshot
  gallery shows four full-width images instead of eight small thumbnails (the
  full gallery stays on the project site), and wide tables became lists, so a phone no longer scrolls the page sideways.
- The README states the package-manager check for Strapi 5.62 (it said 5.61).

## [2.1.1](https://github.com/Schero94/strapi-auto-uuid/compare/v2.1.0...v2.1.1) (2026-11-07)


### Bug Fixes

* **package:** install without peer warnings, complete docs and site ([#4](https://github.com/Schero94/strapi-auto-uuid/issues/4)) ([9c55e2e](https://github.com/Schero94/strapi-auto-uuid/commit/9c55e2e00598585f6ca0844b41dc29dbed866e0c))

## 2.1.1 details (written before the release)

Next release: **2.1.1** (patch). Packaging and documentation only. No change
to routes, responses, config keys, field options or stored data.

### Fixed

- Installing the plugin into a Strapi 5 app no longer prints peer dependency
  warnings. Yarn 1 reported four unmet peers (`@strapi/design-system`,
  `@strapi/icons`, `@strapi/utils`, `react-intl`) because a Strapi app gets
  them only through `@strapi/strapi`. `@strapi/utils` is now a regular
  dependency (`^5.24.0`, so npm, Yarn and pnpm reuse the copy Strapi
  installs), and the three admin packages are optional peers
  (`peerDependenciesMeta`). Checked with a fresh Strapi 5.61 app on Yarn
  1.22.22, npm 11.21.2 and pnpm 12.18.0: zero warnings from this plugin.
- `npm publish` no longer warns that `repository.url` was normalized. The URL
  is now written as `git+https://github.com/Schero94/strapi-auto-uuid.git`.

### Changed

- `homepage` points to the project site
  (https://schero94.github.io/strapi-auto-uuid/). The package description and
  keywords say plainly what the plugin does.
- README and project site: request and response examples with synthetic
  data, a reference for every option, permission and environment variable, a
  privacy note (the plugin makes no outbound network calls and has no
  telemetry or license check), package manager notes, contributing guide and
  upgrade notes for 2.0 and 2.1. Images in the README use absolute URLs so
  they also show on npmjs.com.
- The UUID management screenshots (desktop, mobile, dark mode and the repair
  dialog) were retaken on a synthetic Strapi 5.61 host. The old ones showed a
  stale `v1.1.0` version badge.

### Upgrade notes

Nothing to do. If your app lists `@strapi/utils` only because this plugin
asked for it as a peer, you can remove it from your `package.json`.

# [2.1.0](https://github.com/Schero94/strapi-auto-uuid/compare/v2.0.0...v2.1.0) (2026-11-07)


### Bug Fixes

* keep repair and import values when an editor fills the same field ([c42e448](https://github.com/Schero94/strapi-auto-uuid/commit/c42e448571f13441088031e88e695e8599c39ebd))


### Features

* coordinate UUID writes, repairs and rate limits across instances ([3fe4100](https://github.com/Schero94/strapi-auto-uuid/commit/3fe4100a13093069a4a9494ed16e384a88b098e3))

## 2.1.0 upgrade notes and details

Release **2.1.0** (minor). Auto UUID now works with several Strapi
processes on one database, for example 2 Railway replicas with 4 pm2 cluster
workers each. No change to routes, responses or existing config; the database
is the only shared state (no Redis needed). See the README section "Running
several instances".

### Added

- Cross-process locks for UUID writes. On PostgreSQL the plugin uses
  transaction-scoped advisory locks; on MySQL 8 and MariaDB it uses row locks
  on a new table `field_uuid_locks` (created at startup). SQLite is unchanged
  (one writer).
- Shared admin rate limits in a new table `field_uuid_rate_limits` (one
  atomic upsert per request). New option `rateLimitStore`
  (`'auto' | 'database' | 'memory'`, default `'auto'`: database on PostgreSQL
  and MySQL, memory on SQLite). If the table cannot be created the plugin
  warns and keeps per-process counters.
- `npm run test:concurrency` races 8 Node processes on one SQLite file or
  PostgreSQL database.

### Fixed

- Two processes saving the same client-supplied UUID at the same time could
  both store it. Now one save wins and the other gets 400 `DUPLICATE_UUID`.
- Two processes filling the same empty write-once field could both write. Now
  the second save gets 400 `IMMUTABLE_UUID`.
- Repairs and imports started on two processes ran in parallel. Now the second
  one answers 409 `REPAIR_IN_PROGRESS`, and with `autoMigrate` only one
  booting process repairs while the others log `Boot repair skipped`.
- An editor save that filled an empty write-once field while a repair or import
  ran on another process could overwrite the repaired or imported value and
  still answer 200. The save now waits for the repair and gets
  `IMMUTABLE_UUID`.
- Admin rate limits were counted per process, so 8 processes allowed 8 times
  the limit. They now hold across all processes.

### Upgrade notes

1. The database user needs permission to create tables at startup (as for
   Strapi's own schema sync).
2. With several processes, size the connection pool for all of them
   (`processes x pool.max` below the database's `max_connections`).

# [2.0.0](https://github.com/Schero94/strapi-auto-uuid/compare/v1.1.0...v2.0.0) (2026-11-07)


### Bug Fixes

* align CI installs with lockfile settings ([e8e1bc8](https://github.com/Schero94/strapi-auto-uuid/commit/e8e1bc8212de5b13a2c99f3559ad34357496707c))
* close re-attack findings on clone, locales, case and import size ([45b03e4](https://github.com/Schero94/strapi-auto-uuid/commit/45b03e4fac4c051a8a6fe6489e770bc5856b1ee5))
* explain rate-limited requests on the UUID page ([4ab784d](https://github.com/Schero94/strapi-auto-uuid/commit/4ab784dfcb91fb7b9cfb942c4f8f224941c39758))
* keep focus on settings actions after they finish ([d18978e](https://github.com/Schero94/strapi-auto-uuid/commit/d18978eefc94165bd4372d1742a65b747f414e24))
* keep Strapi runtime packages external and align dependencies with 5.61 ([02b8066](https://github.com/Schero94/strapi-auto-uuid/commit/02b8066252ccfbb3a6abffbe3440d5fc6eb9d428))
* resolve UUID update targets inside the transaction and tighten create rules ([a6d9b8a](https://github.com/Schero94/strapi-auto-uuid/commit/a6d9b8a6701c9d6d3ee9d0c9d9d6ac50ebeb6952))
* return focus after repairs and label alert close buttons ([3012d8a](https://github.com/Schero94/strapi-auto-uuid/commit/3012d8a07e5ad5e8a92199c14e7daaee61f7a8ff))
* scan every row in repairs, serialise them and bound imports ([e5db25c](https://github.com/Schero94/strapi-auto-uuid/commit/e5db25cda6df94b999eadeb39943a370b4653d5f))
* share one value across the locales of a cloned document ([989847b](https://github.com/Schero94/strapi-auto-uuid/commit/989847b1fa3fba4977e07941089177e7e7c47186))
* show UUID errors on the field, fill component fields and return focus ([42abc2c](https://github.com/Schero94/strapi-auto-uuid/commit/42abc2ce7e605bffc0c3c51e74a77e2ac5b6ffb2))
* validate UUID field options and guard repair writes ([081de83](https://github.com/Schero94/strapi-auto-uuid/commit/081de8332a7307db7d4c54edab5fb7ab865f8a20))


### Features

* modernize Auto UUID admin and release tooling ([64ac368](https://github.com/Schero94/strapi-auto-uuid/commit/64ac3688482ac9744d18f22f1f47b68e9affa445))
* rework the UUID management page and field input within the existing design ([b6551dd](https://github.com/Schero94/strapi-auto-uuid/commit/b6551ddca3317b35ff3359f26a8b0184cc39b584))


### BREAKING CHANGES

* values that differ from another document's only in letter
case are rejected as DUPLICATE_UUID and new values are stored in lowercase;
POST /field-uuid/migration/import accepts at most 10,000 entries. Together
with the earlier changes on this branch (server-generated values replace
client values on non-editable fields, duplicate creates return 400,
POST /field-uuid/check-duplicate removed) this is a major release.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

## 2.0.0 upgrade notes and details

Release **2.0.0** (major). The write rules are stricter (client UUIDs
on non-editable fields are replaced, duplicates are rejected, case variants
count as duplicates), one unused admin route was removed and imports are
capped. Read the upgrade notes before updating. Auto UUID now saves reliably
on SQLite, checks and repairs every locale and every draft/published row, and
the admin page was reworked within the existing design.

### Upgrade notes

1. Run Node.js 22.12 or newer (uuid 14 is ESM-only and is loaded with
   `require(esm)`). Strapi 5.24 or newer is required; 5.61 is tested.
2. Fields with **Allow manual editing** off are now generated on the server
   only: a value sent on create (REST, GraphQL, Document Service) is replaced
   with a generated one. API clients that supply their own UUIDs need
   **Allow manual editing** on for that field.
3. A create that sends a UUID already used by another document is rejected
   with a 400 `ValidationError` instead of being stored as a duplicate.
4. The admin route `POST /field-uuid/check-duplicate` was removed (the admin
   UI never used it). `POST /field-uuid/migration/import` no longer accepts
   `overwrite: true`; imports only fill empty fields. An import holds at most
   10,000 entries (was 50,000, which never fit Strapi's 1 MB JSON body
   limit). Exports from the admin are split into files that fit.
5. The plugin config is validated strictly: unknown keys fail at boot and
   `maxRetryAttempts` must be an integer from 1 to 10. `allowManualEdit` is
   still accepted but has no effect (it never had one).
6. "Unique values" in the Content-Type Builder does not create a database
   constraint in Strapi 5. The plugin enforces uniqueness on every save; the
   option text now says so.
7. UUIDs are case-insensitive (RFC 9562). A value that differs from another
   document's only in letter case is rejected as `DUPLICATE_UUID`, and new or
   changed values are stored with the UUID part in lowercase. Existing
   values are not rewritten; the check reports case-variant duplicates and
   **Replace duplicates** repairs them.
8. The Content Manager create form no longer shows a UUID before the first
   save; the server generates it.

### Fixed

- An entry whose manual-entry UUID field is filled can be cloned from the
  admin again. The clone page treated the copied value as saved, showed it
  read-only and every save failed with `DUPLICATE_UUID`. The copy is now
  cleared on the clone page (generated on save, or entered by the editor);
  UUID fields inside components get a new value in the browser.
- "Generate" asks before replacing a saved UUID after the entry was saved
  without reloading. The input now reads the saved value from the form's
  initial values instead of keeping the value from when it was mounted.
- Generate missing and Repair all no longer copy one locale's value into the
  other locales of a localized UUID field. Each locale (with its draft and
  published row) is repaired on its own, as the lifecycle hooks do.
- The uppercase spelling of an existing UUID is rejected as a duplicate on
  every database; before, SQLite and PostgreSQL stored it as a new value.
- The "Entries" card counts each document once per content type. A content
  type with two UUID fields was counted twice.
- "Run check" runs one scan instead of two (`/diagnose` then `/stats`), and
  no longer hits the stricter diagnose rate limit.
- Imports look up targets and conflicts in batches of 500 instead of two to
  three queries per entry (5,000 values on SQLite: preview 64 ms, write
  315 ms, before 1.6 s and 1.8 s).
- Exports use compact JSON and are split into files that fit the import
  limits, so any export can be imported again.
- Every locale of a cloned document gets the same value for a non-localized
  UUID field. Document Service `clone({ locale: '*' })` creates the locale
  rows concurrently and gave each locale its own value.
- A duplicate value inside one `createMany` batch is rejected instead of being
  replaced silently when the rows carry new documentIds.
- Plugin validation errors now carry `details.errors[].path`, so the Content
  Manager shows the message under the UUID field. Before, saving an invalid
  value crashed the form error handler (`join is not a function`).
- UUID fields inside components and dynamic zones are filled in the admin
  panel again when the component is shown with an empty value. The server
  does not manage these fields; the startup warning and README say so.
- Focus returns to the generate button after the "Replace this UUID?"
  confirmation is closed.
- A rate-limited request (429) now says "Too many requests in a short time.
  Wait a minute, then try again." instead of "Something went wrong. Refresh
  the page". The 429 body carries `details.code: 'RATE_LIMITED'`.
- Refresh, Run check, Export UUIDs and Try again keep keyboard focus on
  their button. The buttons are disabled while they run, which dropped focus
  to the page body.
- Saving an entry with a UUID field on SQLite no longer stalls until the
  connection timeout and fails: the update target is read inside the
  Document Service transaction.
- Immutability is checked against the row being saved, not an arbitrary
  locale or draft/published row of the same document.
- Changing a field's version or prefix no longer blocks saves of existing
  entries, no longer gives published rows a different UUID than the draft,
  and `autoMigrate` no longer rewrites those values.
- Validation errors from the plugin return 400 with a message instead of
  500: `@strapi/utils` is no longer bundled into the server build.
- The Design System and icons are no longer bundled into the admin build
  (largest admin chunk 1.8 MB -> 53 kB).
- Check, repairs, export and import cover all locales and both draft and
  published rows; duplicates are counted per document and the oldest
  document keeps a shared UUID; draft and published rows stay in sync.
- `createMany` and `updateMany` are validated; clones get a new UUID.
- The admin page no longer replaces itself with a loader during actions,
  no longer shows the empty state when loading failed, and refreshes its
  counts after every change.
- The Content Manager input no longer marks the form as modified when an
  entry is opened, and manual-entry fields can be filled when manual editing
  is off (once, then locked).

### Documentation

- README: compatibility table, configuration reference with types, a
  performance section with an optional index migration (tested on SQLite),
  the 1.x upgrade guide and an FAQ.
- README and the project site show screenshots of the UUID management page,
  the repair preview, the field in the Content Manager (editable and locked,
  light and dark), the Content-Type Builder options and the mobile layout,
  all from synthetic data.
- The project site no longer scrolls sideways on phones (long inline code
  and the section navigation overflowed by up to 120 px at 320 px).

### Added

- Repair preview inside the dialog and a confirmation before any write.
- Repair option for values in an older version or prefix (off by default).
- Import from a file, with imported/unchanged/skipped counts.
- French, Spanish and Portuguese translations.
- Real SQLite test host for lifecycles and repairs; CI on Node 22 and 24;
  Dependabot with verified auto-merge.

### Security

- Repairs and imports run one at a time (409 while another one runs) and
  re-read the data inside their transaction.
- Strict, bounded request schemas for repair and import endpoints; import
  errors are returned as counts plus at most 20 samples.
- The settings link and each action are shown only to roles with the
  matching permission; the server checks the same permissions.
- Rate-limit logs no longer contain user ids or IP addresses.
- Release workflow: SHA-pinned actions, least-privilege permissions,
  installs without lifecycle scripts, npm token fallback with provenance.

### Dependencies

- Peer dependencies: `@strapi/utils`, `@strapi/design-system` and
  `@strapi/icons` added; React ranges aligned with Strapi 5.61.
- `yup` stays pinned to 0.32.9 on purpose: the Content-Type Builder merges
  the custom-field validator into its own yup 0.32.9 schema, so the plugin
  must return schemas from that exact version. Server validation uses zod 4.

# [1.1.0](https://github.com/Schero94/strapi-auto-uuid/compare/v1.0.3...v1.1.0) (2026-04-21)


### Features

* **security:** zod validation, rbac, rate-limiting, audit logs ([05cfed0](https://github.com/Schero94/strapi-auto-uuid/commit/05cfed0651ceb70e0b09a60fd403c2d26c24ee2d))

## [1.0.3](https://github.com/Schero94/strapi-auto-uuid/compare/v1.0.2...v1.0.3) (2026-04-15)


### Bug Fixes

* comprehensive audit - security, bugs, and dependency updates (v1.1.0) ([0e9321b](https://github.com/Schero94/strapi-auto-uuid/commit/0e9321bf2a6df39ec28c1171616018680d0fc930))
* pin styled-components to ^6.3.8 to avoid @types/react@19 peer conflict ([f31165d](https://github.com/Schero94/strapi-auto-uuid/commit/f31165dd666878443b2b0a0c6ee165d8bc461e26))

## [1.0.2](https://github.com/Schero94/strapi-auto-uuid/compare/v1.0.1...v1.0.2) (2025-12-14)


### Bug Fixes

* add publishConfig access public for npm provenance ([76d1449](https://github.com/Schero94/strapi-auto-uuid/commit/76d144925864751d207865f45fa354ff15d84b40))

## [1.0.1](https://github.com/Schero94/strapi-auto-uuid/compare/v1.0.0...v1.0.1) (2025-12-14)


### Bug Fixes

* rename package to strapi-auto-uuid-v5 ([6b030db](https://github.com/Schero94/strapi-auto-uuid/commit/6b030dbdf2cb848a317ad01dc37201a065910ba7))

# 1.0.0 (2025-12-14)


### Features

* initial release for Strapi v5 ([f706f7e](https://github.com/Schero94/strapi-auto-uuid/commit/f706f7ea96a925a22b08debcce1321540dbf35db))
