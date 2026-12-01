import { useState } from "react";
import { slotsFor, stories } from "../data.js";
import { Icon } from "../icons.jsx";

const modes = [
  { id: "tonight", group: "Snooze", label: "Tonight, 9:00 pm", detail: "Snoozed until tonight at 9:00." },
  { id: "tomorrow", group: "Snooze", label: "Tomorrow morning", detail: "Snoozed until tomorrow morning." },
];

export function Schedule({ storyId, profile, onClose, onSave }) {
  const story = stories[storyId] || stories.shipping;
  const slots = slotsFor(profile);
  const [done, setDone] = useState(null);

  const choose = (item) => {
    const saved = {
      storyId: story.id,
      label: `${item.detail.replace(/\.$/, "")} · ${story.headline}`,
      detail: item.detail,
    };
    onSave(saved);
    setDone(saved);
  };

  return (
    <div className="sheet-wrap" data-screen="schedule">
      <button className="scrim" aria-label="Dismiss" onClick={onClose} />
      <div className="sheet glass">
        <div className="grab" />
        {done ? (
          <>
            <div className="confirm-mark glass" aria-hidden="true"><Icon name="check" /></div>
            <h1>Held.</h1>
            <p className="lede">{done.detail}</p>
            <p className="dek">{story.headline}</p>
            <p className="foot">Simulated for this prototype. Nothing was added to a real calendar or device.</p>
            <button className="primary full" onClick={onClose}>Done</button>
          </>
        ) : (
          <>
            <p className="kicker">Hold this for later</p>
            <h1>{story.headline}</h1>
            <p className="group-label">Snooze</p>
            <div className="choices">
              {modes.map((mode) => (
                <button key={mode.id} className="choice glass" onClick={() => choose(mode)}>{mode.label}</button>
              ))}
            </div>
            <p className="group-label">Block 20 minutes</p>
            <div className="slots">
              {slots.map((slot) => (
                <button
                  key={slot}
                  className="slot glass"
                  onClick={() => choose({ detail: `20 minutes on your calendar at ${slot}.` })}
                >
                  {slot}
                </button>
              ))}
            </div>
            <p className="group-label">Send to a device</p>
            <div className="choices">
              <button className="device glass" onClick={() => choose({ detail: "Sent to Apple TV. It will be waiting when you turn it on." })}>
                <Icon name="tv" size={16} /> Apple TV
              </button>
              <button className="device glass" onClick={() => choose({ detail: "Sent to your iPad." })}>
                <Icon name="tablet" size={16} /> iPad
              </button>
            </div>
            <button className="skip" onClick={onClose}>Not now</button>
          </>
        )}
      </div>
    </div>
  );
}
