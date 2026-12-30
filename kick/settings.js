// EDIT THIS FILE to change words and timings. Keep the quote marks and commas.
const SETTINGS = {
  channel: "samthailand",
  chatroomId: 255815,            // your Kick chat number, don't change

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
