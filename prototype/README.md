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

These features are outside the scope of Issue #49.## Historical Race Prediction Validation (#33)

The finish-time prediction algorithm was evaluated using actual Boston Marathon results from 2013 and 2014.

### Dataset

Source: https://github.com/llimllib/bostonmarathon

The 2013 results provide previous race pace information, while the 2014 results are used to evaluate prediction accuracy. Potential returning runners are matched using name, gender, and age progression.

The evaluation compares predictions at the halfway point, 30 km, and 35 km checkpoints. The actual 2014 finish time is only used to calculate the prediction error, not to generate the prediction.

### How to run

From the repository root, download the historical race dataset if it has not already been downloaded:

```bash
git clone https://github.com/llimllib/bostonmarathon.git /tmp/bostonmarathon
```

Run the historical evaluation:

```bash
python3 prototype/prediction/evaluate_historical.py /tmp/bostonmarathon/results/2013/results.csv /tmp/bostonmarathon/results/2014/results.csv
```

### Results

Current pace only:

| Checkpoint | Runners | Average Error | Within 5% |
|---|---:|---:|---:|
| Halfway | 31,811 | 7.53% | 36.89% |
| 30 km | 31,843 | 4.59% | 63.84% |
| 35 km | 31,849 | 2.39% | 90.99% |

Matched runners using current pace only:

| Checkpoint | Runners | Average Error | Within 5% |
|---|---:|---:|---:|
| Halfway | 4,219 | 5.73% | 52.90% |
| 30 km | 4,222 | 3.75% | 75.58% |
| 35 km | 4,225 | 2.07% | 93.47% |

Matched runners with historical pace:

| Checkpoint | Runners | Average Error | Within 5% |
|---|---:|---:|---:|
| Halfway | 4,219 | 5.28% | 58.45% |
| 30 km | 4,222 | 3.75% | 74.68% |
| 35 km | 4,225 | 2.21% | 91.15% |

### Findings and Limitations

The results show that prediction accuracy improves at later race checkpoints. The average prediction error falls below 5% at the 30 km and 35 km checkpoints.

Historical pace improves halfway predictions but does not consistently improve predictions at later checkpoints.

Runner matching is approximate, and numeric bib filtering may not exclude every non-running category. The evaluation uses recorded checkpoint times rather than live GPS data. The number of valid records also varies between checkpoints.

The 5% target is partially achieved, but further development is needed to consistently meet the target throughout a race.

Future improvements include adjusting the weight of historical pace, testing additional marathon datasets, and integrating the prediction algorithm with live GPS data in the mobile application.