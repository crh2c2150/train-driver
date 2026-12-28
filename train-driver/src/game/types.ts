export type CameraMode = "cab" | "chase";

export interface SpeedZone {
  start: number;
  limit: number;
}

export interface GameSnapshot {
  started: boolean;
  paused: boolean;
  completed: boolean;
  succeeded: boolean;
  stopError: number;
  speed: number;
  acceleration: number;
  throttle: number;
  brake: number;
  distance: number;
  progress: number;
  limit: number;
  nextLimit: number;
  nextLimitDistance: number;
  stationDistance: number;
  camera: CameraMode;
  lights: boolean;
  muted: boolean;
  score: number;
  overspeed: boolean;
  emergency: boolean;
  stopHold: number;
  elapsed: number;
}

export const ROUTE_LENGTH = 4300;
export const STATION_DISTANCE = 4040;
export const SPEED_ZONES: SpeedZone[] = [
  { start: 0, limit: 60 },
  { start: 520, limit: 120 },
  { start: 1480, limit: 80 },
  { start: 2240, limit: 140 },
  { start: 3150, limit: 100 },
  { start: 3620, limit: 60 },
  { start: 3890, limit: 40 },
];

export const INITIAL_SNAPSHOT: GameSnapshot = {
  started: false,
  paused: false,
  completed: false,
  succeeded: false,
  stopError: 0,
  speed: 0,
  acceleration: 0,
  throttle: 0,
  brake: 0,
  distance: 0,
  progress: 0,
  limit: 60,
  nextLimit: 120,
  nextLimitDistance: 520,
  stationDistance: STATION_DISTANCE,
  camera: "cab",
  lights: true,
  muted: false,
  score: 100,
  overspeed: false,
  emergency: false,
  stopHold: 0,
  elapsed: 0,
};
