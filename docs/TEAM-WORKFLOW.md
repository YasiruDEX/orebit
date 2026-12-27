<!--
  Copyright (c) 2026 Aura Digital Labs
  SPDX-License-Identifier: MIT
-->

# Team workflow

## Branches and changes

- Keep `main` releasable.
- Use short task branches such as `feat/weapon-upgrades`, `fix/save-migration`, or `test/android-resume`.
- Keep commits focused and use one short sentence for each commit message.
- Open a pull request for every change. The repository administrator must disable direct
  pushes to `main` through GitHub branch protection.
- Require at least one approving review and passing Web checks plus Android debug build checks.
- Include test output, manual QA notes, and screenshots or recordings for user-visible changes.
- Keep generated outputs synchronized. Run `npm run release:prepare` before opening the PR.

## Ownership by area

- Game rules and economy: `www/core.js`
- Game presentation and controls: `www/view.js`, `www/index.html`
- Native Android lifecycle and integrations: `android/app/src/main`
- Build and packaging: `tools/`, `android/`, `.github/workflows/`
- Release and compliance: `docs/RELEASE.md`, `docs/ADS.md`

## Definition of done

- The feature has a rule check or validation coverage.
- Browser play still works without a network connection.
- `npm run test` passes.
- `npm run release:prepare` leaves the Android asset synchronized.
- Android-only behavior fails safely in the browser.
- User-facing copy, privacy implications, and release configuration are documented.

## Source and generated files

`www/` and the Android host are the source of truth. `dist/orebit.html` and
`android/app/src/main/assets/game/index.html` are checked-in generated outputs because they
support direct browser play and Android packaging. A change is incomplete when either file
differs from the output of `npm run release:prepare`.

## Review ownership

- Core rules and economy need review from the gameplay owner.
- Web presentation and controls need review from the UI owner.
- Android, build, and release changes need review from the platform owner.
- Store, privacy, and monetization changes need review from the release owner.

Until the team is assigned, the repository owner is the temporary CODEOWNERS contact for each area. CODEOWNERS routing is advisory while the repository has one owner.

## GitHub repository settings

The repository administrator must require pull requests, one approving review, the Web
checks workflow, and the Android debug build workflow before merging to `main`. Disable
force pushes and branch deletion. Keep the release workflow available only to trusted
maintainers with access to signing secrets.
