export const STORAGE_PROFILE = "concierge-profile-v1";
export const STORAGE_SAVED = "concierge-saved-v1";

export const cities = [
  { id: "atlanta", name: "Atlanta", tz: "Eastern time" },
  { id: "new-york", name: "New York", tz: "Eastern time" },
  { id: "london", name: "London", tz: "UK time" },
  { id: "los-angeles", name: "Los Angeles", tz: "Pacific time" },
];

export const formatOptions = {
  morning: [
    { id: "audio", label: "Audio summary" },
    { id: "text", label: "Text scan" },
    { id: "short-video", label: "Short video" },
  ],
  understand: [
    { id: "short-video", label: "Short video" },
    { id: "audio", label: "Audio" },
    { id: "article", label: "Article" },
  ],
  deep: [
    { id: "infographic", label: "Infographic" },
    { id: "long-video", label: "Long video" },
    { id: "article", label: "Article" },
  ],
};

export const defaultProfile = {
  city: "atlanta",
  household: "solo",
  formats: {
    morning: "audio",
    understand: "short-video",
    deep: "infographic",
  },
  onboarded: false,
};

export const stories = {
  shipping: {
    id: "shipping",
    motif: "sea",
    kicker: "World",
    headline: "A shipping lane reopens, then narrows again",
    dek: "Traffic through a key passage restarted overnight, then slowed as carriers waited on insurance.",
    why: "It is the overnight change that reaches prices, fuel, and what arrives on time.",
    read: "4 min",
    bullets: [
      "A first wave of ships made the transit before dawn.",
      "Several carriers paused new sailings within hours, waiting on insurance terms that have not reset.",
      "The long way around is still the default for most of the fleet.",
      "Cost shows up first in freight, and on shelves later.",
    ],
    paragraphs: [
      "Before dawn, a handful of commercial ships made the transit that most of the industry has been avoiding. It was the first sign in weeks that the shorter passage might be usable again.",
      "By midmorning the picture was narrower. Insurers had not rewritten the terms that make the short route expensive, and several large carriers kept their vessels on the long way around. A reopening, in practice, is a permission slip one ship at a time.",
      "That is why this is the morning's essential story rather than a shipping note. Goods expected this month were routed weeks ago. What changes today shows up as cost, timing, and empty space on a schedule.",
      "What to watch next is plain. If tomorrow's transits grow, the longer route starts to look optional. If they stall, the overnight headlines were a test, not a return.",
    ],
    audio: {
      seconds: 8 * 60,
      soloSeconds: 12 * 60,
      chapters: [
        { t: 0, title: "What changed" },
        { t: 0.26, title: "Why it reaches you" },
        { t: 0.62, title: "If you have four more minutes", optional: true },
      ],
      lines: [
        { t: 0, text: "A short passage reopened before dawn. A first group of ships went through." },
        { t: 0.12, text: "Within hours, several carriers stopped new transits. Insurance terms have not changed." },
        { t: 0.26, text: "Most of the fleet is still taking the long way around. That adds time before anything reaches a port you use." },
        { t: 0.4, text: "The price effect is not a sudden empty shelf. It starts in freight, then moves slowly into what things cost." },
        { t: 0.52, text: "This is the essential story of the morning. The rest can wait." },
        { t: 0.64, text: "If you have four more minutes: tomorrow's count of transits is the number that matters." },
        { t: 0.78, text: "Growth means the long route becomes a choice. A stall means last night was a test." },
        { t: 0.9, text: "I can hold the deeper piece, how a delay becomes a price, for later today." },
      ],
    },
    video: {
      seconds: 108,
      length: "1:48",
      captions: [
        "Ships are moving through the passage again.",
        "Insurance costs have not come back down.",
        "That is why some prices move weeks later.",
        "The next question is whether the route stays open.",
      ],
    },
    facts: [
      { value: "14", unit: "days", label: "Typical time the long route adds", detail: "In this scenario, the cape route is still the plan for most ships." },
      { value: "3", unit: "choices", label: "What a carrier can do this week", detail: "Wait, take the long route, or test the short one ship at a time." },
      { value: "2", unit: "steps", label: "From a freight rate to a shelf", detail: "The rate moves first. Retail prices follow on a delay." },
      { value: "1", unit: "question", label: "What tomorrow needs to answer", detail: "Do the transits grow, stall, or reverse." },
    ],
  },
  banks: {
    id: "banks",
    motif: "market",
    kicker: "Markets",
    headline: "Three central banks leave rates where they are",
    dek: "Markets had prepared for a turn. The turn did not come this morning.",
    why: "Borrowing costs stay put, which keeps the pressure on housing and hiring for another month.",
    read: "3 min",
    bullets: [
      "Three banks in this scenario held their main rates.",
      "Traders had priced in at least one cut.",
      "Mortgage and hiring decisions that were waiting now wait again.",
    ],
    paragraphs: [
      "The morning's second story is a holding pattern. In this scenario, three central banks left their main rates unchanged, and the cut that markets had started to expect did not arrive.",
      "Nothing dramatic follows in the first hour. Stocks are mixed. The practical effect is quieter: loans, mortgages, and hiring plans that were waiting on a signal are still waiting.",
      "It is worth knowing, and it is not worth the whole morning. The shipping story is the one that changed overnight. This one is the one that stayed the same.",
    ],
    audio: null,
    video: null,
    facts: [],
  },
  ceasefire: {
    id: "ceasefire",
    motif: "dusk",
    kicker: "Diplomacy",
    headline: "A draft is circulating. Nothing is signed.",
    dek: "Talks produced a text that both sides can read. They have not agreed to it.",
    why: "A draft is movement. It is not an ending, and it does not need a decision from you this morning.",
    read: "4 min",
    bullets: [
      "A written draft moved between the parties overnight.",
      "No signature, ceasefire, or start date is attached.",
      "The useful version of this story is the one you can sit with later, not the headline alone.",
    ],
    paragraphs: [
      "Overnight, a draft text began circulating between two delegations. People close to the talks describe it as a document both sides are willing to read. That is different from a document either side is willing to sign.",
      "There is no start time, no monitor, and no agreement on what happens in the first day. Treating the draft as a done deal would get ahead of the story.",
      "This is a good piece to hold. It rewards twenty quiet minutes later, and it does not change what you need to know before you leave the house.",
    ],
    audio: null,
    video: null,
    facts: [],
  },
};

export const programs = {
  harbor: {
    id: "harbor",
    motif: "port",
    kind: "Documentary",
    title: "Harbor Lights",
    show: "A short documentary",
    minutes: 22,
    seconds: 22 * 60,
    why: "The morning's shipping story, told from the port. Short enough to finish once the house is quiet.",
    caption: "Night shift on a dock. The containers for the long route are still stacked.",
  },
  "long-route": {
    id: "long-route",
    motif: "port",
    kind: "Documentary",
    title: "The Long Route",
    show: "A documentary",
    minutes: 42,
    seconds: 42 * 60,
    why: "The full piece. The same lane, followed through ports, insurers, and the weeks before a price moves.",
    caption: "A map of the long way around, drawn over a dark ocean.",
  },
  "after-close": {
    id: "after-close",
    motif: "night",
    kind: "Series",
    title: "A shorter cut",
    show: "Night Desk",
    episode: "Episode 4",
    minutes: 18,
    seconds: 18 * 60,
    why: "The same topic as the documentary, in a tighter episode you can leave unfinished.",
    caption: "The host returns to one question: what actually changed today.",
  },
  "briefing-room": {
    id: "briefing-room",
    motif: "night",
    kind: "Series",
    title: "The long way around",
    show: "Night Desk",
    episode: "Episode 4",
    minutes: 28,
    seconds: 28 * 60,
    why: "A full episode for an open evening. One topic, no rush to the next.",
    caption: "The conversation stays on a single route and the people who sail it.",
  },
  "lane-explainer": {
    id: "lane-explainer",
    motif: "routes",
    kind: "Long video",
    title: "How a delay becomes a price",
    show: "A deeper look",
    minutes: 16,
    seconds: 16 * 60,
    why: "The morning story, carried through to a shelf price. For when you want the whole path, not the chart.",
    caption: "A freight rate on one side. A shelf price, weeks later, on the other.",
  },
  international: {
    id: "international",
    motif: "live",
    kind: "Live",
    title: "CNN International",
    show: "Live channel",
    elapsed: "2 hr 14 min",
    why: "Join in progress. A port report is on the air, with a four-minute recap if you are arriving late.",
    now: "The broadcast is at a port, walking through what a partial reopening looks like on the ground.",
    recapSeconds: 4 * 60,
    caption: "Lights on the water. The reporter is explaining which ships are actually moving.",
  },
};

export function cityById(id) {
  return cities.find((city) => city.id === id) || cities[0];
}

export function isParent(profile) {
  return profile.household === "parent";
}

export function formatHref(format, storyId = "shipping") {
  switch (format) {
    case "audio":
      return `#/audio/${storyId}`;
    case "short-video":
      return `#/video/${storyId}`;
    case "text":
    case "article":
      return `#/article/${storyId}`;
    case "infographic":
      return `#/graphic/${storyId}`;
    case "long-video":
      return "#/watch/lane-explainer";
    default:
      return `#/article/${storyId}`;
  }
}

export function formatName(format) {
  const names = {
    audio: "Audio",
    "short-video": "Short video",
    text: "Text",
    article: "Article",
    infographic: "Infographic",
    "long-video": "Long video",
  };
  return names[format] || "Story";
}

export function morningLength(profile) {
  return isParent(profile) ? "8 min" : "12 min";
}

export function audioSeconds(profile) {
  return isParent(profile) ? stories.shipping.audio.seconds : stories.shipping.audio.soloSeconds;
}

export function audioChapters(profile) {
  return stories.shipping.audio.chapters.filter((chapter) => !chapter.optional || !isParent(profile));
}

export function visibleTranscript(profile, progress) {
  const horizon = isParent(profile) ? 0.62 : 1;
  const marker = progress * horizon;
  const lines = stories.shipping.audio.lines.filter((line) => line.t < horizon + 0.001);
  const shown = lines.filter((line) => line.t <= marker + 0.001);
  return shown.length ? shown : [lines[0]];
}

export function clock(progress, seconds) {
  const total = Math.max(0, Math.min(seconds, Math.round(progress * seconds)));
  const minutes = Math.floor(total / 60);
  const remain = total % 60;
  return `${minutes}:${String(remain).padStart(2, "0")}`;
}

export function clockTotal(seconds) {
  return clock(1, seconds);
}

export function eveningSet(profile) {
  if (isParent(profile)) {
    return {
      documentary: programs.harbor,
      series: programs["after-close"],
      live: programs.international,
    };
  }
  return {
    documentary: programs["long-route"],
    series: programs["briefing-room"],
    live: programs.international,
  };
}

export function slotsFor(profile) {
  return isParent(profile)
    ? ["12:30 pm", "8:30 pm", "9:15 pm"]
    : ["12:30 pm", "6:30 pm", "8:00 pm"];
}

export function homeModel(daypart, profile) {
  const city = cityById(profile.city);
  const place = `${city.name} · ${city.tz}`;
  const parent = isParent(profile);
  const shipping = stories.shipping;
  const morningHref = formatHref(profile.formats.morning);
  const understandHref = formatHref(profile.formats.understand);
  const deepHref = formatHref(profile.formats.deep);
  const scheduleHref = "#/schedule/shipping";
  const picks = eveningSet(profile);

  if (daypart === "morning") {
    const length = morningLength(profile);
    const morningMeta = `${formatName(profile.formats.morning)} · ${
      profile.formats.morning === "audio" ? length : profile.formats.morning === "short-video" ? "1:48" : shipping.read
    }`;
    return {
      daypart,
      place,
      title: "Good morning.",
      body: parent
        ? "Eight quiet minutes before the house gets loud. One essential story, and a topic I can hold until tonight."
        : "Twelve minutes covers what changed overnight, and one story worth a deeper look later.",
      duration: length,
      primary: {
        kicker: `Essential · ${morningMeta}`,
        headline: shipping.headline,
        dek: shipping.why,
        motif: "sea",
        href: morningHref,
        action: profile.formats.morning === "audio" ? "Play the briefing" : profile.formats.morning === "short-video" ? "Watch the short version" : "Read the scan",
      },
      rows: [
        {
          id: "shipping",
          tone: "alert",
          kicker: "Essential",
          title: shipping.headline,
          meta: morningMeta,
          href: morningHref,
        },
        {
          id: "banks",
          tone: "",
          kicker: "Developing",
          title: stories.banks.headline,
          meta: `Article · ${stories.banks.read}`,
          href: "#/article/banks",
        },
        {
          id: "ceasefire",
          tone: "",
          kicker: "For later",
          title: stories.ceasefire.headline,
          meta: `Article · ${stories.ceasefire.read}`,
          href: "#/article/ceasefire",
          holdHref: "#/schedule/ceasefire",
        },
      ],
      chips: [
        { id: "play", label: `Play the ${length} briefing`, href: morningHref },
        { id: "need", label: "Just what I need to know", reply: true },
        { id: "hold", label: "Hold a topic for tonight", href: "#/schedule/ceasefire" },
      ],
      reply: {
        lines: [
          "The lane reopened, then slowed.",
          "Markets are waiting. Rates did not move.",
          "A draft is circulating, and nothing is signed.",
        ],
        chips: [
          { id: "play2", label: "Play the briefing", href: morningHref },
          { id: "read2", label: "Read the essential story", href: "#/article/shipping" },
        ],
      },
      note: "I can play the essential story, or hold the draft for tonight.",
      holdHref: "#/schedule/ceasefire",
      link: null,
    };
  }

  if (daypart === "later") {
    return {
      daypart,
      place,
      title: "One story is worth more than the headline.",
      body: parent
        ? "I can hold it until the house is quiet, block a short window, or send it to the TV."
        : "I can hold twenty minutes this evening, block the time, or send it to another screen.",
      duration: "20 min",
      primary: {
        kicker: `Deep dive · ${formatName(profile.formats.deep)} · ${profile.formats.deep === "long-video" ? "16 min" : profile.formats.deep === "article" ? "4 min" : "3 min"}`,
        headline: "How a delay becomes a price",
        dek: "The same lane from this morning. This is the layer that needs a little time.",
        motif: "routes",
        href: deepHref,
        action: "Open the deep dive",
      },
      rows: [
        {
          id: "update",
          tone: "alert",
          kicker: "Still essential",
          title: "The lane is still the story",
          meta: "1 min update · Audio",
          href: "#/audio/shipping",
        },
        {
          id: "deep",
          tone: "",
          kicker: "Deep dive",
          title: "How a delay becomes a price",
          meta: `${formatName(profile.formats.deep)} · ${profile.formats.deep === "long-video" ? "16 min" : profile.formats.deep === "article" ? "4 min" : "3 min"}`,
          href: deepHref,
        },
        {
          id: "hold",
          tone: "",
          kicker: "When you want it",
          title: "Keep twenty minutes for later",
          meta: "Snooze, calendar, or another screen",
          href: scheduleHref,
        },
      ],
      chips: [
        { id: "why", label: "Why this story?", reply: true },
        { id: "understand", label: "Help me understand", href: understandHref },
        { id: "deep", label: "Show the deeper picture", href: deepHref },
        { id: "hold", label: "Hold it for later", href: scheduleHref },
      ],
      reply: {
        lines: [
          "It is the same lane from this morning.",
          "The part that still needs time is how a delay becomes a price.",
        ],
        chips: [
          { id: "understand2", label: "Help me understand", href: understandHref },
          { id: "deep2", label: "Show the deeper picture", href: deepHref },
        ],
      },
      note: "The essential update is still here. The rest can wait for a window you choose.",
      holdHref: "#/schedule/shipping",
      link: { label: "Still essential · the lane, 1 min", href: "#/audio/shipping" },
    };
  }

  const doc = picks.documentary;
  return {
    daypart,
    place,
    title: parent ? "The house can wind down." : "A clear evening.",
    body: parent
      ? `${doc.minutes} minutes, nothing you have to finish, tied to what you heard this morning.`
      : `${doc.minutes} minutes if you want the whole piece, or the live channel if you would rather lean back.`,
    duration: `${doc.minutes} min`,
    primary: {
      kicker: `${doc.kind} · ${doc.minutes} min`,
      headline: doc.title,
      dek: doc.why,
      motif: doc.motif,
      href: `#/watch/${doc.id}`,
      action: "Play",
    },
    rows: [
      {
        id: doc.id,
        tone: "",
        kicker: doc.kind,
        title: doc.title,
        meta: `${doc.show} · ${doc.minutes} min`,
        href: `#/watch/${doc.id}`,
      },
      {
        id: picks.series.id,
        tone: "",
        kicker: "Series",
        title: picks.series.title,
        meta: `${picks.series.show} · ${picks.series.minutes} min`,
        href: `#/watch/${picks.series.id}`,
      },
      {
        id: "live",
        tone: "alert",
        kicker: "Live",
        title: picks.live.title,
        meta: `On now · ${picks.live.elapsed}`,
        href: "#/live/international",
      },
    ],
    chips: [
      { id: "doc", label: doc.title, href: `#/watch/${doc.id}` },
      { id: "shorter", label: `Something shorter · ${picks.series.minutes} min`, href: `#/watch/${picks.series.id}` },
      { id: "live", label: "The live channel", href: "#/live/international" },
      { id: "why", label: "Why these?", reply: true },
    ],
    reply: {
      lines: [
        "These pick up the shipping story from this morning.",
        parent
          ? "The short documentary is sized for after the house is quiet. You can stop whenever."
          : "The longer documentary is there if the evening is actually open.",
      ],
      chips: [
        { id: "doc2", label: "Play the documentary", href: `#/watch/${doc.id}` },
        { id: "live2", label: "Just the live channel", href: "#/live/international" },
      ],
    },
note: "Length is on every piece. You can stop, or send one to the TV.",
      holdHref: "#/schedule/shipping",
      link: { label: "From this morning · the lane", href: "#/article/shipping" },
  };
}

export function interpret(text, profile, daypart) {
  const query = text.trim().toLowerCase();
  if (!query) return null;
  const model = homeModel(daypart, profile);
  const doc = model.rows.find((row) => row.kicker === "Documentary" || row.kicker === "Long video");
  const series = model.rows.find((row) => row.kicker === "Series");
  if (/live|channel/.test(query)) return { href: "#/live/international" };
  if (/document|film|movie/.test(query)) return { href: doc?.href || "#/watch/long-route" };
  if (/series|episode|shorter/.test(query)) return { href: series?.href || "#/watch/after-close" };
  if (/snooze|calendar|tonight|tomorrow|hold|remind|ipad|tv|send|block/.test(query)) {
    return { href: "#/schedule/shipping" };
  }
  if (/graphic|infographic|deep|numbers|picture/.test(query)) return { href: formatHref(profile.formats.deep) };
  if (/understand|explain|short/.test(query)) return { href: formatHref(profile.formats.understand) };
  if (/read|article|text|scan/.test(query)) return { href: "#/article/shipping" };
  if (daypart === "evening" && /watch|play/.test(query)) return { href: model.primary.href };
  if (/play|brief|audio|listen|morning/.test(query)) return { href: formatHref(profile.formats.morning) };
  if (/watch|video/.test(query)) return { href: formatHref(profile.formats.understand) };
  return {
    reply: "I can play the briefing, explain it in a short video, or hold it for later.",
  };
}

export function loadProfile() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_PROFILE) || "null");
    if (!raw || typeof raw !== "object") return { ...defaultProfile, formats: { ...defaultProfile.formats } };
    return {
      ...defaultProfile,
      ...raw,
      formats: { ...defaultProfile.formats, ...(raw.formats || {}) },
    };
  } catch {
    return { ...defaultProfile, formats: { ...defaultProfile.formats } };
  }
}

export function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_SAVED) || "null");
  } catch {
    return null;
  }
}
