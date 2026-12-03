import { useCallback, useEffect, useState } from "react";
import {
  STORAGE_PROFILE,
  STORAGE_SAVED,
  defaultProfile,
  formatOptions,
  loadProfile,
  loadSaved,
} from "./data.js";
import { StatusBar, MiniPlayer } from "./components/Chrome.jsx";
import { TabBar } from "./components/TabBar.jsx";
import { Onboarding } from "./screens/Onboarding.jsx";
import { Home } from "./screens/Home.jsx";
import { TodayFeed, VideoTab, YouTab } from "./screens/Shell.jsx";
import { Article, AudioScreen, Infographic, LiveScreen, Longform, ShortVideo } from "./screens/Players.jsx";
import { Schedule } from "./screens/Schedule.jsx";

const emptyPlayback = {
  key: null,
  href: null,
  title: "",
  motif: "sea",
  seconds: 0,
  progress: 0,
  playing: false,
  muted: true,
  rate: 0.01,
};

const times = { morning: "7:12", later: "12:41", evening: "9:06" };

function parseRoute(hash) {
  const parts = (hash || "").replace(/^#/, "").split("/").filter(Boolean);
  if (parts[0] === "onboarding") return { name: "onboarding", step: Number(parts[1] || 0) };
  if (parts[0] === "morning" || parts[0] === "later" || parts[0] === "evening") {
    const variant = ["conversation", "guided", "briefing"].includes(parts[1]) ? parts[1] : "conversation";
    return { name: "home", daypart: parts[0], variant };
  }
  if (parts[0] === "audio") return { name: "audio", id: parts[1] || "shipping" };
  if (parts[0] === "video") return { name: "video", id: parts[1] || "shipping" };
  if (parts[0] === "article") return { name: "article", id: parts[1] || "shipping" };
  if (parts[0] === "graphic") return { name: "graphic", id: "shipping" };
  if (parts[0] === "watch") return { name: "watch", id: parts[1] || "harbor" };
  if (parts[0] === "live") return { name: "live", id: "international" };
  if (parts[0] === "schedule") return { name: "schedule", id: parts[1] || "shipping", daypart: null };
  if (parts[0] === "app" && parts[1] === "video") return { name: "video-tab" };
  if (parts[0] === "app" && parts[1] === "you") return { name: "you" };
  if (parts[0] === "app") return { name: "today" };
  return { name: "today" };
}

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash || "#/app/today");
  useEffect(() => {
    const onChange = () => setHash(window.location.hash || "#/app/today");
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return hash;
}

export function App() {
  const hash = useHash();
  const route = parseRoute(hash);
  const [profile, setProfile] = useState(loadProfile);
  const [saved, setSaved] = useState(loadSaved);
  const [lens, setLens] = useState({ daypart: "morning", variant: "conversation" });
  const [playback, setPlayback] = useState(emptyPlayback);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    localStorage.setItem(STORAGE_PROFILE, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    if (saved) localStorage.setItem(STORAGE_SAVED, JSON.stringify(saved));
    else localStorage.removeItem(STORAGE_SAVED);
  }, [saved]);

  useEffect(() => {
    if (route.name === "home") setLens({ daypart: route.daypart, variant: route.variant });
  }, [route.name, route.daypart, route.variant]);

  useEffect(() => {
    if (!playback.playing) return undefined;
    const id = window.setInterval(() => {
      setPlayback((current) => {
        if (!current.playing) return current;
        const next = current.progress + current.rate;
        if (next >= 1) return { ...current, progress: 1, playing: false };
        return { ...current, progress: next };
      });
    }, 200);
    return () => window.clearInterval(id);
  }, [playback.playing, playback.key]);

  useEffect(() => {
    const fit = () => {
      const next = Math.min(1, (window.innerWidth - 28) / 720, (window.innerHeight - 28) / 852);
      setScale(next);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const navigate = useCallback((href) => {
    const next = href.startsWith("#") ? href : `#${href}`;
    if (window.location.hash !== next) window.location.hash = next;
  }, []);

  const homeHref = `#/${lens.daypart}/${lens.variant}`;

  const back = useCallback(() => {
    const before = window.location.hash;
    window.history.back();
    window.setTimeout(() => {
      if (window.location.hash === before) navigate(homeHref);
    }, 80);
  }, [homeHref, navigate]);

  const playPiece = useCallback((piece, at) => {
    setPlayback((prev) => {
      const simulated = Math.min(42, Math.max(16, piece.seconds / 18));
      const rate = 0.2 / simulated;
      const hasAt = typeof at === "number" && !Number.isNaN(at);
      let progress = 0;
      if (hasAt) progress = Math.min(0.999, Math.max(0, at));
      else if (prev.key === piece.key) progress = prev.progress >= 1 ? 0 : prev.progress;
      return {
        key: piece.key,
        href: piece.href,
        title: piece.title,
        motif: piece.motif,
        seconds: piece.seconds,
        muted: piece.muted ?? false,
        rate,
        progress,
        playing: true,
      };
    });
  }, []);

  const toggle = useCallback(() => {
    setPlayback((current) => {
      if (!current.key) return current;
      if (current.progress >= 1) return { ...current, progress: 0, playing: true };
      return { ...current, playing: !current.playing };
    });
  }, []);

  const seek = useCallback((value) => {
    setPlayback((current) => {
      if (!current.key) return current;
      return { ...current, progress: Math.min(1, Math.max(0, value)) };
    });
  }, []);

  const setMuted = useCallback((muted) => {
    setPlayback((current) => ({ ...current, muted: Boolean(muted) }));
  }, []);

  const clearPlayback = useCallback(() => setPlayback(emptyPlayback), []);

  const openLens = (next) => {
    const daypart = next.daypart || (route.name === "home" ? route.daypart : lens.daypart);
    const variant = next.variant || (route.name === "home" ? route.variant : lens.variant);
    setLens({ daypart, variant });
    navigate(`#/${daypart}/${variant}`);
  };

  const replay = () => {
    const fresh = { ...defaultProfile, formats: { ...defaultProfile.formats } };
    setProfile(fresh);
    setSaved(null);
    navigate("#/onboarding");
  };

  const showMini = Boolean(playback.key) && playback.href !== hash && route.name !== "schedule" && (playback.progress > 0 || playback.playing);
  const time = route.name === "today" ? "9:41" : times[route.name === "home" ? route.daypart : lens.daypart] || "9:41";
  const showTabs = ["today", "video-tab", "you", "home", "onboarding"].includes(route.name);
  const tab = route.name === "today" ? "today" : route.name === "video-tab" ? "video" : route.name === "you" ? "you" : "search";
  const openSearch = () => {
    if (!profile.onboarded) navigate("#/onboarding");
    else navigate(`#/${lens.daypart}/${lens.variant}`);
  };

  let screen = null;
  if (route.name === "onboarding") {
    screen = (
      <Onboarding
        step={Math.min(3, Math.max(0, route.step || 0))}
        profile={profile}
        onProfile={setProfile}
        onBack={() => navigate(`#/onboarding/${Math.max(0, (route.step || 0) - 1)}`)}
        onSkip={() => {
          setProfile({ ...profile, onboarded: true });
          navigate("#/morning/conversation");
        }}
        onContinue={() => {
          const step = route.step || 0;
          if (step < 3) navigate(`#/onboarding/${step + 1}`);
          else {
            setProfile({ ...profile, onboarded: true });
            navigate("#/morning/conversation");
          }
        }}
      />
    );
  } else if (route.name === "today") {
    screen = <TodayFeed navigate={navigate} />;
  } else if (route.name === "video-tab") {
    screen = <VideoTab navigate={navigate} />;
  } else if (route.name === "you") {
    screen = <YouTab profile={profile} />;
  } else if (route.name === "home" || route.name === "schedule") {
    screen = (
      <Home
        key={`${(route.name === "home" ? route.daypart : lens.daypart)}-${route.name === "home" ? route.variant : lens.variant}-${profile.household}-${profile.formats.morning}`}
        daypart={route.name === "home" ? route.daypart : lens.daypart}
        variant={route.name === "home" ? route.variant : lens.variant}
        profile={profile}
        saved={saved}
        onClearSaved={() => setSaved(null)}
        navigate={navigate}
      />
    );
  } else if (route.name === "audio") {
    screen = <AudioScreen profile={profile} playback={playback} onBack={back} navigate={navigate} playPiece={playPiece} toggle={toggle} seek={seek} />;
  } else if (route.name === "video") {
    screen = <ShortVideo storyId={route.id} playback={playback} onBack={back} navigate={navigate} playPiece={playPiece} toggle={toggle} seek={seek} setMuted={setMuted} />;
  } else if (route.name === "article") {
    screen = <Article storyId={route.id} onBack={back} navigate={navigate} />;
  } else if (route.name === "graphic") {
    screen = <Infographic onBack={back} navigate={navigate} />;
  } else if (route.name === "watch") {
    screen = <Longform programId={route.id} profile={profile} playback={playback} onBack={back} navigate={navigate} playPiece={playPiece} toggle={toggle} seek={seek} setMuted={setMuted} />;
  } else if (route.name === "live") {
    screen = <LiveScreen playback={playback} onBack={back} navigate={navigate} playPiece={playPiece} toggle={toggle} setMuted={setMuted} />;
  }

  return (
    <div className="viewport">
      <div className="stage" style={{ transform: `scale(${scale})` }}>
        <aside className="rail">
          <p className="rail-kicker">Prototype controls</p>
          <h1>World News Concierge</h1>
          <p className="rail-note">Headlines are from CNN's homepage on December 1, 2026. The briefing is a short retelling. Calendar and device actions stay inside this prototype.</p>
          <fieldset>
            <legend>Time of day</legend>
            <div className="seg">
              {["morning", "later", "evening"].map((daypart) => (
                <button key={daypart} aria-pressed={lens.daypart === daypart} onClick={() => openLens({ daypart })}>
                  {daypart === "later" ? "Later" : daypart[0].toUpperCase() + daypart.slice(1)}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Surface</legend>
            <div className="seg">
              {["conversation", "guided", "briefing"].map((variant) => (
                <button key={variant} aria-pressed={lens.variant === variant} onClick={() => openLens({ variant })}>
                  {variant[0].toUpperCase() + variant.slice(1)}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Household</legend>
            <div className="seg">
              {[["solo", "Solo"], ["parent", "Parent"]].map(([id, label]) => (
                <button key={id} aria-pressed={profile.household === id} onClick={() => setProfile({ ...profile, household: id })}>
                  {label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Formats</legend>
            {[["morning", "Morning"], ["understand", "Understand"], ["deep", "Deep dive"]].map(([key, label]) => (
              <label className="format-row" key={key}>
                {label}
                <select
                  aria-label={label}
                  value={profile.formats[key]}
                  onChange={(event) => setProfile({ ...profile, formats: { ...profile.formats, [key]: event.target.value } })}
                >
                  {formatOptions[key].map((option) => (
                    <option key={option.id} value={option.id}>{option.label}</option>
                  ))}
                </select>
              </label>
            ))}
          </fieldset>
          <button className="rail-reset" onClick={replay}>Replay onboarding</button>
        </aside>
        <div className="bezel" data-mini={showMini ? "true" : "false"} data-tabs={showTabs ? "true" : "false"}>
          <StatusBar time={time} />
          <div className="screen" key={route.name === "schedule" ? "schedule-under" : hash}>
            {screen}
          </div>
          {route.name === "schedule" && (
            <Schedule
              key={route.id}
              storyId={route.id}
              profile={profile}
              onSave={setSaved}
              onClose={() => navigate(homeHref)}
            />
          )}
          {showTabs && (
            <TabBar
              tab={tab}
              onToday={() => navigate("#/app/today")}
              onVideo={() => navigate("#/app/video")}
              onYou={() => navigate("#/app/you")}
              onSearch={openSearch}
            />
          )}
          {showMini && (
            <MiniPlayer
              playback={playback}
              onOpen={() => navigate(playback.href)}
              onToggle={toggle}
              onClose={clearPlayback}
            />
          )}
          <div className="home-ind" />
        </div>
      </div>
    </div>
  );
}
