import { TrainAudio } from "./audio";
import { RailwayWorld } from "./world";
import { CameraMode, GameSnapshot, INITIAL_SNAPSHOT, ROUTE_LENGTH, SPEED_ZONES, STATION_DISTANCE } from "./types";

export type NoticeTone = "info" | "warning" | "success";

export class TrainGame {
  private readonly world: RailwayWorld;
  private readonly audio = new TrainAudio();
  private readonly onSnapshot: (snapshot: GameSnapshot) => void;
  private readonly onNotice: (message: string, tone?: NoticeTone) => void;
  private animationFrame = 0;
  private lastFrame = performance.now();
  private lastUiUpdate = 0;
  private speed = 0;
  private acceleration = 0;
  private throttle = 0;
  private brake = 0;
  private distance = 0;
  private elapsed = 0;
  private score = 100;
  private started = false;
  private paused = false;
  private completed = false;
  private succeeded = false;
  private emergency = false;
  private stopHold = 0;
  private stopError = 0;
  private lights = true;
  private muted = false;
  private camera: CameraMode = "cab";
  private currentZoneStart = 0;
  private warnedZone = -1;
  private wasOverspeed = false;

  constructor(container: HTMLElement, onSnapshot: (snapshot: GameSnapshot) => void, onNotice: (message: string, tone?: NoticeTone) => void) {
    this.onSnapshot = onSnapshot;
    this.onNotice = onNotice;
    this.world = new RailwayWorld(container);
    window.addEventListener("keydown", this.handleKeyDown);
    window.addEventListener("resize", this.handleResize);
    this.emitSnapshot();
    this.animationFrame = requestAnimationFrame(this.frame);
  }

  start(): void {
    if (this.completed) this.reset();
    this.started = true;
    this.paused = false;
    void this.audio.start();
    this.onNotice("机车自检完成，可以缓解制动并提升牵引", "success");
    this.emitSnapshot();
  }

  reset(): void {
    this.speed = 0;
    this.acceleration = 0;
    this.throttle = 0;
    this.brake = 0;
    this.distance = 0;
    this.elapsed = 0;
    this.score = 100;
    this.completed = false;
    this.succeeded = false;
    this.emergency = false;
    this.stopHold = 0;
    this.stopError = 0;
    this.currentZoneStart = 0;
    this.warnedZone = -1;
    this.wasOverspeed = false;
    this.paused = false;
    this.started = true;
    this.emitSnapshot();
  }

  togglePause(): void {
    if (!this.started || this.completed) return;
    this.paused = !this.paused;
    this.emitSnapshot();
  }

  setThrottle(value: number): void {
    this.throttle = Math.round(Math.min(8, Math.max(0, value)));
    this.emitSnapshot();
  }

  adjustThrottle(delta: number): void {
    this.setThrottle(this.throttle + delta);
  }

  setBrake(value: number): void {
    this.brake = Math.min(1, Math.max(0, value));
    if (this.brake < 0.75) this.emergency = false;
    this.emitSnapshot();
  }

  applyEmergency(): void {
    if (!this.started || this.completed) return;
    this.throttle = 0;
    this.brake = 1;
    if (!this.emergency) {
      this.score = Math.max(0, this.score - 8);
      this.audio.brake();
      this.onNotice("紧急制动已施加，已扣除 8 分", "warning");
    }
    this.emergency = true;
    this.emitSnapshot();
  }

  horn(): void {
    if (!this.started || this.paused) return;
    void this.audio.start().then(() => this.audio.horn());
  }

  toggleCamera(): void {
    this.camera = this.camera === "cab" ? "chase" : "cab";
    this.emitSnapshot();
  }

  toggleLights(): void {
    this.lights = !this.lights;
    this.emitSnapshot();
  }

  toggleMute(): void {
    this.muted = this.audio.toggleMute();
    this.emitSnapshot();
  }

  private currentLimit(): number {
    let limit = SPEED_ZONES[0].limit;
    for (const zone of SPEED_ZONES) if (this.distance >= zone.start) limit = zone.limit;
    return limit;
  }

  private updatePhysics(delta: number): void {
    const previousSpeed = this.speed;
    const traction = this.throttle > 0 && !this.emergency
      ? (this.throttle / 8) * 1.16 * Math.max(0.18, 1 - this.speed / 72)
      : 0;
    const braking = this.emergency ? 2.35 : this.brake * 1.38;
    const resistance = this.speed > 0.03 ? 0.012 + this.speed * 0.0012 + this.speed * this.speed * 0.000105 : 0;
    const gradeForce = Math.sin(this.distance * 0.0011) * 0.028;
    this.acceleration = traction - braking - resistance - gradeForce;
    this.speed = Math.min(48, Math.max(0, this.speed + this.acceleration * delta));
    if (this.speed === 0 && this.acceleration < 0) this.acceleration = 0;
    this.distance += ((previousSpeed + this.speed) * 0.5) * delta;
    this.elapsed += delta;

    const speedKmh = this.speed * 3.6;
    const limit = this.currentLimit();
    const overspeed = speedKmh > limit + 3;
    if (overspeed) {
      this.score = Math.max(0, this.score - delta * 1.05);
      if (!this.wasOverspeed) this.onNotice(`当前限速 ${limit} km/h，请立即减速`, "warning");
    } else if (this.wasOverspeed) {
      this.onNotice("速度已回落至允许范围", "info");
    }
    this.wasOverspeed = overspeed;

    const currentZone = [...SPEED_ZONES].reverse().find((zone) => this.distance >= zone.start) ?? SPEED_ZONES[0];
    if (currentZone.start !== this.currentZoneStart) {
      this.currentZoneStart = currentZone.start;
      this.onNotice(`进入 ${currentZone.limit} km/h 限速区段`, "info");
    }
    const nextZone = SPEED_ZONES.find((zone) => zone.start > this.distance + 0.1);
    if (nextZone && nextZone.limit < currentZone.limit && nextZone.start - this.distance < 260 && this.warnedZone !== nextZone.start) {
      this.warnedZone = nextZone.start;
      this.onNotice(`前方 ${Math.ceil(nextZone.start - this.distance)} m 限速 ${nextZone.limit} km/h`, "warning");
    }

    const inStopZone = Math.abs(this.distance - STATION_DISTANCE) <= 24;
    if (inStopZone && this.speed < 0.28) {
      this.stopHold += delta;
      if (this.stopHold >= 2.5) {
        this.completed = true;
        this.succeeded = true;
        this.speed = 0;
        this.throttle = 0;
        this.brake = 1;
        this.stopError = Math.abs(this.distance - STATION_DISTANCE);
        this.score = Math.max(0, Math.round(this.score - this.stopError * 0.18));
        this.audio.brake();
        this.onNotice(`云溪站停靠完成，停车误差 ${this.stopError.toFixed(1)} m`, "success");
      }
    } else {
      this.stopHold = 0;
    }

    if (!this.completed && (this.distance > STATION_DISTANCE + 45 || this.distance >= ROUTE_LENGTH)) {
      this.completed = true;
      this.succeeded = false;
      this.throttle = 0;
      this.brake = 1;
      this.stopError = Math.abs(this.distance - STATION_DISTANCE);
      this.score = Math.min(35, Math.round(this.score));
      this.onNotice("已越过停车点，本次值乘结束", "warning");
    }
  }

  private snapshot(): GameSnapshot {
    const limit = this.currentLimit();
    const nextZone = SPEED_ZONES.find((zone) => zone.start > this.distance + 0.1);
    return {
      started: this.started,
      paused: this.paused,
      completed: this.completed,
      succeeded: this.succeeded,
      stopError: this.stopError,
      speed: this.speed * 3.6,
      acceleration: this.acceleration,
      throttle: this.throttle,
      brake: Math.round(this.brake * 100),
      distance: this.distance,
      progress: Math.min(1, this.distance / STATION_DISTANCE),
      limit,
      nextLimit: nextZone?.limit ?? limit,
      nextLimitDistance: nextZone ? Math.max(0, nextZone.start - this.distance) : 0,
      stationDistance: STATION_DISTANCE - this.distance,
      camera: this.camera,
      lights: this.lights,
      muted: this.muted,
      score: Math.round(this.score),
      overspeed: this.wasOverspeed,
      emergency: this.emergency,
      stopHold: this.stopHold,
      elapsed: this.elapsed,
    };
  }

  private emitSnapshot(): void {
    this.onSnapshot(this.snapshot());
  }

    private readonly frame = (time: number): void => {
    const delta = Math.min(0.2, Math.max(0, (time - this.lastFrame) / 1000));
    this.lastFrame = time;
    if (this.started && !this.paused && !this.completed) this.updatePhysics(delta);
    this.world.update(this.distance, this.speed, this.camera, this.lights, this.elapsed, delta);
    this.audio.update(this.started && !this.paused ? this.speed * 3.6 : 0, this.paused ? 0 : this.throttle);
    this.world.render();
    if (time - this.lastUiUpdate > 90) {
      this.lastUiUpdate = time;
      this.emitSnapshot();
    }
    this.animationFrame = requestAnimationFrame(this.frame);
  }
;

    private readonly handleKeyDown = (event: KeyboardEvent): void => {
    const target = event.target as HTMLElement | null;
    if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
    const controlled = ["Enter", "KeyW", "KeyS", "ArrowUp", "ArrowDown", "Space", "KeyH", "KeyC", "KeyL", "KeyM", "KeyP", "Escape", "KeyR"];
    if (!controlled.includes(event.code)) return;
    event.preventDefault();
    if (event.repeat && !["ArrowUp", "ArrowDown"].includes(event.code)) return;
    if (event.code === "Enter" && (!this.started || this.completed)) {
      this.start();
      return;
    }
    if (event.code === "KeyR" && this.completed) {
      this.start();
      return;
    }
    if (!this.started) return;
    switch (event.code) {
      case "KeyW": this.adjustThrottle(1); break;
      case "KeyS": this.adjustThrottle(-1); break;
      case "ArrowUp": this.setBrake(this.brake - 0.125); break;
      case "ArrowDown": this.setBrake(this.brake + 0.125); break;
      case "Space": this.applyEmergency(); break;
      case "KeyH": this.horn(); break;
      case "KeyC": this.toggleCamera(); break;
      case "KeyL": this.toggleLights(); break;
      case "KeyM": this.toggleMute(); break;
      case "KeyP":
      case "Escape": this.togglePause(); break;
    }
  }
;

  private readonly handleResize = (): void => this.world.resize();

  dispose(): void {
    cancelAnimationFrame(this.animationFrame);
    window.removeEventListener("keydown", this.handleKeyDown);
    window.removeEventListener("resize", this.handleResize);
    this.audio.dispose();
    this.world.dispose();
  }
}
