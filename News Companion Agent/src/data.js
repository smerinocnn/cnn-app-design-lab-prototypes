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
    kicker: "Weather",
    headline: "16 million people are under flash flood warnings in Southern California",
    dek: "Floodwater is still rising as the heaviest rain moves into the Los Angeles area. The mayor's advice is to stay home.",
    why: "It is the story that changes what people in that region should do this morning.",
    read: "4 min",
    bullets: [
      "CNN reports more than 16 million people under flash flood warnings as the storm moves across Southern California.",
      "The heaviest rain is moving into the Los Angeles metro, and floodwater is still rising.",
      "Storms have closed California's four largest theme parks.",
      "Intense rain is falling on ground scorched by the Palisades fire nearly two years ago.",
    ],
    paragraphs: [
      "The morning's essential story is a live weather emergency. A powerful storm is crossing Southern California, and CNN's homepage lead puts more than 16 million people under flash flood warnings.",
      "The rain is not finished. Floodwater is still rising as the heaviest of it moves into the Los Angeles area. Los Angeles Mayor Karen Bass has told people to stay home. California's four largest theme parks are closed.",
      "Rescues are already underway. CNN is showing a rescuer carrying a dog across a river in Santa Clarita, and a Thousand Oaks resident who woke to a flooded, destroyed home. At least one person is missing.",
      "The part that needs more than a headline is the ground itself. Nearly two years after the Palisades fire, intense rain is falling on the same burned hills. That is the deeper look, if you want it later.",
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
        { t: 0, text: "A storm is crossing Southern California. More than 16 million people are under flash flood warnings." },
        { t: 0.12, text: "Floodwater is still rising. The heaviest rain is moving into the Los Angeles area, and the mayor says stay home." },
        { t: 0.26, text: "California's four largest theme parks are closed. Rescuers are already pulling people, and a dog, out of the water." },
        { t: 0.4, text: "At least one person is missing. This is the essential story, because it changes what people there should do this morning." },
        { t: 0.52, text: "If you are not in the path, it is still the story to know. The rest of the morning can wait." },
        { t: 0.64, text: "If you have four more minutes: the same hills burned in the Palisades fire nearly two years ago." },
        { t: 0.78, text: "Rain on a burn scar moves differently. That is the deeper piece, and it can wait until later." },
        { t: 0.9, text: "I can hold that, or the Strait of Hormuz reporting, for when you have a quieter window." },
      ],
    },
    video: {
      seconds: 108,
      length: "1:48",
      captions: [
        "More than 16 million people are under flash flood warnings.",
        "The heaviest rain is moving into Los Angeles.",
        "Theme parks are closed, and rescues are underway.",
        "The next question is the rain falling on old burn scars.",
      ],
    },
    facts: [
      { value: "16", unit: "million", label: "People under flash flood warnings", detail: "CNN's homepage lead: the warnings cover a wide stretch of Southern California." },
      { value: "4", unit: "parks", label: "Largest California theme parks closed", detail: "The storm shut them for the day." },
      { value: "1", unit: "missing", label: "At least one person is missing", detail: "Authorities are also reporting water rescues, including a dog carried across a river in Santa Clarita." },
      { value: "2", unit: "years", label: "Since the Palisades fire", detail: "The heaviest rain is falling on ground that burned nearly two years ago." },
    ],
  },
  banks: {
    id: "banks",
    motif: "market",
    kicker: "Business",
    headline: "Warren Buffett, legendary investor, dies at 96",
    dek: "CNN is marking the death of the Berkshire Hathaway investor, with a life-in-pictures package beside the news.",
    why: "It is a major obituary. It does not change what anyone needs to do before leaving the house.",
    read: "3 min",
    bullets: [
      "CNN's homepage reports that Warren Buffett has died at 96.",
      "The obituary sits beside a photo essay of his life.",
      "It is worth knowing, and it is not the morning's essential story.",
    ],
    paragraphs: [
      "The second story is an obituary. CNN reports that Warren Buffett, the legendary investor, has died at 96.",
      "The homepage pairs the news with a life in pictures. There is no developing safety instruction attached to it, which is why it sits behind the California floods.",
      "It is worth a few minutes if you want them. It is not the story that should take the whole morning.",
    ],
    audio: null,
    video: null,
    facts: [],
  },
  ceasefire: {
    id: "ceasefire",
    motif: "dusk",
    kicker: "World",
    headline: "CNN is reporting from the Strait of Hormuz",
    dek: "A correspondent is at a flashpoint in the US-Iran dispute over the strait.",
    why: "It is a live world story. It does not need a decision from you before you leave the house.",
    read: "4 min",
    bullets: [
      "CNN has a report from the Strait of Hormuz.",
      "The homepage frames it as a flashpoint in the US-Iran dispute.",
      "The useful version is the one you can sit with later, not the headline alone.",
    ],
    paragraphs: [
      "CNN is reporting from the Strait of Hormuz, describing it as a flashpoint in the dispute between the United States and Iran.",
      "The homepage item is a field report, not a resolution. Treating a dispatch as a finished outcome would get ahead of the story.",
      "This is a good piece to hold. It rewards a quieter window later, and it does not change the morning's essential instruction out of Southern California: the floods come first.",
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
    title: "After the fire",
    show: "A short documentary",
    minutes: 22,
    seconds: 22 * 60,
    why: "This morning's California floods, told from the Palisades burn scar. Short enough to finish once the house is quiet.",
    caption: "Rain on a hillside that burned nearly two years ago.",
  },
  "long-route": {
    id: "long-route",
    motif: "port",
    kind: "Documentary",
    title: "The burn scar",
    show: "A documentary",
    minutes: 42,
    seconds: 42 * 60,
    why: "The full piece. The same storm, followed from the warnings to the hills that burned in the Palisades fire.",
    caption: "A map of where the heaviest rain is meeting old burn scars.",
  },
  "after-close": {
    id: "after-close",
    motif: "night",
    kind: "Series",
    title: "A shorter cut",
    show: "Night Desk",
    episode: "The flood",
    minutes: 18,
    seconds: 18 * 60,
    why: "The same storm as the documentary, in a tighter episode you can leave unfinished.",
    caption: "The host stays on one question: what the warnings actually change tonight.",
  },
  "briefing-room": {
    id: "briefing-room",
    motif: "night",
    kind: "Series",
    title: "Stay home",
    show: "Night Desk",
    episode: "The flood",
    minutes: 28,
    seconds: 28 * 60,
    why: "A full episode for an open evening. One storm, from the warnings to the rescues.",
    caption: "The conversation stays on Southern California and the people in the water.",
  },
  "lane-explainer": {
    id: "lane-explainer",
    motif: "routes",
    kind: "Long video",
    title: "Rain on a burn scar",
    show: "A deeper look",
    minutes: 16,
    seconds: 16 * 60,
    why: "The morning's flood story, carried onto the Palisades hills. For when you want the path, not only the warning.",
    caption: "Warnings on one side. A burned hillside, nearly two years on, on the other.",
  },
  international: {
    id: "international",
    motif: "live",
    kind: "Live",
    title: "CNN International",
    show: "Live channel",
    elapsed: "2 hr 14 min",
    why: "Join in progress. The California flooding is on the air, with a four-minute recap if you are arriving late.",
    now: "The broadcast is in Southern California, walking through rising water and the rain on the Palisades burn scar.",
    recapSeconds: 4 * 60,
    caption: "Rain on a road. The reporter is explaining where the warnings are still in effect.",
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
        ? "Eight quiet minutes. Southern California is under flash flood warnings, and the Hormuz report can wait until tonight."
        : "Twelve minutes. More than 16 million people in Southern California are under flash flood warnings, and one story is worth a deeper look later.",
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
          "More than 16 million people are under flash flood warnings in Southern California.",
          "Warren Buffett has died at 96.",
          "CNN is reporting from the Strait of Hormuz. That one can wait.",
        ],
        chips: [
          { id: "play2", label: "Play the briefing", href: morningHref },
          { id: "read2", label: "Read the essential story", href: "#/article/shipping" },
        ],
      },
      note: "I can play the flood briefing, or hold the Hormuz report for tonight.",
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
        headline: "Why this rain is more dangerous on a burn scar",
        dek: "The same storm from this morning. The layer that needs time is the Palisades fire ground.",
        motif: "routes",
        href: deepHref,
        action: "Open the deep dive",
      },
      rows: [
        {
          id: "update",
          tone: "alert",
          kicker: "Still essential",
          title: "The flood warnings are still the story",
          meta: "1 min update · Audio",
          href: "#/audio/shipping",
        },
        {
          id: "deep",
          tone: "",
          kicker: "Deep dive",
          title: "Why this rain is more dangerous on a burn scar",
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
          "It is the same Southern California storm from this morning.",
          "The part that still needs time is the rain falling on the Palisades burn scar.",
        ],
        chips: [
          { id: "understand2", label: "Help me understand", href: understandHref },
          { id: "deep2", label: "Show the deeper picture", href: deepHref },
        ],
      },
      note: "The essential update is still here. The rest can wait for a window you choose.",
      holdHref: "#/schedule/shipping",
      link: { label: "Still essential · the floods, 1 min", href: "#/audio/shipping" },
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
        "These pick up this morning's Southern California floods.",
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
      link: { label: "From this morning · the floods", href: "#/article/shipping" },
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
