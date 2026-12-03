import { useEffect } from "react";
import {
  audioChapters,
  audioSeconds,
  clock,
  clockTotal,
  programs,
  stories,
  visibleTranscript,
} from "../data.js";
import { Art } from "../components/Art.jsx";
import { Scrubber, Top } from "../components/Chrome.jsx";
import { Icon } from "../icons.jsx";

export function AudioScreen({ profile, playback, onBack, navigate, playPiece, toggle, seek }) {
  const story = stories.shipping;
  const seconds = audioSeconds(profile);
  const active = playback.key === "audio:shipping";
  const progress = active ? playback.progress : 0;
  const chapters = audioChapters(profile);
  const lines = visibleTranscript(profile, progress);
  const playing = active && playback.playing;

  const togglePlay = () => {
    if (!active) playPiece({ key: "audio:shipping", href: "#/audio/shipping", title: story.headline, motif: "sea", seconds, muted: false });
    else toggle();
  };

  return (
    <section className="pad" data-screen="audio">
      <Top title="Audio briefing" onBack={onBack} />
      <div className="scroll">
        <Art motif="sea" className="player-art" />
        <p className="kicker alert" style={{ marginTop: 14 }}>Essential · {profile.household === "parent" ? "8 min" : "12 min"} · Sound</p>
        <h1 style={{ fontSize: 28, letterSpacing: "-0.03em", marginTop: 6 }}>{story.headline}</h1>
        <p className="dek">{story.dek}</p>
        <div className="transport">
          <button className="icon-btn glass play-main" aria-label={playing ? "Pause" : "Play"} onClick={togglePlay}>
            <Icon name={playing ? "pause" : "play"} size={28} />
          </button>
        </div>
        <Scrubber progress={progress} seconds={seconds} onSeek={(value) => (active ? seek(value) : playPiece({ key: "audio:shipping", href: "#/audio/shipping", title: story.headline, motif: "sea", seconds, muted: false }, value))} label="Briefing progress" />
        <div className="times"><span>{clock(progress, seconds)}</span><span>{clockTotal(seconds)}</span></div>
        <div className="chapters">
          {chapters.map((chapter) => {
            const horizon = profile.household === "parent" ? 0.62 : 1;
            const on = progress * horizon >= chapter.t;
            return (
              <button
                key={chapter.title}
                className={`chapter glass ${on ? "active" : ""}`}
                onClick={() => playPiece({ key: "audio:shipping", href: "#/audio/shipping", title: story.headline, motif: "sea", seconds, muted: false }, chapter.t / horizon)}
              >
                <span>{chapter.title}</span>
                <span>{clock(chapter.t / horizon, seconds)}</span>
              </button>
            );
          })}
        </div>
        <p className="group-label">Transcript</p>
        <div className="transcript">
          {lines.map((line) => <p key={line.t}>{line.text}</p>)}
        </div>
        <div className="actions">
          <button className="chip glass" onClick={() => navigate("#/article/shipping")}>Read the article</button>
          <button className="chip glass" onClick={() => navigate("#/video/shipping")}>Help me understand</button>
          <button className="chip glass" onClick={() => navigate("#/schedule/shipping")}>Hold for later</button>
        </div>
      </div>
    </section>
  );
}

export function ShortVideo({ storyId, playback, onBack, navigate, playPiece, toggle, seek, setMuted }) {
  const story = stories[storyId];
  const video = story?.video;
  const key = `video:${storyId}`;
  useEffect(() => {
    if (!video || !story) return;
    if (playback.key !== key) {
      playPiece({
        key,
        href: `#/video/${story.id}`,
        title: story.headline,
        motif: story.motif,
        seconds: video.seconds,
        muted: true,
      });
    }
  }, [key, story, video, playback.key, playPiece]);
  if (!video || !story) {
    return (
      <section className="pad" data-screen="video">
        <Top title="Short video" onBack={onBack} />
        <p className="lede">This story is a read in the prototype.</p>
        <button className="primary" onClick={() => navigate(`#/article/${storyId}`)}>Read it</button>
      </section>
    );
  }
  const active = playback.key === key;
  const progress = active ? playback.progress : 0;
  const index = Math.min(video.captions.length - 1, Math.floor(progress * video.captions.length));

  return (
    <section className="video-screen" data-screen="video">
      <Art motif={story.motif} />
      <div className="video-shade" />
      <div className="video-top">
        <button className="icon-btn glass" aria-label="Back" onClick={onBack}><Icon name="back" /></button>
        <button
          className={`icon-btn glass ${active && !playback.muted ? "on" : ""}`}
          aria-label={active && !playback.muted ? "Turn sound off" : "Turn sound on"}
          aria-pressed={active && !playback.muted}
          onClick={() => setMuted(active && !playback.muted)}
        >
          <Icon name={active && !playback.muted ? "sound" : "mute"} />
        </button>
      </div>
      <div className="video-side">
        <button className="icon-btn glass" aria-label="Read the article" onClick={() => navigate(`#/article/${story.id}`)}><Icon name="article" /></button>
        <button className="icon-btn glass" aria-label="Hold for later" onClick={() => navigate(`#/schedule/${story.id}`)}><Icon name="clock" /></button>
      </div>
      <div className="video-bottom">
        <button className="caption glass" onClick={toggle} aria-label={playback.playing ? "Pause" : "Play"}>
          {story.video.captions[index]}
        </button>
        <p className="kicker sound-tag">Short video · {story.video.length} · {active && !playback.muted ? "Sound on" : "Sound off"}</p>
        <h1>{story.headline}</h1>
        <Scrubber progress={progress} seconds={story.video.seconds} onSeek={seek} label="Video progress" />
        <div className="actions">
          <button className="chip glass" onClick={() => navigate("#/graphic/shipping")}>See the deeper picture</button>
        </div>
      </div>
    </section>
  );
}

export function Article({ storyId, onBack, navigate }) {
  const story = stories[storyId] || stories.shipping;
  return (
    <section className="pad" data-screen="article">
      <Top title="Article" onBack={onBack} />
      <div className="scroll article">
        <p className="kicker">{story.id === "shipping" && <span className="alert">Essential · </span>}{story.kicker} · {story.read} read</p>
        <h1>{story.headline}</h1>
        <p className="dek">{story.dek}</p>
        <p className="byline">Length and format shown before you opened this.</p>
        <p className="group-label">Key things to know</p>
        <ul className="bullets">
          {story.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
        </ul>
        <div className="prose">
          {story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <p className="foot">Headlines from CNN's homepage on December 1, 2026. This briefing is a short retelling, not the full article.</p>
        <p className="group-label">Continue</p>
        <div className="actions">
          {story.audio && <button className="chip glass" onClick={() => navigate("#/audio/shipping")}>Play the briefing</button>}
          {story.video && <button className="chip glass" onClick={() => navigate(`#/video/${story.id}`)}>Short video</button>}
          {story.facts.length > 0 && <button className="chip glass" onClick={() => navigate("#/graphic/shipping")}>Infographic</button>}
          <button className="chip glass" onClick={() => navigate(`#/schedule/${story.id}`)}>Hold for later</button>
        </div>
      </div>
    </section>
  );
}

export function Infographic({ onBack, navigate }) {
  const story = stories.shipping;
  return (
    <section className="pad" data-screen="graphic">
      <Top title="Deep dive" onBack={onBack} />
      <div className="scroll">
        <p className="kicker">Infographic · 3 min</p>
        <div className="facts-head">
          <h1>Why this rain is more dangerous on a burn scar</h1>
          <p className="dek">Four figures from this morning's flood story. The point is the ground under the rain, not the volume.</p>
        </div>
        <ol className="facts">
          {story.facts.map((fact) => (
            <li className="fact glass" key={fact.value}>
              <div className="fact-n">{fact.value}<small>{fact.unit}</small></div>
              <strong>{fact.label}</strong>
              <p>{fact.detail}</p>
            </li>
          ))}
        </ol>
        <p className="foot">Figures are taken from CNN's homepage reporting on December 1, 2026.</p>
        <div className="actions">
          <button className="chip glass" onClick={() => navigate("#/video/shipping")}>Watch the short video</button>
          <button className="chip glass" onClick={() => navigate("#/watch/lane-explainer")}>Watch the longer piece</button>
          <button className="chip glass" onClick={() => navigate("#/article/shipping")}>Read the article</button>
          <button className="chip glass" onClick={() => navigate("#/schedule/shipping")}>Hold for later</button>
        </div>
      </div>
    </section>
  );
}

export function Longform({ programId, profile, playback, onBack, navigate, playPiece, toggle, seek, setMuted }) {
  const program = programs[programId];
  if (!program || program.kind === "Live") {
    return (
      <section className="pad" data-screen="watch">
        <Top title="Video" onBack={onBack} />
        <p className="lede">That piece is not in this prototype.</p>
      </section>
    );
  }
  const key = `watch:${program.id}`;
  const active = playback.key === key;
  const progress = active ? playback.progress : 0;
  const playing = active && playback.playing;
  const soundOn = active && !playback.muted;

  const start = (at = 0) => {
    playPiece({
      key,
      href: `#/watch/${program.id}`,
      title: program.title,
      motif: program.motif,
      seconds: program.seconds,
      muted: true,
    }, at);
  };

  return (
    <section className="pad" data-screen="watch">
      <Top
        title={program.kind}
        onBack={onBack}
        right={
          <button className={`icon-btn glass ${soundOn ? "on" : ""}`} aria-label={soundOn ? "Turn sound off" : "Turn sound on"} onClick={() => setMuted(soundOn)}>
            <Icon name={soundOn ? "sound" : "mute"} />
          </button>
        }
      />
      <div className="scroll">
        <p className="kicker">{program.show}{program.episode ? ` · ${program.episode}` : ""} · {program.minutes} min</p>
        <h1 style={{ fontSize: 30, letterSpacing: "-0.03em", marginTop: 6 }}>{program.title}</h1>
        <p className="dek">{program.why}</p>
        <div className="stage-art">
          <Art motif={program.motif} />
          <div className="overlay-controls">
            <button className="icon-btn glass" aria-label="Back 10 seconds" onClick={() => seek(progress - 10 / program.seconds)}><span style={{ fontSize: 12 }}>10</span></button>
            <button className="icon-btn glass play-main" aria-label={playing ? "Pause" : "Play"} onClick={() => (active ? toggle() : start(0))}>
              <Icon name={playing ? "pause" : "play"} size={28} />
            </button>
            <button className="icon-btn glass" aria-label="Forward 10 seconds" onClick={() => seek(progress + 10 / program.seconds)}><span style={{ fontSize: 12 }}>10</span></button>
          </div>
          {<div className="caption-float glass">{program.caption}</div>}
        </div>
        <Scrubber progress={progress} seconds={program.seconds} onSeek={(value) => (active ? seek(value) : start(value))} label="Video progress" />
        <div className="times">
          <span>{clock(progress, program.seconds)}</span>
          <span>{program.minutes}:00</span>
        </div>
        <p className="meta" style={{ marginTop: 8 }}>{soundOn ? "Sound on" : "Sound off · captions on"} · {profile.household === "parent" ? "Sized for a quiet house" : "Sized for an open evening"}</p>
        <div className="actions">
          <button className="chip glass" onClick={() => navigate("#/article/shipping")}>From this morning</button>
          <button className="chip glass" onClick={() => navigate("#/schedule/shipping")}>Send or hold</button>
          <button className="chip glass" onClick={() => navigate("#/live/international")}>Live channel</button>
        </div>
      </div>
    </section>
  );
}

export function LiveScreen({ playback, onBack, navigate, playPiece, toggle, setMuted }) {
  const live = programs.international;
  const active = playback.key === "live:recap";
  const playing = active && playback.playing;
  const soundOn = active && !playback.muted;

  const recap = () => {
    if (active) toggle();
    else {
      playPiece({
        key: "live:recap",
        href: "#/live/international",
        title: "What you missed",
        motif: "live",
        seconds: live.recapSeconds,
        muted: true,
      });
    }
  };

  return (
    <section className="pad" data-screen="live">
      <Top
        title="Live"
        onBack={onBack}
        right={
          <button className={`icon-btn glass ${soundOn ? "on" : ""}`} aria-label={soundOn ? "Turn sound off" : "Listen"} onClick={() => setMuted(soundOn)}>
            <Icon name={soundOn ? "sound" : "mute"} />
          </button>
        }
      />
      <div className="scroll">
        <p className="kicker alert">Live · Joined in progress</p>
        <h1 style={{ fontSize: 30, letterSpacing: "-0.03em", marginTop: 6 }}>{live.title}</h1>
        <p className="dek">{live.why}</p>
        <p className="place">On air {live.elapsed}</p>
        <div className="stage-art" style={{ minHeight: 240 }}>
          <Art motif="live" />
          <div className="caption-float glass">{playing ? live.caption : live.now}</div>
        </div>
        <article className="note glass" style={{ marginTop: 14 }}>
          <p className="kicker alert">What you missed</p>
          <p style={{ marginTop: 6 }}>Four minutes on the last hour, so arriving late still orients you.</p>
          <button className="primary" style={{ marginTop: 12 }} onClick={recap}>{playing ? "Pause recap" : "Play the 4 min recap"}</button>
          {active && (
            <p className="meta" style={{ marginTop: 8 }}>{clock(playback.progress, live.recapSeconds)} / 4:00 · {soundOn ? "Sound on" : "Sound off"}</p>
          )}
        </article>
        <div className="actions">
          <button className="chip glass" onClick={() => navigate("#/article/shipping")}>The related story</button>
          <button className="chip glass" onClick={() => navigate("#/watch/lane-explainer")}>A longer piece</button>
        </div>
      </div>
    </section>
  );
}
