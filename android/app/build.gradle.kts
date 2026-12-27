/*
 * Copyright (c) 2026 Aura Digital Labs
 * SPDX-License-Identifier: MIT
 */

plugins {
    id("com.android.application")
}

val testAdmobAppId = "ca-app-pub-3940256099942544~3347511713"
val configuredAdmobAppId = providers.gradleProperty("ADMOB_APP_ID").orNull
val releaseRequested = gradle.startParameter.taskNames.any { it.contains("release", ignoreCase = true) }
if (releaseRequested) {
    check(!configuredAdmobAppId.isNullOrBlank() && configuredAdmobAppId != testAdmobAppId) {
        "ADMOB_APP_ID must be supplied for a release build and must not use Google's test ID."
    }
}
val admobAppId = configuredAdmobAppId ?: testAdmobAppId
val releaseStorePath = providers.gradleProperty("RELEASE_STORE_FILE").orNull
val releaseStorePassword = providers.gradleProperty("RELEASE_STORE_PASSWORD").orNull
val releaseKeyAlias = providers.gradleProperty("RELEASE_KEY_ALIAS").orNull
val releaseKeyPassword = providers.gradleProperty("RELEASE_KEY_PASSWORD").orNull

android {
    namespace = "com.orebit.app"
    compileSdk = 35

    buildFeatures {
        buildConfig = true
    }

    defaultConfig {
        applicationId = "com.orebit.app"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "0.1.0"
        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        manifestPlaceholders["ADMOB_APP_ID"] = admobAppId
    }

    buildTypes {
        debug {
            applicationIdSuffix = ".debug"
            versionNameSuffix = "-debug"
        }
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro",
            )

            if (releaseRequested) {
                check(!releaseStorePath.isNullOrBlank()) {
                    "RELEASE_STORE_FILE must be supplied for a release build."
                }
                check(!releaseStorePassword.isNullOrBlank()) { "RELEASE_STORE_PASSWORD must be supplied for a release build." }
                check(!releaseKeyAlias.isNullOrBlank()) { "RELEASE_KEY_ALIAS must be supplied for a release build." }
                check(!releaseKeyPassword.isNullOrBlank()) { "RELEASE_KEY_PASSWORD must be supplied for a release build." }
                val storePath = releaseStorePath ?: error("RELEASE_STORE_FILE must be supplied for a release build.")
                val storeFile = rootProject.file(storePath)
                check(storeFile.isFile) { "Release keystore does not exist at ${storeFile.absolutePath}." }
                signingConfig = signingConfigs.create("release").apply {
                    this.storeFile = storeFile
                    storePassword = releaseStorePassword
                    keyAlias = releaseKeyAlias
                    keyPassword = releaseKeyPassword
                }
            }
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    buildFeatures {
        buildConfig = true
    }

    packaging {
        resources.excludes += "/META-INF/{AL2.0,LGPL2.1}"
    }
}

dependencies {
    implementation("androidx.webkit:webkit:1.12.1")
}
