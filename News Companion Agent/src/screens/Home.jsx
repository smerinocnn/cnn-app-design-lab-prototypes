import { useState } from "react";
import { homeModel, interpret } from "../data.js";
import { Art } from "../components/Art.jsx";
import { Composer, Wordmark } from "../components/Chrome.jsx";

export function Home({ daypart, variant, profile, saved, onClearSaved, navigate }) {
  const model = homeModel(daypart, profile);
  const [asked, setAsked] = useState("");
  const [note, setNote] = useState("");
  const [phase, setPhase] = useState("root");

  const ask = (event) => {
    event.preventDefault();
    const result = interpret(asked, profile, daypart);
    setAsked("");
    if (!result) return;
    if (result.href) navigate(result.href);
    else setNote(result.reply);
  };

  return (
    <section className="pad" data-screen="home" data-daypart={daypart} data-variant={variant} key={`${daypart}-${variant}-${profile.household}`}>
      <Wordmark />
      {saved && (
        <div className="saved glass">
          <span>{saved.label}</span>
          <button onClick={onClearSaved}>Clear</button>
        </div>
      )}
      {variant === "conversation" && (
        <Conversation model={model} phase={phase} setPhase={setPhase} navigate={navigate} />
      )}
      {variant === "guided" && <Guided model={model} navigate={navigate} />}
      {variant === "briefing" && <Briefing model={model} navigate={navigate} />}
      {note && <p className="note glass">{note}</p>}
      <Composer value={asked} onChange={setAsked} onSubmit={ask} />
    </section>
  );
}

function Conversation({ model, phase, setPhase, navigate }) {
  const chips = phase === "more" ? model.reply.chips : model.chips;
  return (
    <>
      <div className="hero-copy">
        <p className="who">Concierge</p>
        <h1>{model.title}</h1>
        <p className="lede">{model.body}</p>
        <p className="place">{model.place}</p>
      </div>
      <div className="thread">
        {phase === "more" && (
          <div className="bubble agent">
            {model.reply.lines.map((line) => <span key={line}>{line}</span>)}
          </div>
        )}
      </div>
      <div className="spacer" />
      <div className="chips">
        {chips.map((chip) => (
          <button
            key={chip.id}
            className="chip glass"
            onClick={() => (chip.reply ? setPhase("more") : navigate(chip.href))}
          >
            {chip.label}
          </button>
        ))}
      </div>
    </>
  );
}

function Guided({ model, navigate }) {
  return (
    <>
      <div className="scroll">
        <div className="hero-copy compact">
          <p className="who">Concierge</p>
          <h1 style={{ fontSize: 28 }}>{model.title}</h1>
          <p className="lede">{model.body}</p>
        </div>
        <article className="hero glass">
          <Art motif={model.primary.motif} />
          <div className="hero-body">
            <p className={`kicker ${/essential|live/i.test(model.primary.kicker) ? "alert" : ""}`}>{model.primary.kicker}</p>
            <h2>{model.primary.headline}</h2>
            <p className="dek">{model.primary.dek}</p>
            <button className="primary" onClick={() => navigate(model.primary.href)}>{model.primary.action}</button>
          </div>
        </article>
        {model.link && <a className="text-link" href={model.link.href} onClick={(event) => { event.preventDefault(); navigate(model.link.href); }}>{model.link.label}</a>}
        <div className="chips">
          {model.chips.filter((chip) => !chip.reply && chip.href !== model.primary.href).slice(0, 3).map((chip) => (
            <button key={chip.id} className="chip glass" onClick={() => navigate(chip.href)}>{chip.label}</button>
          ))}
        </div>
      </div>
    </>
  );
}

function Briefing({ model, navigate }) {
  return (
    <>
      <p className="duration">{model.duration} · {model.place}</p>
      <div className="hero-copy compact">
        <h1 style={{ fontSize: 28 }}>{model.title}</h1>
      </div>
      <div className="scroll story-list">
        {model.rows.map((row) => (
          <div className="story-row" key={row.id}>
            <button className="main" onClick={() => navigate(row.href)}>
              <span className={`kicker ${row.tone}`}>{row.kicker}</span>
              <span className="story-title">{row.title}</span>
              <span className="meta">{row.meta}</span>
            </button>
            {row.holdHref && (
              <button className="hold glass" onClick={() => navigate(row.holdHref)}>Hold</button>
            )}
          </div>
        ))}
        {model.link && (
          <a className="text-link" href={model.link.href} onClick={(event) => { event.preventDefault(); navigate(model.link.href); }}>{model.link.label}</a>
        )}
      </div>
      <p className="note glass">{model.note}</p>
      <div className="stack">
        <button className="primary" onClick={() => navigate(model.primary.href)}>{model.primary.action}</button>
        <button className="ghost glass" onClick={() => navigate(model.holdHref)}>Hold for later</button>
      </div>
    </>
  );
}
