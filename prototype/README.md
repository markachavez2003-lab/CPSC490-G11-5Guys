# Marathon Tracker App — Prototype

This folder holds the CPSC 490 Marathon Tracker prototype

The runner app is built with **React Native and Expo**, stores data in **Firebase Firestore**, and uses **Python** for pace and finish-time prediction. Mapbox is planned for the
maps.


## Requirements

- Node.js (LTS version recommended)
- npm
- Expo Go on a compatible mobile device, or a supported emulator

## How to install

From the repository root:

```bash
cd prototype
npm ci
```

## Firebase Setup and Testing

Our prototype uses Firebase Firestore to store and retrieve runner data.

### 1. Install dependencies (If not already done above)

From the prototype/ folder:

```bash
npm ci
```
### 2. Configure Firebase

Copy .env.example into a new .env file and enter the Firebase configuration values provided by the team. Do not commit .env.

### 3. Run the smoke test

Make sure the Firestore document prototype_status/connection exists with the Boolean field ok: true and that its security rules allow reading it.

For smoke test to work you also need API_KEY and Project Key. Fill this out in .env

From the prototype/ folder, run:

```bash
node --env-file=.env firestore-smoke-test.mjs
```

Expected output:

```bash
PASS: Firestore connection works!
```

### 4. Run the application

```bash
npm start
```

Follow the Expo instructions to open the application on a supported device or emulator.

## How to run

Start the Expo development server:

```bash
npm start
```

Follow the instructions in the terminal to open the application on a supported device or emulator.

## How to test

The starter project should be checked by confirming that Expo starts without errors.

```bash
npm start
```
 
Run these from `prototype/`. CI runs the same tests on every pull request.
 
JavaScript tests (Jest: `__tests__/App.test.js`, `__tests__/tracking.test.js`):
 
```bash
npm test
```
 
Python tests (`prediction/test_pace.py`):
 
```bash
python -m pip install pytest
python -m pytest prediction
```
 
To see the pace calculation on sample GPS points:
 
```bash
python prediction/pace.py
```
 
Expected output:
 
```
Average pace: 10.01 minutes per mile
```

## Environment variables

Copy the example environment file:

```bash
cp .env.example .env
```

Fill in the required configuration values when Firebase and Mapbox are integrated. Do not commit actual API keys or other secrets.

## Current status

| Piece | File | What it does | Issue |
|---|---|---|---|
| Firebase client | `firebase/client.js` | Connects the app to Firestore using the values in `.env` | #61 |
| GPS tracking | `runner-app/tracking.js` | Start/Stop button records the phone's position to the Firestore `locations` collection every 5 seconds | #59 |
| Pace display | `App.js` | Shows a simulated runner pace on the main screen | #32 |
| Spectator view | `spectator-view/SpectatorView.js` | Shows a selected run's route and latest Firestore location on a map, refreshing every 5 seconds | #69 |
| Pace calculation | `prediction/pace.py` | Computes average pace (minutes per mile) from GPS points | #67 |

To try the spectator view, start runner tracking and copy the displayed runner
ID. Open **Spectator View**, enter that ID, and tap **Watch**. The screen reads
only that run's documents from Firestore `locations`, plots its route and latest
position, and reports Firestore errors or when no positions are available.
The map uses `react-native-maps` (Google Maps on Android and Apple Maps on iOS);
store release builds may need additional Google Maps configuration.

## Planned features

Future development will include runner tracking, race information, spectator features, and race-time prediction.

These features are outside the scope of Issue #49.