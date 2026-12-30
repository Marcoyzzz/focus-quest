# Focus Quest ✦

A cozy pixel-art fantasy RPG for Android and iOS that celebrates intentional time away from doomscrolling. Focus sessions and gentle daily habits become quests, XP, collectibles, new places, and friendly monster encounters.

## Features
- Explore a pixel-inspired fantasy world with level-gated regions and friendly monsters.
- Focus timer with 15, 25, and 45 minute sessions; completed sessions grant XP and collectibles.
- Daily reading, studying, and gentle movement quests.
- Optional phone-away challenge with manually entered progress (no device monitoring).
- Progress dashboard, inventory, levels, and local save data.
- Opt-in gentle local reminders.

## Source bundle
See `focus-quest.zip` for the complete Expo / React Native TypeScript starter source.

## Run
Requires Node.js 22.13+.
```bash
unzip focus-quest.zip
cd focus-quest
npm install
npx expo install --fix
npx expo start
```

## Build for Android and iOS
```bash
npm install -g eas-cli
eas login
eas build --platform all --profile production
```

You need your own Apple Developer and Google Play Console setup for store publishing. Replace the placeholder bundle identifier before release.

## Product principles
No shame or penalties for missed goals. Screen-free challenge progress is manually entered and optional. The focus timer does not block apps or monitor device activity. Progress is stored locally on the device.