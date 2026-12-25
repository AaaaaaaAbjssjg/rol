
const https = require("https");
const http = require("http");
const { PassThrough } = require("stream");

module.exports.config = {
  name: "emojiVoice",
  version: "3.0.0",
  prefix: false,
  permission: 0,
  credits: "Emon",
  description: "Emoji based random voice sender",
  category: "fun",
  usages: "Send an emoji",
  cooldowns: 3
};

// =================================
// EMOJI AUDIO DATABASE
// =================================

const emojiAudioMap = {
  "🥱": ["https://files.catbox.moe/9pou40.mp3", "https://files.catbox.moe/60cwcg.mp3"],
  "😁": ["https://files.catbox.moe/60cwcg.mp3"],
  "😌": ["https://files.catbox.moe/epqwbx.mp3"],
  "🥺": ["https://files.catbox.moe/wc17iq.mp3", "https://files.catbox.moe/dv9why.mp3"],
  "🤭": ["https://files.catbox.moe/cu0mpy.mp3"],
  "😅": ["https://files.catbox.moe/jl3pzb.mp3"],
  "😏": ["https://files.catbox.moe/z9e52r.mp3"],
  "😞": ["https://files.catbox.moe/tdimtx.mp3"],
  "🤫": ["https://files.catbox.moe/0uii99.mp3"],
  "🍼": ["https://files.catbox.moe/p6ht91.mp3"],
  "🤔": ["https://files.catbox.moe/hy6m6w.mp3"],
  "🥰": ["https://files.catbox.moe/dv9why.mp3"],
  "🤦": ["https://files.catbox.moe/ivlvoq.mp3"],
  "😘": ["https://files.catbox.moe/sbws0w.mp3", "https://files.catbox.moe/37dqpx.mp3"],
  "😑": ["https://files.catbox.moe/p78xfw.mp3"],
  "😢": ["https://files.catbox.moe/shxwj1.mp3"],
  "🙊": ["https://files.catbox.moe/3bejxv.mp3"],
  "🤨": ["https://files.catbox.moe/4aci0r.mp3"],
  "😡": ["https://files.catbox.moe/shxwj1.mp3", "https://files.catbox.moe/h9ekli.mp3"],
  "🤬": ["https://files.catbox.moe/shxwj1.mp3", "https://files.catbox.moe/h9ekli.mp3"],
  "🙈": ["https://files.catbox.moe/3qc90y.mp3"],
  "😍": ["https://files.catbox.moe/qjfk1b.mp3"],
  "😭": ["https://files.catbox.moe/itm4g0.mp3"],
  "😱": ["https://files.catbox.moe/mu0kka.mp3"],
  "😻": ["https://files.catbox.moe/y8ul2j.mp3"],
  "😿": ["https://files.catbox.moe/tqxemm.mp3"],
  "💔": ["https://files.catbox.moe/6yanv3.mp3"],
  "🤣": ["https://files.catbox.moe/2sweut.mp3", "https://files.catbox.moe/jl3pzb.mp3"],
  "🥹": ["https://files.catbox.moe/jf85xe.mp3"],
  "😩": ["https://files.catbox.moe/b4m5aj.mp3"],
  "🫣": ["https://files.catbox.moe/ttb6hi.mp3"],
  "🐸": ["https://files.catbox.moe/utl83s.mp3", "https://files.catbox.moe/sg6ugl.mp3"],
  "💋": ["https://files.catbox.moe/37dqpx.mp3"],
  "🫦": ["https://files.catbox.moe/61w3i0.mp3"],
  "😴": ["https://files.catbox.moe/rm5ozj.mp3"],
  "🙏": ["https://files.catbox.moe/7avi7u.mp3"],
  "😼": ["https://files.catbox.moe/4oz916.mp3"],
  "🖕": ["https://files.catbox.moe/593u3j.mp3", "https://files.catbox.moe/dtua60.mp3"],
  "🥵": ["https://files.catbox.moe/l90704.mp3"],
  "🙂": ["https://files.catbox.moe/mt5il0.mp3"],
  "😒": ["https://files.catbox.moe/mt5il0.mp3"],
  "😓": ["https://files.catbox.moe/zh3mdg.mp3"],
  "🤧": ["https://files.catbox.moe/zh3mdg.mp3"],
  "🙄": ["https://files.catbox.moe/vgzkeu.mp3"]
};

// =================================
// DOWNLOAD AUDIO STREAM
// =================================

function getAudio(url, redirects = 5) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith("https:") ? https : http;

    const req = client.get(url, (res) => {
      if ([301, 302, 303, 307, 308].includes(res.statusCode)) {
        const location = res.headers.location;
        res.resume();

        if (!location || redirects <= 0) {
          return reject(new Error("Invalid audio redirect"));
        }

        const nextURL = new URL(location, url).href;
        return resolve(getAudio(nextURL, redirects - 1));
      }

      if (res.statusCode !== 200) {
        res.resume();
        return reject(new Error("Audio download failed: " + res.statusCode));
      }

      const audio = new PassThrough();

      res.on("error", reject);
      audio.on("error", reject);

      res.pipe(audio);
      resolve(audio);
    });

    req.setTimeout(20000, () => {
      req.destroy(new Error("Audio request timeout"));
    });

    req.on("error", reject);
  });
}

// =================================
// MAIN EVENT
// =================================

module.exports.handleEvent = async function ({ api, event }) {
  try {
    const body = (event.body || "").trim();

    if (!body) return;

    // Find the first supported emoji in the message
    const matchedEmoji = Object.keys(emojiAudioMap)
      .filter(emoji => body.includes(emoji))
      .sort((a, b) => body.indexOf(a) - body.indexOf(b))[0];

    if (!matchedEmoji) return;

    // Select random voice
    const audioList = emojiAudioMap[matchedEmoji];
    const audioURL = audioList[
      Math.floor(Math.random() * audioList.length)
    ];

    // Download voice
    const audioStream = await getAudio(audioURL);

    // Send voice
    api.sendMessage(
      {
        body: "",
        attachment: audioStream
      },
      event.threadID,
      (err) => {
        if (err) {
          console.error("Emoji voice send error:", err);
        }
      },
      event.messageID
    );

    // Set reaction
    api.setMessageReaction(
      matchedEmoji,
      event.messageID,
      () => {},
      true
    );

  } catch (error) {
    console.error("Emoji Voice Error:", error.message);
  }
};
