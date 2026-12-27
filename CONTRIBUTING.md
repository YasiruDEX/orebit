<!--
  Copyright (c) 2026 Aura Digital Labs
  SPDX-License-Identifier: MIT
-->

# Contributing to Orebit

## Start here

1. Install Node.js 20, Java 17, and Android SDK API 35.
2. Run `npm run doctor` and resolve any missing project files.
3. Run `npm ci`.
4. Run `npm test`.
5. Run `npm run release:prepare` before Android work.
6. Build Android with `(cd android && ./gradlew assembleDebug --no-daemon)`.

Open `dist/orebit.html` in a browser for the fastest playtest. Android changes need a
physical-device or emulator check when they affect lifecycle, storage, input, haptics,
audio, or the platform bridge.

## Make a change

- Start from an up-to-date task branch such as `feat/weapon-upgrades` or `fix/save-migration`.
- Keep game rules in `www/core.js` free of DOM and Android dependencies.
- Keep native-only capabilities behind `OrebitPlatform` and `OrebitHost`.
- Add or update a rule check and document manual QA for player-facing changes.
- Run `npm test` and `npm run release:prepare` before opening a pull request.
- Include both generated outputs when the web source changes.

## Pull requests

Pull requests need a clear problem statement, a concise implementation summary, test
results, manual QA notes, and screenshots or recordings when the UI changes. At least one
At least one approving review is required. CODEOWNERS provide review routing, but a CODEOWNER approval is not required while the repository has one owner. Do not merge with failing or skipped required checks.

## Content and third-party materials

Record the source, license, creator, and usage terms for art, audio, fonts, code, and
generated assets before adding them. Do not copy assets or text from reference products.
Ask the repository owner when ownership, trademark, privacy, or licensing is unclear.
