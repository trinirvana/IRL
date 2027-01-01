// EDIT THIS FILE to change words and timings. Keep the quote marks and commas.
const SETTINGS = {
  channel: "samthailand",
  chatroomId: 255815,            // your Kick chat number, don't change
  channelId: 255819,             // your Kick channel number, don't change

  // ALERTS (alerts.html)
  alerts: { volume: 0.8, minKicks: 1, minCoins: 1, bigGiftCoins: 100 },   // TikTok gifts worth 100+ coins get the gold one

  // LIVE CHAT BOX (chat.html): how long each message stays, 0 = until pushed off
  chat: { holdSeconds: 45 },

  // GPS PANEL (gps.html). The map stays covered until you are this far from where you started, and runs behind by the delay.
  gps: { hideMetres: 500, mapDelaySeconds: 60, zoom: 15 },

  // QUIZ
  quizFirstAfterMinutes: 2,      // first question after the overlay opens
  quizEveryMinutes: 5,           // then how often
  quizSeconds: 35,               // time to answer
  answerSeconds: 10,             // how long the answer stays up
  leaderboardEveryQuizzes: 2,    // show the top 5 after every 2nd question
  callToAction: "Type 1, 2, 3 or 4 in chat",

  // POP-UP LINKS, shown in turn. Put // in front of a line to switch it off.
  linkFirstAfterMinutes: 0.75,
  linkEveryMinutes: 3,
  linkSeconds: 14,
  links: [
    { cmd: "sub",     title: "Gift a sub",            text: "Keep the stream moving",           action: "Tap Gift Subs" },
    { cmd: "discord", title: "Join the Discord",      text: "Hang out between streams",         action: "discord.gg/9uJxM2McVP", small: true, qr: "qr-discord.svg" },
    { cmd: "web",     title: "Train with Coach Sam",  text: "Running, triathlon, hybrid racing", action: "trinirvana.com",       qr: "qr-web.svg" },
    { cmd: "follow",  title: "New here? Follow",      text: "It's free, and you won't miss a stream", action: "Tap Follow" },
    { cmd: "tts",     title: "Talk to me",            text: "Chat gets read out loud", action: "Type hi in chat" },
    { cmd: "tip",     title: "Send a TTS tip",        text: "Your message plays live on stream", action: "Scan, or see my Kick page", qr: "qr-tip.svg" },
    { cmd: "youtube", title: "Watch on YouTube",      text: "Training tips and race stories",   action: "youtube.com/c/TriNirvanaTV", small: true, qr: "qr-youtube.svg" },
    { cmd: "line",    title: "Ask me about training", text: "Message me on LINE",               action: "LINE ID: chotibund",    qr: "qr-line.svg" }
  ],

  // Kick changed this key in Oct 2026. If the quiz stops hearing chat, it may have changed again.
  chatKeys: ["34bf7a0ff419a2a775b9"]
};

// YOUTUBE (Zwift streams). Anything here replaces the setting above when the link has ?chat=youtube
const YOUTUBE = {
  sources: ["youtube", "youtubeshorts"],
  bosses: ["trinirvanatv", "trinirvana", "Tri Nirvana | Live Forever"],  // who can type !quiz and !skip, plus your mods
  quizSeconds: 50,               // longer, because YouTube viewers see you 10 to 20 seconds late
  callToAction: "พิมพ์ 1 2 3 หรือ 4 ในแชท",
  topAction: "พิมพ์ !top เพื่อดูอันดับ",
  linkEveryMinutes: 3,
  linkSeconds: 18,
  links: [
    { cmd: "line",    title: "อยากซ้อมไตรกีฬาให้ถูกทาง?",  text: "1:1 online coaching with Sam",     action: "LINE: chotibund", qr: "qr-line.svg" },
    { cmd: "talk",    title: "ทักมาในแชทได้เลย",          text: "Your message gets read out loud",  action: "พิมพ์ทักทายกันหน่อย" },
    { cmd: "sub",     title: "กดติดตามช่องนี้",            text: "Subscribe for the next live ride", action: "กด Subscribe" },
    { cmd: "web",     title: "ทำงานประจำก็ซ้อมได้",        text: "Training plans for busy people",   action: "trinirvana.com", qr: "qr-web.svg" },
    { cmd: "kick",    title: "ดูไลฟ์นอกบ้านได้ที่ Kick",     text: "Live outdoors on Kick",            action: "kick.com/samthailand", qr: "qr-kick.svg", small: true },
    { cmd: "like",    title: "ชอบไลฟ์นี้ไหม?",             text: "A like helps more riders find us", action: "กดไลก์ให้หน่อย" },
    { cmd: "ask",     title: "มีคำถามเรื่องซ้อม?",         text: "Ask me about your training",       action: "LINE: chotibund", qr: "qr-line.svg" }
  ]
};

// YOUTUBE FROM YOUR PHONE (CX Live). Replaces the YouTube links above when the link has &irl=1
const YOUTUBE_IRL = {
  channelId: "UC8z5svzf5iYQCtMyRisQHzQ",
  links: YOUTUBE.links.filter(l => l.cmd !== "kick").map(l => l.cmd === "sub" ? { ...l, text: "Subscribe for the next live" } : l)
};

// TIKTOK. No QR codes, links or other apps' names here: TikTok can restrict your LIVE for them.
const TIKTOK = {
  sources: ["tiktok"],
  bosses: ["Coach Sam Thailand", "samchotibund", "coachsamthailand"],
  quizEveryMinutes: 4,
  quizSeconds: 45,
  callToAction: "พิมพ์ 1 2 3 หรือ 4",
  topAction: "พิมพ์ !top เพื่อดูอันดับ",
  linkEveryMinutes: 3,
  linkSeconds: 14,
  links: [
    { cmd: "follow", title: "กดติดตามไว้เลย",          text: "Follow for the next ride" },
    { cmd: "ask",    title: "มีคำถามเรื่องซ้อม?",       text: "Ask me in the comments" },
    { cmd: "talk",   title: "ทักทายกันได้เลย",         text: "Comments get read out loud" },
    { cmd: "share",  title: "มีเพื่อนชอบปั่นไหม?",       text: "Share this ride with them" },
    { cmd: "quiz",   title: "เล่นควิซกับโค้ชแซม",   text: "A new question every few minutes" }
  ]
};
