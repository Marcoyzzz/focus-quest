# Focus Quest ✦

A cozy pixel-art fantasy RPG for Android and iOS that celebrates intentional time away from doomscrolling. Focus sessions and gentle daily habits become quests, XP, collectibles, new places, and friendly monster encounters.

## Features in this starter
- Pixel-inspired fantasy world screen with level-gated region teasers.
- Focus timer with 15, 25, and 45 minute sessions; completed sessions grant XP and collectibles.
- Daily reading, studying, and gentle movement quests.
- Optional phone-away challenge with manually entered progress (no device monitoring).
- Progress dashboard, levels, and local save data.
- Responsive React Native layout for Android and iOS.

## Run
Requires Node.js and npm.
```bash
npm install
npx expo start
```
Open the project using Expo Go or a development build on Android/iOS.

## Build for Android and iOS
```bash
npm install -g eas-cli
eas login
eas build --platform all --profile production
```
You need your own Apple Developer and Google Play Console setup for store publishing. Replace the placeholder bundle identifiers before release.

## Product principles
No shame or penalties for missed goals. Phone-away challenge progress is manually entered and optional. The focus timer does not block apps or monitor device activity. Progress is stored locally on the device.

## Current starter scope
This repository contains the Expo app shell, focus timer, daily quests, XP/level progression, manual challenge entry, and AsyncStorage persistence. Art assets, native notification scheduling, and automated device screen-time integrations are not included yet.
