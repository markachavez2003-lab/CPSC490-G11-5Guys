import { useEffect, useRef, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { createTracker } from './runner-app/tracking';
import SpectatorView from './spectator-view/SpectatorView';

export default function App() {
  const [pace, setPace] = useState(10);
  const [updates, setUpdates] = useState(0);
  const [screen, setScreen] = useState('runner');
  const [runId, setRunId] = useState('');

  // Live GPS tracking (#59): one tracker per run, started and stopped by the button.
  const trackerRef = useRef(null);
  const [tracking, setTracking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleTrackingPress() {
    if (trackerRef.current === null) {
      const newRunId = `run-${Date.now()}`;
      trackerRef.current = createTracker(newRunId);
      setRunId(newRunId);
    }
    setBusy(true);
    setError('');
    try {
      const nowTracking = await trackerRef.current.toggle();
      setTracking(nowTracking);
      if (!nowTracking) {
        trackerRef.current = null; // the next Start begins a new run
      }
    } catch (e) {
      setError(e.message);
      trackerRef.current = null;
    } finally {
      setBusy(false);
    }
  }

  // Stop sending positions if the screen closes while tracking.
  useEffect(() => () => trackerRef.current?.stop(), []);

  useEffect(() => {
    const timer = setInterval(() => {
      // Simulate a new pace reading every 10 seconds.
      setPace(previous => previous + 0.1);
      setUpdates(previous => previous + 1);
    }, 10000);

    // Stop the timer when the screen closes.
    return () => clearInterval(timer);
  }, []);

  if (screen === 'spectator') {
    return (
      <View style={styles.spectatorContainer}>
        <SpectatorView
          initialRunId={runId}
          onBack={() => setScreen('runner')}
        />
        <StatusBar style="auto" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Marathon Pace Tracker</Text>

      <Text style={styles.label}>Current Pace</Text>
      <Text style={styles.pace}>
        {pace.toFixed(2)} min/mile
      </Text>

      <Text style={styles.info}>
        Updates every 10 seconds
      </Text>

      <Text style={styles.info}>
        Updates received: {updates}
      </Text>

      <Text style={styles.demo}>
        Demo mode: simulated pace data
      </Text>

      <View style={styles.trackingSection}>
        <Text style={styles.label}>Live Tracking</Text>
        <Text style={styles.info}>
          {tracking ? 'Sending your position every 5 seconds' : 'Not tracking'}
        </Text>
        <Button
          title={tracking ? 'Stop Tracking' : 'Start Tracking'}
          onPress={handleTrackingPress}
          disabled={busy}
        />
        {runId !== '' && <Text style={styles.info}>Runner ID: {runId}</Text>}
        {error !== '' && <Text style={styles.error}>{error}</Text>}
      </View>

      <View style={styles.spectatorSection}>
        <Button
          title="Open Spectator View"
          onPress={() => setScreen('spectator')}
        />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  spectatorContainer: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 40,
  },
  label: {
    fontSize: 18,
    color: '#555',
  },
  pace: {
    fontSize: 38,
    fontWeight: 'bold',
    marginVertical: 15,
  },
  info: {
    fontSize: 16,
    marginTop: 10,
  },
  demo: {
    fontSize: 14,
    color: '#777',
    marginTop: 30,
  },
  trackingSection: {
    alignItems: 'center',
    marginTop: 40,
  },
  spectatorSection: {
    marginTop: 24,
  },
  error: {
    fontSize: 14,
    color: '#c00',
    marginTop: 10,
  },
});
