import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  Camera, ChevronDown, ChevronUp, CircleHelp, CloudSun, Expand, Gauge,
  Lightbulb, MapPin, Megaphone, Pause, Play, RotateCcw, TrainFront,
  TriangleAlert, Volume2, VolumeX, X,
} from "lucide-react";
import { TrainGame, NoticeTone } from "./game/TrainGame";
import { GameSnapshot, INITIAL_SNAPSHOT } from "./game/types";

interface Notice {
  id: number;
  message: string;
  tone: NoticeTone;
}

function Speedometer({ speed, acceleration }: { speed: number; acceleration: number }) {
  const ratio = Math.min(1, Math.max(0, speed / 160));
  return (
    <div className="speedometer" role="meter" aria-label="当前速度" aria-valuemin={0} aria-valuemax={160} aria-valuenow={Math.round(speed)}>
      <svg viewBox="0 0 180 180" aria-hidden="true">
        <defs>
          <linearGradient id="speed-arc" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#8bbdb3" />
            <stop offset="0.72" stopColor="#f2bc55" />
            <stop offset="1" stopColor="#ff6652" />
          </linearGradient>
        </defs>
        <circle className="gauge-track" cx="90" cy="90" r="69" pathLength="100" strokeDasharray="75 25" transform="rotate(135 90 90)" />
        <circle className="gauge-value" cx="90" cy="90" r="69" pathLength="100" strokeDasharray={`${ratio * 75} 100`} transform="rotate(135 90 90)" />
        {Array.from({ length: 9 }, (_, index) => {
          const value = index * 20;
          const angle = (135 + (value / 160) * 270) * (Math.PI / 180);
          const inner = index % 2 === 0 ? 57 : 61;
          return (
            <line
              key={value}
              className="gauge-tick"
              x1={90 + Math.cos(angle) * inner}
              y1={90 + Math.sin(angle) * inner}
              x2={90 + Math.cos(angle) * 65}
              y2={90 + Math.sin(angle) * 65}
            />
          );
        })}
      </svg>
      <div className="speed-readout">
        <strong>{Math.round(speed).toString().padStart(2, "0")}</strong>
        <span>km/h</span>
      </div>
      <div className={`acceleration ${acceleration > 0.04 ? "positive" : acceleration < -0.04 ? "negative" : ""}`}>
        {acceleration >= 0 ? "+" : ""}{acceleration.toFixed(2)} <small>m/s²</small>
      </div>
    </div>
  );
}

interface LeverControlProps {
  label: string;
  value: number;
  max: number;
  step: number;
  display: string;
  disabled: boolean;
  onChange: (value: number) => void;
}

function LeverControl({ label, value, max, step, display, disabled, onChange }: LeverControlProps) {
  return (
    <div className="lever-control">
      <span className="lever-label">{label}</span>
      <button type="button" aria-label={`增加${label}`} disabled={disabled} onClick={() => onChange(Math.min(max, value + step))}>
        <ChevronUp size={15} />
      </button>
      <input
        aria-label={label}
        className="lever-range"
        type="range"
        min="0"
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{ "--level": `${(value / max) * 100}%` } as CSSProperties}
      />
      <button type="button" aria-label={`减少${label}`} disabled={disabled} onClick={() => onChange(Math.max(0, value - step))}>
        <ChevronDown size={15} />
      </button>
      <strong>{display}</strong>
    </div>
  );
}

export function App() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLElement>(null);
  const gameRef = useRef<TrainGame | null>(null);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [snapshot, setSnapshot] = useState<GameSnapshot>(INITIAL_SNAPSHOT);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [error, setError] = useState("");

  const pushNotice = useCallback((message: string, tone: NoticeTone = "info") => {
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    setNotice({ id: Date.now(), message, tone });
    noticeTimer.current = setTimeout(() => setNotice(null), 3400);
  }, []);

  useEffect(() => {
    if (!sceneRef.current) return;
    try {
      const game = new TrainGame(sceneRef.current, setSnapshot, pushNotice);
      gameRef.current = game;
      return () => {
        game.dispose();
        gameRef.current = null;
        if (noticeTimer.current) clearTimeout(noticeTimer.current);
      };
    } catch {
      setError("当前浏览器未能启动 3D 渲染，请开启硬件加速后重试。");
    }
  }, [pushNotice]);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await shellRef.current?.requestFullscreen();
    } catch {
      pushNotice("浏览器未允许全屏，仍可继续驾驶", "info");
    }
  };

  const controlsDisabled = !snapshot.started || snapshot.paused || snapshot.completed;
  const formatTime = (seconds: number) => `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;
  const stationDistance = snapshot.stationDistance >= 1000
    ? `${(snapshot.stationDistance / 1000).toFixed(1)} km`
    : `${Math.max(0, Math.round(snapshot.stationDistance))} m`;
  const grade = snapshot.score >= 95 ? "S" : snapshot.score >= 85 ? "A" : snapshot.score >= 70 ? "B" : "C";

  return (
    <main className="game-shell" ref={shellRef} aria-label="铁驭 3D 火车驾驶游戏">
      <div className="scene-container" ref={sceneRef} />
      <div className="windshield-vignette" aria-hidden="true" />
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark"><TrainFront size={22} strokeWidth={1.7} /></div>
          <div><strong>铁驭</strong><span>RAIL DRIVER / 01</span></div>
        </div>
        <div className="top-route">
          <span>沪西山线</span><i />
          <strong>K706 次</strong><i />
          <span>青石 — 云溪</span>
        </div>
        <div className="top-actions">
          <div className="weather"><CloudSun size={17} /><span>17:42<br /><small>薄雾 · 18°C</small></span></div>
          <button type="button" className="icon-button" aria-label="操作帮助" onClick={() => setHelpOpen(true)}><CircleHelp size={19} /></button>
          <button type="button" className="icon-button" aria-label="切换全屏" onClick={() => void toggleFullscreen()}><Expand size={18} /></button>
        </div>
      </header>

      {!snapshot.started && !error && (
        <section className="start-screen" aria-labelledby="game-title">
          <div className="start-content">
            <div className="ready-label"><span /> HXD3D · 0607 / 机车已就绪</div>
            <h1 id="game-title">铁驭<span>RAIL DRIVER</span></h1>
            <p className="start-lead">握住主控手柄，穿过沪西山谷。<br />这一次，钢轨的尽头由你抵达。</p>
            <button type="button" className="start-button" onClick={() => gameRef.current?.start()}>
              <Play size={20} fill="currentColor" />
              <span>启动机车<small>START SERVICE</small></span>
              <kbd>ENTER</kbd>
            </button>
            <div className="quick-keys" aria-label="基础操作">
              <span><kbd>W</kbd><kbd>S</kbd>牵引级位</span>
              <span><kbd>↑</kbd><kbd>↓</kbd>空气制动</span>
              <span><kbd>C</kbd>切换视角</span>
            </div>
          </div>
          <aside className="assignment-card">
            <div className="assignment-heading"><span>本次值乘</span><strong>K706</strong></div>
            <div className="assignment-route">
              <div><i /><span>青石<small>K117+000</small></span><time>17:42</time></div>
              <b />
              <div><i /><span>云溪<small>K121+040</small></span><time>终点</time></div>
            </div>
            <dl>
              <div><dt>里程</dt><dd>4.04 km</dd></div>
              <div><dt>最高限速</dt><dd>140 km/h</dd></div>
              <div><dt>任务</dt><dd>安全驾驶 · 对位停车</dd></div>
            </dl>
            <p><MapPin size={14} /> 在云溪站停车标 ±24 m 内停稳 2.5 秒</p>
          </aside>
          <div className="start-footnote">PROCEDURAL 3D · REAL-TIME PHYSICS · HEADPHONES RECOMMENDED</div>
        </section>
      )}

      {snapshot.started && !snapshot.completed && (
        <>
          <div className="running-meta">
            <div className="signal-status"><i /><span>绿灯<small>正线空闲</small></span></div>
            <div className="run-number"><span>HXD3D</span><strong>0607</strong></div>
            <div className="run-score"><span>安全评分</span><strong>{snapshot.score}</strong></div>
          </div>

          {(snapshot.overspeed || snapshot.emergency) && (
            <div className={`warning-banner ${snapshot.emergency ? "emergency" : ""}`} role="alert">
              <TriangleAlert size={18} />
              <span>{snapshot.emergency ? "紧急制动 / 保持至列车停稳" : `超速运行 / 限速 ${snapshot.limit} km/h`}</span>
            </div>
          )}

          <aside className="route-panel" aria-label="运行任务">
            <div className="panel-kicker"><span>运行任务</span><strong>{formatTime(snapshot.elapsed)}</strong></div>
            <div className="next-station">
              <MapPin size={18} />
              <div><small>下一停车站</small><strong>云溪站</strong></div>
              <b>{stationDistance}</b>
            </div>
            <div className="route-progress" aria-label={`行程完成 ${Math.round(snapshot.progress * 100)}%`}>
              <div className="station-labels"><span>青石</span><span>云溪</span></div>
              <div className="rail-line"><i className="origin" /><i className="destination" /><span style={{ left: `${snapshot.progress * 100}%` }}><TrainFront size={13} /></span></div>
            </div>
            <div className="limit-grid">
              <div><span className="limit-disc">{snapshot.limit}</span><p>当前限速<small>LIMIT NOW</small></p></div>
              <div><span className="limit-disc next">{snapshot.nextLimit}</span><p>{snapshot.nextLimitDistance > 0 ? `${Math.ceil(snapshot.nextLimitDistance)} m 后` : "终点区段"}<small>NEXT LIMIT</small></p></div>
            </div>
            <div className="braking-hint">
              <Gauge size={15} />
              <span>{snapshot.stationDistance < 500 ? "进站制动注意" : snapshot.nextLimit < snapshot.limit ? "前方降低限速" : "按限速运行"}</span>
              <small>{snapshot.stationDistance < 500 ? "提前减速，避免越过停车标" : "留意线路标志"}</small>
            </div>
            {Math.abs(snapshot.stationDistance) <= 24 && snapshot.stopHold > 0 && (
              <div className="stop-hold"><span>保持停稳 {snapshot.stopHold.toFixed(1)} / 2.5 s</span><i><b style={{ width: `${Math.min(100, snapshot.stopHold / 2.5 * 100)}%` }} /></i></div>
            )}
          </aside>

          <section className="control-deck" aria-label="机车驾驶台">
            <div className="speed-unit">
              <div className="deck-caption"><span>速度监控</span><small>VELOCITY</small></div>
              <Speedometer speed={snapshot.speed} acceleration={snapshot.acceleration} />
            </div>
            <div className="master-unit">
              <div className="deck-caption"><span>主控手柄</span><small>MASTER CONTROL</small></div>
              <div className="levers">
                <LeverControl label="牵引" value={snapshot.throttle} max={8} step={1} display={`N${snapshot.throttle}`} disabled={controlsDisabled} onChange={(value) => gameRef.current?.setThrottle(value)} />
                <LeverControl label="制动" value={snapshot.brake} max={100} step={12.5} display={`${snapshot.brake}%`} disabled={controlsDisabled} onChange={(value) => gameRef.current?.setBrake(value / 100)} />
              </div>
              <div className="lever-key-hints"><span><kbd>W</kbd> / <kbd>S</kbd></span><span><kbd>↑</kbd> / <kbd>↓</kbd></span></div>
            </div>
            <div className="action-unit">
              <div className="deck-caption"><span>司机操作</span><small>CAB CONTROLS</small></div>
              <div className="action-grid">
                <button type="button" className={snapshot.camera === "chase" ? "active" : ""} disabled={!snapshot.started || snapshot.completed} onClick={() => gameRef.current?.toggleCamera()} title="快捷键 C">
                  <Camera size={18} /><span>{snapshot.camera === "cab" ? "司机视角" : "车外视角"}</span><kbd>C</kbd>
                </button>
                <button type="button" disabled={controlsDisabled} onClick={() => gameRef.current?.horn()} title="快捷键 H">
                  <Megaphone size={18} /><span>鸣笛</span><kbd>H</kbd>
                </button>
                <button type="button" className={snapshot.lights ? "active" : ""} disabled={!snapshot.started || snapshot.completed} onClick={() => gameRef.current?.toggleLights()} title="快捷键 L">
                  <Lightbulb size={18} /><span>前照灯</span><kbd>L</kbd>
                </button>
                <button type="button" disabled={!snapshot.started || snapshot.completed} onClick={() => gameRef.current?.toggleMute()} title="快捷键 M">
                  {snapshot.muted ? <VolumeX size={18} /> : <Volume2 size={18} />}<span>{snapshot.muted ? "已静音" : "声音"}</span><kbd>M</kbd>
                </button>
                <button type="button" className={snapshot.paused ? "active" : ""} onClick={() => gameRef.current?.togglePause()} title="快捷键 P">
                  {snapshot.paused ? <Play size={18} /> : <Pause size={18} />}<span>{snapshot.paused ? "继续" : "暂停"}</span><kbd>P</kbd>
                </button>
              </div>
              <button type="button" className="emergency-button" disabled={controlsDisabled} onClick={() => gameRef.current?.applyEmergency()}>
                <TriangleAlert size={17} /><strong>紧急制动</strong><span>SPACE</span>
              </button>
            </div>
          </section>
        </>
      )}

      {snapshot.paused && !snapshot.completed && (
        <section className="modal-shade" role="dialog" aria-modal="true" aria-labelledby="pause-title">
          <div className="pause-card">
            <span className="modal-kicker">DRIVER'S CAB / STANDBY</span>
            <Pause size={30} />
            <h2 id="pause-title">列车已暂停</h2>
            <p>物理时钟与运行任务已停止。</p>
            <button type="button" className="primary-action" onClick={() => gameRef.current?.togglePause()}><Play size={17} />继续驾驶 <kbd>P</kbd></button>
            <button type="button" className="text-action" onClick={() => gameRef.current?.reset()}><RotateCcw size={15} />重新开始本次值乘</button>
          </div>
        </section>
      )}

      {snapshot.completed && (
        <section className="modal-shade completion-shade" role="dialog" aria-modal="true" aria-labelledby="complete-title">
          <div className="completion-card">
            <span className="modal-kicker">K706 / 云溪站 / 行程报告</span>
            <div className="completion-heading">
              <div><small>{snapshot.succeeded ? "SERVICE COMPLETE" : "SERVICE REVIEW"}</small><h2 id="complete-title">{snapshot.succeeded ? "值乘完成" : "越过停车点"}</h2><p>{snapshot.succeeded ? "列车已安全抵达云溪站。" : "提前施加制动，在停车标前将列车停稳。"}</p></div>
              <strong className="grade-badge">{grade}</strong>
            </div>
            <div className="report-grid">
              <div><span>安全评分</span><strong>{snapshot.score}<small>/ 100</small></strong></div>
              <div><span>运行时间</span><strong>{formatTime(snapshot.elapsed)}</strong></div>
              <div><span>停车误差</span><strong>{snapshot.stopError.toFixed(1)}<small> m</small></strong></div>
            </div>
            <div className="report-note"><TrainFront size={18} /><span>{snapshot.succeeded ? "平稳、准确、遵守限速，是每一位司机的准则。" : "提示：最后 500 m 将牵引归零，并根据速度逐步增加制动。"}</span></div>
            <button type="button" className="primary-action" onClick={() => gameRef.current?.start()}><RotateCcw size={17} />再次值乘 <kbd>ENTER</kbd></button>
          </div>
        </section>
      )}
      {helpOpen && (
        <section className="modal-shade help-shade" role="dialog" aria-modal="true" aria-labelledby="help-title" onClick={() => setHelpOpen(false)}>
          <div className="help-card" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="close-button" aria-label="关闭帮助" onClick={() => setHelpOpen(false)}><X size={20} /></button>
            <span className="modal-kicker">DRIVER'S HANDBOOK / 01</span>
            <h2 id="help-title">司机操作手册</h2>
            <p>牵引与制动相互独立。进站前先降低牵引，再平稳施加制动。</p>
            <div className="help-grid">
              <div><span><kbd>W</kbd><kbd>S</kbd></span><strong>牵引加级 / 减级</strong></div>
              <div><span><kbd>↑</kbd><kbd>↓</kbd></span><strong>缓解 / 施加制动</strong></div>
              <div><span><kbd>Space</kbd></span><strong>紧急制动</strong></div>
              <div><span><kbd>C</kbd></span><strong>司机 / 车外视角</strong></div>
              <div><span><kbd>H</kbd></span><strong>风笛鸣笛</strong></div>
              <div><span><kbd>L</kbd></span><strong>前照灯开关</strong></div>
              <div><span><kbd>M</kbd></span><strong>声音开关</strong></div>
              <div><span><kbd>P</kbd></span><strong>暂停 / 继续</strong></div>
            </div>
            <div className="help-tip"><MapPin size={16} /><span>终点云溪站设有 48 m 停车区，停稳并保持 2.5 秒即可完成值乘。超速与紧急制动会影响评分。</span></div>
          </div>
        </section>
      )}

      <div className="notice-region" aria-live="polite" aria-atomic="true">
        {notice && <div key={notice.id} className={`toast ${notice.tone}`}>{notice.tone === "warning" ? <TriangleAlert size={17} /> : notice.tone === "success" ? <TrainFront size={17} /> : <Gauge size={17} />}<span>{notice.message}</span></div>}
      </div>
      {error && <div className="fatal-error" role="alert"><TriangleAlert size={24} /><strong>无法启动机车</strong><p>{error}</p></div>}
    </main>
  );
}
