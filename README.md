<!--
  Copyright (c) 2026 Aura Digital Labs
  SPDX-License-Identifier: MIT
-->

# Orebit

**Idle planet driller for offline play.**

Break the crust. Reach the core. Warp again.

[CI workflow](.github/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-MIT-72E7F2.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node.js-20%2B-339933.svg)](https://nodejs.org/)

![Orebit feature art](branding/assets/orebit-feature-art.png)

Orebit is a minimalist idle game where an autonomous drillship works through block-built planets. Install new drill tools, strengthen the rig, discover valuable ore, and guide each run toward an endless sequence of planetary cores. The game is designed for short check-ins and longer sessions, with a web runtime that stays playable without a network connection and a native Android host for distribution.

## Gameplay at a glance

- Watch the drillship choose a route through each planet and break blocks automatically.
- Spend credits on rig slots, engine levels, and six distinct drill tools.
- Find ore blocks, defeat armoured boss worlds, and reach the core for a world bonus.
- Warp from the beginning with permanent dark-matter bonuses when a run has reached its limit.
- Collect offline credits for up to eight hours and keep progressing without a connection.

## Screenshots

<p align="center">
  <img src="branding/exports/screenshots/landscape/orebit-gameplay-01.png" alt="Orebit autonomous drilling gameplay" width="31%">
  <img src="branding/exports/screenshots/landscape/orebit-drill-tools-02.png" alt="Orebit drill tool loadout" width="31%">
  <img src="branding/exports/screenshots/landscape/orebit-warp-03.png" alt="Orebit warp progression screen" width="31%">
</p>

## Highlights

| System | What it provides |
| --- | --- |
| Autonomous drilling | The ship finds dense paths through each world while the player shapes the rig. |
| Upgradeable loadouts | Eight slots, engine upgrades, and six weapons create room for different builds. |
| Satisfying progression | Ore payouts, boss worlds, core breaks, offline credits, and Warp bonuses keep each run moving. |
| Offline-first runtime | The game uses bundled assets and local saves, with no remote JavaScript, fonts, images, or game data required to play. |
| Android host | A secure WebView shell adds lifecycle handling, haptics, and versioned boundaries for future platform services. |

## Run locally

### Requirements

- Node.js 20 or newer
- npm 10.8.2 or newer through the repository's `packageManager` setting
- Java 17 and Android SDK API 35 for Android builds

### Web runtime

Install the locked toolchain and run the checks.

```bash
npm ci
npm test
```

Build the distributable single-file game, then open `dist/orebit.html` directly in a browser or serve the repository with any static web server.

```bash
npm run build
```

The source runtime lives in `www/`. After changing `www/index.html`, `www/view.js`, `www/core.js`, or `www/platform.js`, rebuild the generated artifact before reviewing the result.

### Android host

Prepare the generated web asset and build the debug application.

```bash
npm run release:prepare
(cd android && ./gradlew assembleDebug --no-daemon)
```

Android Studio can import the `android/` project after the preparation step. The committed Gradle wrapper keeps local and CI builds on Gradle 9.9.4. Release signing values and production service identifiers are supplied through Gradle properties or CI secrets and are never committed.

## Command reference

| Command | Purpose |
| --- | --- |
| `npm run doctor` | Check local Node, npm, and repository prerequisites. |
| `npm test` | Run deterministic rule checks and generated-artifact validation. |
| `npm run build` | Pack the web runtime into `dist/orebit.html`. |
| `npm run balance` | Simulate progression and print economy pacing. |
| `npm run release:prepare` | Build, sync Android assets, and validate the production package. |
| `(cd android && ./gradlew assembleDebug --no-daemon)` | Compile the Android debug host. |

## Project structure

```text
www/
  core.js       Game rules and economy
  view.js       Canvas renderer, controls, sound, and saves
  platform.js   Browser and Android integration boundary
  index.html    Interface and visual system
dist/
  orebit.html   Generated single-file web build
android/        Native Android WebView host
tools/          Build, validation, sync, and balance scripts
docs/           Architecture, release, ads, and team workflow notes
branding/       Product identity, store copy, and visual assets
```

`www/core.js` is deliberately independent of the DOM and Android APIs so the rules remain deterministic and easy to test. Generated outputs are committed release artifacts. Run `npm run release:prepare` and include both `dist/orebit.html` and `android/app/src/main/assets/game/index.html` in any change that updates the web runtime.

## Documentation

- [Architecture](docs/ARCHITECTURE.md) explains the runtime boundaries and feature workflow.
- [Team workflow](docs/TEAM-WORKFLOW.md) covers ownership, review, and definition of done.
- [Release guide](docs/RELEASE.md) describes Android packaging and Google Play preparation.
- [Ads and consent](docs/ADS.md) documents the optional monetization integration boundary.
- [Contributing guide](CONTRIBUTING.md) covers local checks and pull request expectations.
- [Brand system](branding/README.md) contains the public identity and store materials.

## Contributing

Keep gameplay rules deterministic, keep native-only behavior behind `www/platform.js`, and run the relevant checks before opening a pull request. Changes to the web runtime should include synchronized generated outputs. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and the project documentation before starting a feature.

## License

Orebit is released under the [MIT License](LICENSE). Copyright © 2026 Aura Digital Labs.
