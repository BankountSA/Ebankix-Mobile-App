# EBankix Mobile Application

React Native mobile app for EBankix.

This guide is intended for a developer who needs to install the project, run it locally, and generate Android/iOS builds for further development.

## Tech Stack

- React Native `0.76.x`
- React `18.2.0`
- Node.js `18+`
- Android native project in `android/`
- iOS native project in `ios/`
- Hermes enabled

## Project Details

- App name: `EBankix`
- Android application ID: `com.ebankix`
- Android min SDK: `24`
- Android compile SDK: `35`
- Android target SDK: `34`
- iOS deployment target: `15.1`

## Before You Start

Set up the standard React Native native toolchain first.

### Required software

1. Node.js `18` or newer
2. npm
3. JDK `17`
4. Android Studio with:
   - Android SDK
   - Android SDK Platform 35
   - Android SDK Build-Tools
   - Android Emulator or a connected Android device
5. Ruby `2.6.10+`
6. CocoaPods `1.13+`
7. Xcode `15+` for iOS development

### Recommended

- Watchman on macOS
- A real Android device for testing file picker, downloads, camera/gallery, and document flows

## Initial Project Setup

Run these steps from the project root:

```bash
npm install
```

If `bundle` is not installed on your machine yet:

```bash
gem install bundler
```

For iOS, install Ruby gems and CocoaPods:

```bash
bundle install
cd ios
bundle exec pod install
cd ..
```

## Important Project Notes

### 1. API base URL is hardcoded

The app currently uses a hardcoded backend URL in `src/api_service/service.js`:

```js
const BASE_URL = 'https://new.demozab.com/ebankix/ebankix-api/public/api/';
```

There is no `.env`-based environment switching in this repository right now. If you need separate dev/staging/prod environments, implement that before extending the app further.

### 2. Android release signing is committed in the repo

The Android release build is configured in `android/app/build.gradle` with:

- Keystore file: `android/app/ebankix-release-key.jks`
- Hardcoded keystore passwords

This is acceptable for local continuation of work, but it should be replaced with secure signing management before any production release.

### 3. iOS signing still needs developer setup

The iOS project exists, but code signing, team selection, provisioning profile selection, and final bundle identifier configuration should be verified in Xcode before producing a distributable iOS build.

## How To Run The App

### Step 1: Start Metro

```bash
npm start
```

Keep Metro running in its own terminal.

### Step 2: Run Android

Start an Android emulator from Android Studio, or connect a physical device with USB debugging enabled.

In a new terminal:

```bash
npm run android
```

This command builds the debug app and installs it on the connected device/emulator.

### Useful Android checks

```bash
adb devices
```

If no device appears, the app will not install.

### Step 3: Run iOS

Only available on macOS with Xcode installed.

After `pod install`, run:

```bash
npm run ios
```

If you prefer Xcode:

1. Open `ios/EBankix.xcworkspace`
2. Select a simulator or device
3. Run the `EBankix` scheme

## Clean Rebuild Steps

Use these when native dependencies, pods, or build caches get out of sync.

### Android clean rebuild

```bash
cd android
./gradlew clean
cd ..
npm run android
```

### iOS clean rebuild

```bash
cd ios
rm -rf Pods Podfile.lock
bundle exec pod install
cd ..
npm run ios
```

## Android Build Guide

### Debug APK

```bash
cd android
./gradlew assembleDebug
```

Output:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

### Release APK

```bash
cd android
./gradlew assembleRelease
```

Output:

```text
android/app/build/outputs/apk/release/app-release.apk
```

### Release AAB

Use this for Play Store submission:

```bash
cd android
./gradlew bundleRelease
```

Output:

```text
android/app/build/outputs/bundle/release/app-release.aab
```

### Install Release APK on a device

```bash
adb install -r android/app/build/outputs/apk/release/app-release.apk
```

## iOS Build Guide

### Local simulator/device build

From CLI:

```bash
npm run ios
```

From Xcode:

1. Open `ios/EBankix.xcworkspace`
2. Select the `EBankix` scheme
3. Choose simulator or physical device
4. Build and run

### Release/archive build

Use Xcode for the final archive flow:

1. Open `ios/EBankix.xcworkspace`
2. Select `Any iOS Device (arm64)` or a real device
3. Go to `Product > Archive`
4. After archive completes, use Organizer to:
   - export an `.ipa`
   - upload to TestFlight
   - distribute internally

### Before archiving on iOS, verify

1. Apple Developer team is selected
2. Bundle identifier is correct
3. Signing certificate is valid
4. Provisioning profile is valid
5. Version and build number are updated

## Common Developer Commands

```bash
npm start
npm run android
npm run ios
npm test
npm run lint
```

## Troubleshooting

### Metro port already in use

```bash
lsof -i :8081
kill -9 <PID>
```

### Android build failing after dependency changes

```bash
cd android
./gradlew clean
cd ..
npm install
npm run android
```

### iOS pods out of sync

```bash
cd ios
bundle exec pod install
```

If that does not fix it:

```bash
cd ios
rm -rf Pods Podfile.lock
bundle exec pod install
```

### Xcode cannot find Node

The repo already contains `ios/.xcode.env` with:

```bash
export NODE_BINARY=$(command -v node)
```

If Xcode still fails, confirm that the same Node version is available in the shell environment used by Xcode.

## Suggested Handoff Checklist For Next Developer

1. Confirm local Android and iOS toolchains are working
2. Run the app on Android first
3. Run the app on iOS after `pod install`
4. Verify login flow against the current backend
5. Review `src/api_service/service.js` before changing API integrations
6. Review release signing before generating production builds
7. Move API configuration and secrets out of source code if the app will continue evolving

## Key Files

- `package.json`: project scripts and JS dependencies
- `android/build.gradle`: Android SDK and Gradle configuration
- `android/app/build.gradle`: Android app config and signing config
- `ios/Podfile`: iOS native dependencies
- `ios/.xcode.env`: Node path used by Xcode
- `src/api_service/service.js`: API client and backend base URL
