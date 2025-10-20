# RN LMS Assessment

React Native CLI project for LMS mini-assessment:
- Section 1: Quiz Module (loads MCQs from local JSON).
- Section 2: Course List with offline caching (AsyncStorage) and network detection (NetInfo).

## Features
- Quiz screen: multiple-choice, progress (Question X of Y), final score.
- Course List screen: fetches from a mock JSON, caches with AsyncStorage, shows cached data when offline.
- Navigation: React Navigation (native stack).

## Setup

### Clone repo:
```bash
git clone <your-repo-url>
cd QuizAppExpo-Assessment
```

---
## Install dependencies

```bash
npm install
# or
yarn install
```

---
## Run Application Command for Android
```bash
npm run android
```

![Demo GIF](/assets/quiz.gif)