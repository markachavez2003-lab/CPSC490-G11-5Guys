import { getDocs, where } from 'firebase/firestore';
import {
  getMapRegion,
  getMapState,
  loadRunnerLocations,
  watchRunnerLocations,
} from '../spectator-view/SpectatorView';

jest.mock('react-native-maps', () => ({
  __esModule: true,
  default: () => null,
  Marker: () => null,
  Polyline: () => null,
}));
jest.mock('firebase/firestore', () => ({
  collection: jest.fn((_db, name) => name),
  getDocs: jest.fn(),
  query: jest.fn((...parts) => parts),
  where: jest.fn((field, operator, value) => ({ field, operator, value })),
}));
jest.mock('../firebase/client', () => ({ db: {} }));

beforeEach(() => {
  jest.clearAllMocks();
});

afterEach(() => {
  jest.useRealTimers();
});

describe('Spectator view position display', () => {
  test('loads the selected runner route and uses its newest position for the map marker', async () => {
    getDocs.mockResolvedValue({
      docs: [
        {
          id: 'later',
          data: () => ({
            run_id: 'run-1',
            latitude: 33.883,
            longitude: -117.884,
            recorded_at: new Date('2026-11-29T22:00:05Z'),
          }),
        },
        {
          id: 'earlier',
          data: () => ({
            run_id: 'run-1',
            latitude: 33.882,
            longitude: -117.885,
            recorded_at: new Date('2026-11-29T22:00:00Z'),
          }),
        },
      ],
    });

    const locations = await loadRunnerLocations(' run-1 ');

    expect(where).toHaveBeenCalledWith('run_id', '==', 'run-1');
    expect(locations.map(({ id }) => id)).toEqual(['earlier', 'later']);
    expect(getMapState(locations)).toEqual({
      currentPosition: { latitude: 33.883, longitude: -117.884 },
      route: [
        { latitude: 33.882, longitude: -117.885 },
        { latitude: 33.883, longitude: -117.884 },
      ],
    });
    expect(getMapRegion(getMapState(locations).route)).toEqual({
      latitude: 33.8825,
      longitude: -117.8845,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    });
  });

  test('refreshes every five seconds and stops polling after unmount', async () => {
    jest.useFakeTimers();
    getDocs.mockResolvedValue({ docs: [] });
    const onUpdate = jest.fn();
    const onError = jest.fn();

    const stopWatching = watchRunnerLocations('run-1', onUpdate, onError);
    await jest.advanceTimersByTimeAsync(0);
    expect(getDocs).toHaveBeenCalledTimes(1);

    await jest.advanceTimersByTimeAsync(4999);
    expect(getDocs).toHaveBeenCalledTimes(1);
    await jest.advanceTimersByTimeAsync(1);
    expect(getDocs).toHaveBeenCalledTimes(2);
    expect(onUpdate).toHaveBeenCalledTimes(2);

    stopWatching();
    await jest.advanceTimersByTimeAsync(10000);
    expect(getDocs).toHaveBeenCalledTimes(2);
    expect(onError).not.toHaveBeenCalled();
  });
});
