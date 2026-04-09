# LifeOS — AI Super App
### 5 modules · React Native (Expo) · Android + iOS

---

## What's inside

| Module | Features |
|--------|----------|
| **Home** | Dashboard, daily scores, alerts, AI briefing |
| **Health** | AI symptom checker, vitals, meds, appointments |
| **Food** | AI meal planner, 7 diet types, tracker, recipes, grocery list |
| **Finance** | Budget tracker, spending breakdown, savings goals, investments |
| **Learn** | Courses, AI tutor chat, flashcards, skill roadmaps |
| **Habits** | Daily habits, morning routine, analytics, AI coach |

---

## Get running in 10 minutes

### Step 1 — Install tools (one time only)

Install Node.js (if not installed):
→ https://nodejs.org (download LTS version)

Install Expo CLI:
```bash
npm install -g expo-cli
```

Install Expo Go on your phone:
→ Android: https://play.google.com/store/apps/details?id=host.exp.exponent
→ iOS: https://apps.apple.com/app/expo-go/id982107779

---

### Step 2 — Set up the project

```bash
# Navigate to the project folder
cd LifeOS

# Install all dependencies
npm install
```

---

### Step 3 — Run the app

```bash
npm start
```

This opens a QR code in your terminal.

**On Android:** Open Expo Go → Scan QR code
**On iPhone:** Open Camera app → Point at QR code → Tap the link

The app loads instantly on your phone. Any code changes you make update live.

---

## Connect real AI (optional)

To make the AI features call the real Claude API:

1. Get your API key from https://console.anthropic.com
2. Create a file at the project root called `.env`:
```
ANTHROPIC_API_KEY=your_key_here
```
3. In each screen file, replace the `await new Promise(r => setTimeout(r, 1800))` mock delay with a real fetch call to `https://api.anthropic.com/v1/messages`

---

## Build for real app stores

### Android APK (for direct install / Play Store)
```bash
npm install -g eas-cli
eas login
eas build --platform android
```

### iOS (for App Store — needs a Mac + Apple Developer account $99/yr)
```bash
eas build --platform ios
```

---

## Project structure

```
LifeOS/
├── App.js                          ← Entry point
├── app.json                        ← Expo config (name, icons, permissions)
├── package.json                    ← Dependencies
└── src/
    ├── constants/
    │   └── theme.js                ← Colors, spacing, typography
    ├── components/
    │   └── UI.js                   ← Reusable components (Card, Button, etc.)
    ├── navigation/
    │   └── AppNavigator.js         ← Bottom tab navigation
    └── screens/
        ├── HomeScreen.js           ← Dashboard
        ├── HealthScreen.js         ← AI symptom checker + health
        ├── FoodScreen.js           ← Meal planner + food tracker
        ├── FinanceScreen.js        ← Budget + investments
        ├── LearnScreen.js          ← Courses + AI tutor
        └── HabitsScreen.js         ← Daily habits + routine
```

---

## Customise it

- **Change the user name:** Search for `Alex` and replace with your name
- **Change colors:** Edit `src/constants/theme.js`
- **Add a new screen:** Create `src/screens/NewScreen.js` and add it to `AppNavigator.js`
- **Add real data:** Replace mock arrays with API calls to your backend
- **Add notifications:** Use `expo-notifications` (already in package.json)

---

## Tech stack

- React Native + Expo (cross-platform)
- React Navigation (bottom tabs + stack)
- @expo/vector-icons (Ionicons)
- expo-haptics (tactile feedback)
- AsyncStorage (local data persistence)
- Anthropic API (AI features)

---

Built with OpenClaw + Claude AI · abhishek31704@gmail.com
