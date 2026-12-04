<div align="center">
  <img src="playstore_ready_assets/feature_graphic_1024x500.png" alt="Floppy Bird: Skybound Flight Banner" width="100%" />

  <h1>
    <img src="playstore_ready_assets/app_icon_512x512.png" alt="App Icon" width="44" align="absmiddle" />
    Floppy Bird: Skybound Flight
  </h1>

  <p>
    <strong>100% offline-ready arcade flyer for Android — zero ads, zero tracking, instant play.</strong>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Package-com.aldtor.floppybird-0284c7?style=flat-square" alt="Package ID" />
    <img src="https://img.shields.io/badge/Android-API%2024%E2%80%9336-34d399?style=flat-square&logo=android&logoColor=white" alt="Android API" />
    <img src="https://img.shields.io/badge/Offline-100%25%20Local-fbbf24?style=flat-square" alt="100% Offline" />
    <img src="https://img.shields.io/badge/License-MIT-94a3b8?style=flat-square" alt="License" />
  </p>

  <p>
    <a href="https://aldtor.github.io/Floopy-Bird/">Showcase Site</a> •
    <a href="https://aldtor.github.io/Floopy-Bird/privacy.html">Privacy Policy</a> •
    <a href="https://play.google.com/apps/testing/com.aldtor.floppybird">Closed Testing (Google Play)</a>
  </p>
</div>

---

## Features

- **Classic Arcade Physics:** Smooth 60 FPS canvas gameplay with flutter physics, squash-and-stretch animation, and responsive touch/keyboard controls.
- **3 Difficulty Modes:** `Relaxed`, `Classic`, and `Hardcore` tunings for casual flights or precision runs.
- **Bird Skins & Worlds:** Unlockable bird skins (`yellow`, `red`, `blue`, `green`, `pink`), Day & Night themes, and classic medals (Bronze, Silver, Gold, Platinum).
- **Procedural Retro Audio:** Built-in Web Audio sound synthesis (flap, point, hit) with zero external audio downloads.
- **100% Offline & Privacy-First:** No ads, no analytics SDKs, no network permissions, and all scores/settings stored locally in `localStorage`.
- **In-App Guides & Pages:** Dedicated screens for How to Play, Achievements, About, and Privacy Policy.

---

## Screenshots

| Gameplay | Themes | Bird Closet | Game Over | Tutorial |
| :---: | :---: | :---: | :---: | :---: |
| <img src="playstore_ready_assets/phone_screenshot_1_gameplay.png" width="160" alt="Gameplay" /> | <img src="playstore_ready_assets/phone_screenshot_2_themes.png" width="160" alt="Themes" /> | <img src="playstore_ready_assets/phone_screenshot_3_closet.png" width="160" alt="Closet" /> | <img src="playstore_ready_assets/phone_screenshot_4_gameover.png" width="160" alt="Game Over" /> | <img src="playstore_ready_assets/phone_screenshot_5_tutorial.png" width="160" alt="Tutorial" /> |

---

## Repository Structure

```text
.
├── .github/workflows/          # Android CI debug build check
├── docs/                       # GitHub Pages landing site & live Privacy Policy
├── playstore_ready_assets/     # 512x512 icon, 1024x500 feature graphic, 5 phone screenshots
└── floppy-bird-code/
    ├── src/                    # Next.js / React source code (game canvas & subpages)
    ├── out/                    # Pre-exported static web bundle
    ├── public/                 # Web manifest, icons, service worker, game assets
    ├── prisma/                 # Database schema
    ├── scripts/                # Asset processing and UI helper scripts
    └── android/                # Zero-dependency Android WebView host (com.aldtor.floppybird)
```

### Android Shell Architecture

The Android app in [`floppy-bird-code/android`](floppy-bird-code/android) is a lightweight, zero-dependency `android.app.Activity` + `WebView` wrapper (`minSdk 24`, `targetSdk 36`):

- Serves the static bundle under `android/app/src/main/assets/public/` via a custom `WebViewClient.shouldInterceptRequest` handler on `https://appassets.androidplatform.net/` (resolving Next.js extensionless routes like `/about`, `/privacy`, `/achievements`, and `/how-to-play`).
- Requests **zero dangerous or internet permissions** in [`AndroidManifest.xml`](floppy-bird-code/android/app/src/main/AndroidManifest.xml).
- Handles Android 15/16 edge-to-edge system bar & display cutout insets and back-button navigation cleanly in [`MainActivity.java`](floppy-bird-code/android/app/src/main/java/com/aldtor/floppybird/MainActivity.java).

---

## Building the Android App Bundle (`.aab`)

### Prerequisites
- **JDK 17+** (e.g., Android Studio JBR)
- **Android SDK** (`compileSdk 36`, `build-tools 36.x`)
- **Gradle 8.11.1**

### 1. Configure Local SDK & Signing

Create `floppy-bird-code/android/local.properties`:
```properties
sdk.dir=C:\\Users\\<user>\\AppData\\Local\\Android\\Sdk
```

For release builds, copy [`keystore.properties.example`](floppy-bird-code/android/keystore.properties.example) to `floppy-bird-code/android/keystore.properties` and point `storeFile` to your `.jks` keystore inside `android/app/` (never commit keystores or `keystore.properties`).

### 2. Build

```bash
cd floppy-bird-code/android

# Debug APK
gradle :app:assembleDebug

# Signed Release AAB (requires keystore.properties)
gradle :app:bundleRelease
```

The signed bundle is output to:
`floppy-bird-code/android/app/build/outputs/bundle/release/app-release.aab`

---

## Privacy & Contact

- **Privacy Policy:** [https://aldtor.github.io/Floopy-Bird/privacy.html](https://aldtor.github.io/Floopy-Bird/privacy.html)
- **Developer:** ALDTOR
- **Support Email:** [aldtor.in@gmail.com](mailto:aldtor.in@gmail.com)

## License

Released under the [MIT License](LICENSE).
