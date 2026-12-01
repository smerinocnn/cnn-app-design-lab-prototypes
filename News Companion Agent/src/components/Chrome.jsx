import { Art } from "./Art.jsx";
import { Icon, Mark } from "../icons.jsx";

export function StatusBar({ time = "9:41" }) {
  return (
    <div className="status">
      <span>{time}</span>
      <span className="status-icons" aria-hidden="true">
        <svg width="17" height="12" viewBox="0 0 17 12"><rect x="0" y="7" width="3" height="5" rx="0.5" fill="currentColor"/><rect x="4.5" y="5" width="3" height="7" rx="0.5" fill="currentColor"/><rect x="9" y="2.5" width="3" height="9.5" rx="0.5" fill="currentColor"/><rect x="13.5" y="0" width="3" height="12" rx="0.5" fill="currentColor"/></svg>
        <svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 2.2C10.4 2.2 12.5 3.1 14.1 4.6L15.2 3.5C13.3 1.7 10.8.6 8 .6S2.7 1.7.8 3.5L1.9 4.6C3.5 3.1 5.6 2.2 8 2.2Zm0 3.2c1.4 0 2.6.5 3.6 1.4l1.1-1.1C11.4 4.6 9.8 4 8 4s-3.4.6-4.7 1.7l1.1 1.1C5.4 5.9 6.6 5.4 8 5.4Zm0 3.1a1.35 1.35 0 1 0 0 2.7 1.35 1.35 0 0 0 0-2.7Z" fill="currentColor"/></svg>
        <svg width="25" height="12" viewBox="0 0 25 12"><rect x="0.5" y="0.5" width="21" height="11" rx="2.5" stroke="currentColor" fill="none"/><rect x="2" y="2" width="15" height="8" rx="1.2" fill="currentColor"/><path d="M23 4.2v3.6c.8-.3 1.3-1 1.3-1.8s-.5-1.5-1.3-1.8Z" fill="currentColor"/></svg>
      </span>
    </div>
  );
}

export function Scrubber({ progress, seconds, onSeek, label }) {
  const pct = `${Math.max(0, Math.min(1, progress)) * 100}%`;
  return (
    <div
      className="scrub"
      role="slider"
      tabIndex={0}
      aria-label={label || "Progress"}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        onSeek((event.clientX - rect.left) / rect.width);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") onSeek(progress + 0.05);
        if (event.key === "ArrowLeft") onSeek(progress - 0.05);
      }}
    >
      <i><b style={{ width: pct }} /></i>
    </div>
  );
}

export function MiniPlayer({ playback, onOpen, onToggle, onClose }) {
  return (
    <div className="mini glass">
      <Art motif={playback.motif} />
      <button className="jump" onClick={onOpen}>
        <p>{playback.title}</p>
        <span>{playback.muted ? "Sound off" : playback.playing ? "Playing" : "Paused"}</span>
      </button>
      <button className="icon-btn" aria-label={playback.playing ? "Pause" : "Play"} onClick={onToggle}>
        <Icon name={playback.playing ? "pause" : "play"} />
      </button>
      <button className="icon-btn" aria-label="Close player" onClick={onClose}>
        <Icon name="close" size={18} />
      </button>
    </div>
  );
}

export function BackButton({ onClick }) {
  return (
    <button className="icon-btn glass" aria-label="Back" onClick={onClick}>
      <Icon name="back" />
    </button>
  );
}

export function Top({ title, onBack, right }) {
  return (
    <header className="nav">
      <BackButton onClick={onBack} />
      <h1 className="nav-title">{title}</h1>
      <span className="nav-side">{right}</span>
    </header>
  );
}

export function Wordmark() {
  return (
    <div className="topbar">
      <Mark />
      <span className="eyebrow">Concierge</span>
    </div>
  );
}

export function Composer({ value, onChange, onSubmit }) {
  return (
    <form className="composer glass" onSubmit={onSubmit}>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Ask for a story, a time, or a format"
        aria-label="Ask the concierge"
      />
      <button className={value.trim() ? "send ready" : "send"} aria-label="Send" disabled={!value.trim()}>
        <Icon name="up" size={18} />
      </button>
    </form>
  );
}
