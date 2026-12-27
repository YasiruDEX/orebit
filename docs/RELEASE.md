<!--
  Copyright (c) 2026 Aura Digital Labs
  SPDX-License-Identifier: MIT
-->

# Android release process

## Local release candidate

```bash
npm ci
npm run release:prepare
(cd android && ./gradlew bundleRelease --no-daemon)
```

Use Java 17 and Android SDK API 35. The committed wrapper supplies Gradle 9.9.4. Configure
release signing through private Gradle properties or the CI secrets below. Never commit a
keystore.

## CI release

The `Android release` workflow runs on a `v*` tag or manual dispatch. Configure these repository secrets before using it:

- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`
- `ADMOB_APP_ID`

The workflow publishes an `.aab` artifact. Google Play publication stays a deliberate release step until the Play Console account, package name, signing ownership, content rating, privacy policy, and service account are configured.

The release job fails when any signing secret or production AdMob ID is missing. It verifies
the AAB signature with `jarsigner` and publishes a SHA-256 checksum next to the bundle.

## Store readiness checklist

- Confirm the final application ID in `android/app/build.gradle.kts`.
- Replace the test AdMob app ID with the production ID.
- Add the Google Mobile Ads and UMP dependencies after consent requirements are approved.
- Use the final Orebit icon exports in `branding/exports/icons/` and the gameplay screenshots in `branding/exports/screenshots/store/`.
- Complete privacy policy, data safety, content rating, and closed-test requirements.
- Verify offline play, resume/pause, back navigation, save migration, and rewarded-ad failure paths on physical Android devices.
