import { useEffect, useState } from 'react';
import {
  Button,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase/client';

export const POLL_INTERVAL_MS = 5000;

function timestampToMillis(value) {
  if (value && typeof value.toMillis === 'function') {
    return value.toMillis();
  }
  if (value instanceof Date) {
    return value.getTime();
  }
  if (typeof value === 'number') {
    return value;
  }
  return Date.parse(value);
}

export async function loadRunnerLocations(runId) {
  const normalizedRunId = runId.trim();
  if (!normalizedRunId) {
    throw new Error('Enter a runner ID to view its position.');
  }

  const locationsQuery = query(
    collection(db, 'locations'),
    where('run_id', '==', normalizedRunId),
  );
  const snapshot = await getDocs(locationsQuery);
  return snapshot.docs
    .map((document) => {
      const location = document.data();
      const recordedAt = timestampToMillis(location.recorded_at);
      if (
        !Number.isFinite(location.latitude)
        || location.latitude < -90
        || location.latitude > 90
        || !Number.isFinite(location.longitude)
        || location.longitude < -180
        || location.longitude > 180
        || !Number.isFinite(recordedAt)
      ) {
        return null;
      }
      return {
        id: document.id,
        latitude: location.latitude,
        longitude: location.longitude,
        recordedAt,
      };
    })
    .filter(Boolean)
    .sort((left, right) => left.recordedAt - right.recordedAt);
}

export function getMapState(locations) {
  if (locations.length === 0) {
    return null;
  }

  const toCoordinate = ({ latitude, longitude }) => ({ latitude, longitude });
  return {
    currentPosition: toCoordinate(locations[locations.length - 1]),
    route: locations.map(toCoordinate),
  };
}

export function getMapRegion(coordinates) {
  const latitudes = coordinates.map(({ latitude }) => latitude);
  const longitudes = coordinates.map(({ longitude }) => longitude);
  const latitudeSpan = Math.max(...latitudes) - Math.min(...latitudes);
  const longitudeSpan = Math.max(...longitudes) - Math.min(...longitudes);

  return {
    latitude: (Math.max(...latitudes) + Math.min(...latitudes)) / 2,
    longitude: (Math.max(...longitudes) + Math.min(...longitudes)) / 2,
    latitudeDelta: Math.max(latitudeSpan * 1.4, 0.01),
    longitudeDelta: Math.max(longitudeSpan * 1.4, 0.01),
  };
}

export function watchRunnerLocations(runId, onUpdate, onError) {
  let active = true;
  let requestInProgress = false;

  const refresh = async () => {
    if (requestInProgress) {
      return;
    }

    requestInProgress = true;
    try {
      const locations = await loadRunnerLocations(runId);
      if (active) {
        onUpdate(locations);
      }
    } catch (error) {
      if (active) {
        onError(error);
      }
    } finally {
      requestInProgress = false;
    }
  };

  void refresh();
  const timer = setInterval(() => {
    void refresh();
  }, POLL_INTERVAL_MS);

  return () => {
    active = false;
    clearInterval(timer);
  };
}

export default function SpectatorView({ initialRunId = '', onBack }) {
  const [runIdInput, setRunIdInput] = useState(initialRunId);
  const [selectedRunId, setSelectedRunId] = useState('');
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [lastRefresh, setLastRefresh] = useState(null);

  useEffect(() => {
    if (initialRunId) {
      setRunIdInput(initialRunId);
    }
  }, [initialRunId]);

  useEffect(() => {
    if (!selectedRunId) {
      return undefined;
    }

    setLocations([]);
    setLoading(true);
    setError('');
    setLastRefresh(null);
    return watchRunnerLocations(
      selectedRunId,
      (nextLocations) => {
        setLocations(nextLocations);
        setLastRefresh(new Date());
        setLoading(false);
        setError('');
      },
      (loadError) => {
        setLoading(false);
        setError(`Unable to load runner locations: ${loadError.message}`);
      },
    );
  }, [selectedRunId]);

  function handleWatchPress() {
    const normalizedRunId = runIdInput.trim();
    if (!normalizedRunId) {
      setError('Enter a runner ID to view its position.');
      setSelectedRunId('');
      setLocations([]);
      setLastRefresh(null);
      return;
    }
    setSelectedRunId(normalizedRunId);
  }

  const mapState = getMapState(locations);
  const currentLocation = locations[locations.length - 1];
  const region = mapState ? getMapRegion(mapState.route) : undefined;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {onBack && <Button title="Back" onPress={onBack} />}
        <Text style={styles.title}>Spectator View</Text>
      </View>

      <Text style={styles.label}>Runner ID</Text>
      <View style={styles.searchRow}>
        <TextInput
          accessibilityLabel="Runner ID"
          autoCapitalize="none"
          onChangeText={setRunIdInput}
          onSubmitEditing={handleWatchPress}
          placeholder="Enter a run ID"
          returnKeyType="search"
          style={styles.input}
          value={runIdInput}
        />
        <Button title="Watch" onPress={handleWatchPress} />
      </View>

      {!selectedRunId && !error && (
        <Text style={styles.message}>Enter a runner ID to follow its route.</Text>
      )}
      {selectedRunId !== '' && (
        <Text style={styles.message}>Following run: {selectedRunId}</Text>
      )}
      {loading && <Text style={styles.message}>Loading runner position...</Text>}
      {error !== '' && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
      {selectedRunId && !loading && !error && !mapState && (
        <Text style={styles.message}>No position has been recorded for this runner yet.</Text>
      )}

      {mapState && currentLocation && (
        <>
          <View style={styles.mapContainer}>
            <MapView region={region} style={styles.map}>
              {mapState.route.length > 1 && (
                <Polyline coordinates={mapState.route} strokeColor="#1769aa" strokeWidth={4} />
              )}
              <Marker
                coordinate={mapState.currentPosition}
                description={`Recorded ${new Date(currentLocation.recordedAt).toLocaleTimeString()}`}
                title="Runner's current position"
              />
            </MapView>
          </View>
          <Text style={styles.position}>
            {currentLocation.latitude.toFixed(5)}, {currentLocation.longitude.toFixed(5)}
          </Text>
          <Text style={styles.message}>
            {locations.length} route point{locations.length === 1 ? '' : 's'}
            {lastRefresh
              ? ` | Refreshed ${lastRefresh.toLocaleTimeString()} | Every 5 seconds`
              : ''}
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f7fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    flex: 1,
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    flex: 1,
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#8a94a6',
    borderRadius: 6,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  mapContainer: {
    flex: 1,
    minHeight: 240,
    marginTop: 16,
    overflow: 'hidden',
    borderRadius: 10,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  position: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  message: {
    marginTop: 10,
    color: '#555',
    textAlign: 'center',
  },
  error: {
    marginTop: 10,
    color: '#b00020',
    textAlign: 'center',
  },
});
