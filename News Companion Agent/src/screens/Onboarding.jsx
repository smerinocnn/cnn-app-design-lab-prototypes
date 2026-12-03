import { cities, formatOptions } from "../data.js";
import { Mark } from "../icons.jsx";

export function Onboarding({ step, profile, onProfile, onContinue, onSkip, onBack }) {
  return (
    <section className="pad" data-screen="onboarding">
      <div className="topbar">
        <Mark />
        {step > 0 ? (
          <button className="skip" onClick={onBack}>Back</button>
        ) : (
          <span />
        )}
      </div>
      <div className="dots" aria-hidden="true">
        {[0, 1, 2, 3].map((dot) => <i key={dot} className={dot === step ? "on" : ""} />)}
      </div>
      <div className="scroll">
        {step === 0 && <Welcome />}
        {step === 1 && <Place profile={profile} onProfile={onProfile} />}
        {step === 2 && <Household profile={profile} onProfile={onProfile} />}
        {step === 3 && <Formats profile={profile} onProfile={onProfile} />}
      </div>
      <div className="onboard-actions">
        <button className="primary full" onClick={onContinue}>
          {step === 0 ? "Begin" : step === 3 ? "See this morning" : "Continue"}
        </button>
        {step === 0 && (
          <button className="skip" onClick={onSkip}>Skip for now</button>
        )}
      </div>
    </section>
  );
}

function Welcome() {
  return (
    <div className="hero-copy" style={{ marginTop: 28 }}>
      <p className="who">Concierge</p>
      <h1>A concierge for the day.</h1>
      <p className="lede">Not another feed. A short morning, a deeper look when you want it, and something to lean back into at night.</p>
    </div>
  );
}

function Place({ profile, onProfile }) {
  return (
    <div>
      <h1 className="facts-head" style={{ fontSize: 32, letterSpacing: "-0.03em" }}>Where should this meet you?</h1>
      <p className="lede">City and time zone shape what morning and tonight mean.</p>
      <div className="option-list">
        {cities.map((city) => (
          <button
            key={city.id}
            className="option glass"
            aria-pressed={profile.city === city.id}
            onClick={() => onProfile({ ...profile, city: city.id })}
          >
            <strong>{city.name}</strong>
            <span>{city.tz}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Household({ profile, onProfile }) {
  const options = [
    { id: "solo", title: "Solo professional", body: "Mornings can run a little longer. Evenings are yours." },
    { id: "parent", title: "Parent", body: "Mornings stay short. Evenings wait until the house is quiet." },
  ];
  return (
    <div>
      <h1 style={{ fontSize: 32, letterSpacing: "-0.03em" }}>Who is the day for?</h1>
      <p className="lede">This changes length and timing. It does not hide the essential story.</p>
      <div className="option-list">
        {options.map((option) => (
          <button
            key={option.id}
            className="option glass"
            aria-pressed={profile.household === option.id}
            onClick={() => onProfile({ ...profile, household: option.id })}
          >
            <strong>{option.title}</strong>
            <span>{option.body}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Formats({ profile, onProfile }) {
  const setFormat = (key, id) => onProfile({ ...profile, formats: { ...profile.formats, [key]: id } });
  const groups = [
    ["morning", "Morning catch-up"],
    ["understand", "Help me understand"],
    ["deep", "Deep dive"],
  ];
  return (
    <div>
      <h1 style={{ fontSize: 32, letterSpacing: "-0.03em" }}>How do you want it?</h1>
      <p className="lede">A format for each part of the day. You can change this later from the controls beside the phone.</p>
      {groups.map(([key, label]) => (
        <div className="format-block" key={key}>
          <p className="group-label">{label}</p>
          <div className="choices">
            {formatOptions[key].map((option) => (
              <button
                key={option.id}
                className="choice glass"
                aria-pressed={profile.formats[key] === option.id}
                onClick={() => setFormat(key, option.id)}
                style={profile.formats[key] === option.id ? { background: "#fff", color: "#111" } : undefined}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
