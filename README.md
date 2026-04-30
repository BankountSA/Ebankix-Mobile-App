# EBankix Mobile App

EBankix is a React Native mobile application built with Expo. This guide explains how to install dependencies, run the app locally, test it, and create builds.

## Tech Stack

- React Native `0.81.5`
- Expo SDK `54`
- React `19.1.0`
- React Navigation
- Redux Toolkit and Zustand
- Axios
- Jest with `jest-expo`
- EAS Build

## Requirements

Install these before starting:

- Node.js `18` or newer
- npm
- Git
- Expo CLI through `npx expo`
- Android Studio for Android emulator/device builds
- Xcode for iOS builds, macOS only
- EAS CLI if you need cloud builds:

```bash
npm install -g eas-cli
```

## Project Location

Run all commands from the project folder:

```bash
cd "EBankix"
```

If your terminal is opened in the parent folder, use:

```bash
cd "/home/pixel-mobile/Downloads/EBankix_ios/EBankix 2/EBankix"
```

## Install Dependencies

Start with npm install:

```bash
npm i
```

If dependency versions become inconsistent, clear generated installs and reinstall:

```bash
rm -rf node_modules package-lock.json
npm i
```

## Start Metro

Start the Expo development server:

```bash
npm start
```

This runs:

```bash
expo start
```

Keep this terminal open while developing.

## Run On Android

Start an Android emulator from Android Studio, or connect a physical Android device with USB debugging enabled.

Then run:

```bash
npm run android
```

This runs:

```bash
expo run:android
```

The command creates or updates the native Android project and installs the development build on the emulator/device.

## Run On iOS

iOS builds require macOS with Xcode installed.

Run:

```bash
npm run ios
```

This runs:

```bash
expo run:ios
```

The command creates or updates the native iOS project and opens the app in the iOS Simulator.

## Run On Web

For a browser preview, run:

```bash
npm run web
```

This runs:

```bash
expo start --web
```

Some native mobile features may not work in the web version.

## Development Build Notes

This project uses `expo-dev-client` and native modules, so Expo Go may not support every feature. For the most accurate local testing, use:

```bash
npm run android
```

or:

```bash
npm run ios
```

After the development build is installed, use `npm start` to start Metro and open the app through the installed development client.

## API Configuration

The API base URL is currently defined in:

```text
src/api_service/service.js
```

Current value:

```text
https://api.ebankix.com/api/
```

To point the app to another backend, update `BASE_URL` in that file and restart Metro. If Metro keeps old values, restart with cache clear:

```bash
npx expo start -c
```

## Useful Scripts

```bash
npm start
```

Starts Expo Metro.

```bash
npm run android
```

Builds and runs the Android app.

```bash
npm run ios
```

Builds and runs the iOS app.

```bash
npm run web
```

Starts the web version.

```bash
npm run lint
```

Runs ESLint.

```bash
npm test
```

Runs Jest tests.

## EAS Builds

The app has EAS profiles in `eas.json`.

Login first:

```bash
eas login
```

Create an Android preview APK:

```bash
eas build --platform android --profile preview
```

Create an Android production build:

```bash
eas build --platform android --profile production
```

Create an iOS production build:

```bash
eas build --platform ios --profile production
```

The iOS production submit configuration uses App Store Connect app ID:

```text
6748717924
```

## App Identifiers

- Expo name: `EBankix`
- Expo slug: `ebankix`
- URL scheme: `ebankix`
- Android package: `com.ebankix`
- iOS bundle identifier: `com.app.ebankixapp`

## Common Troubleshooting

If Metro cache causes stale code:

```bash
npx expo start -c
```

If dependencies fail after switching branches or SDK versions:

```bash
rm -rf node_modules package-lock.json
npm i
```

If Android build fails, check:

- Android emulator is running
- Android SDK is installed
- `adb devices` shows the emulator/device
- Java and Android Studio environment variables are configured

If iOS build fails, check:

- You are on macOS
- Xcode is installed
- Xcode command line tools are selected
- CocoaPods is available if native pods need installation

## Basic Development Flow

1. Install dependencies:

```bash
npm i
```

2. Start Metro:

```bash
npm start
```

3. In another terminal, run the target platform:

```bash
npm run android
```

or:

```bash
npm run ios
```

4. Make code changes in `src/`.

5. Run checks before sharing changes:

```bash
npm run lint
npm test
```
