import csv
import math
import sys
from collections import Counter
from finish_time import predict_finish_time, calculate_prediction_error

RACE_DISTANCE = 26.2


# Load valid runner records
def load_runners(filename):
    runners = []

    with open(filename, encoding="utf-8-sig") as file:
        for runner in csv.DictReader(file):
            try:
                if not runner["bib"].strip().isdigit():
                    continue

                actual = float(runner["official"])

                if not math.isfinite(actual) or actual <= 0:
                    continue

                runners.append(runner)

            except (ValueError, TypeError, KeyError):
                continue

    return runners


# Identify potential returning runners
def runner_key(runner):
    name = " ".join(runner["name"].lower().split())
    return name, runner["gender"]


# Load both years
previous = load_runners(sys.argv[1])
current = load_runners(sys.argv[2])

previous_counts = Counter(runner_key(r) for r in previous)
current_counts = Counter(runner_key(r) for r in current)

history = {}

# Store previous race pace
for runner in previous:
    key = runner_key(runner)

    if previous_counts[key] == 1:
        history[key] = runner


# Find previous pace for a potential returning runner
def get_previous_pace(runner):
    key = runner_key(runner)

    if current_counts[key] != 1 or key not in history:
        return None

    old = history[key]

    try:
        age_difference = int(runner["age"]) - int(old["age"])

        if age_difference not in (0, 1, 2):
            return None

        return float(old["official"]) / RACE_DISTANCE

    except (ValueError, TypeError):
        return None


# Evaluate predictions at a selected checkpoint
def evaluate(checkpoint, distance, use_history=False,
             matched_only=False):

    errors = []

    for runner in current:
        try:
            elapsed = float(runner[checkpoint])
            actual = float(runner["official"])

            if not math.isfinite(elapsed):
                continue

            if elapsed <= 0 or actual <= elapsed:
                continue

            previous_pace = get_previous_pace(runner)

            if matched_only and previous_pace is None:
                continue

            current_pace = elapsed / distance

            predicted = predict_finish_time(
                current_pace=current_pace,
                distance_completed=distance,
                elapsed_minutes=elapsed,
                past_paces=[previous_pace] if use_history else None
            )

            error = calculate_prediction_error(predicted, actual)

            if error is not None:
                errors.append(error)

        except (ValueError, TypeError, KeyError):
            continue

    total = len(errors)
    passed = sum(error <= 5 for error in errors)

    print(f"\nCheckpoint: {checkpoint}")
    print(f"Historical pace: {use_history}")
    print(f"Matched runners only: {matched_only}")
    print(f"Runners evaluated: {total}")

    if total:
        print(f"Average error: {sum(errors) / total:.2f}%")
        print(f"Within 5%: {passed}")
        print(f"Outside 5%: {total - passed}")
        print(f"Success rate: {passed / total * 100:.2f}%")


print("Boston Marathon Historical Validation")
print("Training history: 2013")
print("Evaluation year: 2014")

# Compare predictions at different checkpoints
checkpoints = [
    ("half", 13.1),
    ("30k", 30 / 1.609344),
    ("35k", 35 / 1.609344)
]

for checkpoint, distance in checkpoints:
    evaluate(checkpoint, distance)
    evaluate(checkpoint, distance, matched_only=True)
    evaluate(checkpoint, distance, use_history=True,
             matched_only=True)