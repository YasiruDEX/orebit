<!--
  Copyright (c) 2026 Aura Digital Labs
  SPDX-License-Identifier: MIT
-->

# Android host

The Android app is a thin, offline-first WebView host around the bundled game. It keeps game rules in the web runtime and gives the native layer a versioned boundary for haptics, analytics, rewarded ads, and future platform services.

## Build locally

1. Install Android Studio with an Android SDK for API 35 and a Java 17 runtime.
2. Run `npm run release:prepare` from the repository root.
3. Open this `android/` directory in Android Studio or run `(cd android && ./gradlew assembleDebug --no-daemon)`.

The repository commits the Gradle 9.9.4 wrapper and distribution checksum. Use the wrapper
for every local and CI build so the Gradle version is consistent.

The launcher uses the final Orebit icon at `app/src/main/res/drawable-nodpi/orebit_icon.png`. The full icon export set and store screenshots live under `../branding/exports/`.

## Release configuration

Release signing is supplied through Gradle properties or CI secrets. Never commit a keystore or passwords.

- `ADMOB_APP_ID`
- `RELEASE_STORE_FILE`
- `RELEASE_STORE_PASSWORD`
- `RELEASE_KEY_ALIAS`
- `RELEASE_KEY_PASSWORD`

Debug builds use Google's test AdMob application ID. Release builds fail unless a
production `ADMOB_APP_ID` and all signing properties are supplied. The release workflow
passes these as `ORG_GRADLE_PROJECT_*` variables and restores the keystore at
`android/release.keystore` for the duration of the build.
