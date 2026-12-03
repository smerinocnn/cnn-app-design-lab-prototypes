import { useState } from "react";
import { stories } from "../data.js";
import { Art } from "../components/Art.jsx";
import { Icon } from "../icons.jsx";

const feed = [
  { story: stories.shipping, who: "CNN", when: "Live" },
  { story: stories.banks, who: "CNN", when: "Today" },
  { story: stories.ceasefire, who: "CNN", when: "Updated now" },
];

export function TodayFeed({ navigate }) {
  const [muted, setMuted] = useState(true);
  return (
    <section className="feed" data-screen="today">
      <div className="feed-scroll">
        {feed.map(({ story, who, when }, index) => (
          <article className="feed-card" key={story.id}>
            <Art motif={story.motif} />
            <div className="feed-shade" />
            {index === 0 && <h1 className="feed-today">Today</h1>}
            <div className="feed-copy">
              <p className="feed-by">
                <span className="avatar" aria-hidden="true">{who[0]}</span>
                <strong>{who}</strong>
                <span>{when}</span>
              </p>
              <h2>{story.headline}</h2>
              <p>{story.dek}</p>
            </div>
            <button
              className="feed-mute"
              aria-label={muted ? "Unmute" : "Mute"}
              aria-pressed={!muted}
              onClick={() => setMuted((value) => !value)}
            >
              <Icon name={muted ? "mute" : "sound"} size={18} />
            </button>
            <button className="feed-hit" aria-label={`Open ${story.headline}`} onClick={() => navigate(story.video ? `#/video/${story.id}` : `#/article/${story.id}`)} />
          </article>
        ))}
      </div>
    </section>
  );
}

export function VideoTab({ navigate }) {
  return (
    <section className="pad shell-page" data-screen="video-tab">
      <h1 className="shell-title">Video</h1>
      <div className="scroll">
        <ul className="queue">
          {feed.map(({ story, when }) => (
            <li key={story.id}>
              <button onClick={() => navigate(story.video ? `#/video/${story.id}` : `#/article/${story.id}`)}>
                <Art motif={story.motif} />
                <span>
                  <strong>{story.headline}</strong>
                  <em>{story.kicker} · {when}</em>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function YouTab({ profile }) {
  const city = profile.city.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
  return (
    <section className="pad shell-page" data-screen="you">
      <h1 className="shell-title">Your CNN</h1>
      <div className="scroll">
        <p className="lede">Signed in for this prototype as a {profile.household === "parent" ? "parent" : "solo"} reader in {city}.</p>
        <ul className="you-list">
          <li><span>Morning</span><strong>{label(profile.formats.morning)}</strong></li>
          <li><span>Understand</span><strong>{label(profile.formats.understand)}</strong></li>
          <li><span>Deep dive</span><strong>{label(profile.formats.deep)}</strong></li>
        </ul>
      </div>
    </section>
  );
}

function label(id) {
  return id.replace("-", " ");
}
