
const fs = require("fs");
const path = require("path");
const https = require("https");
const http = require("http");
const os = require("os");

module.exports.config = {
  name: "emojiVoice",
  version: "5.0.0",
  prefix: false,
  permission: 0,
  credits: "Emon",
  description: "Emoji Voice Auto Reply",
  category: "fun",
  usages: "Send emoji",
  cooldowns: 2
};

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

const captions = {
  "🥱": "এত ঘুম কিসের রে! 😂",
  "😁": "হাসি থামাও ভাই! 🤣",
  "😌": "আহা! শান্তির জীবন! 😌",
  "🥺": "একটু মায়া করো না! 🥹",
  "🤭": "হিহিহি, ধরা খেয়ে গেছো! 🤣",
  "😅": "বাঁচতে পারলে বাঁচি! 😂",
  "😏": "ভাবটা দেখছো? 😎",
  "😞": "মনটা আজ ভালো নেই! 💔",
  "🤫": "চুপ! গোপন কথা আছে! 🤐",
  "🍼": "দুধ খেয়ে ঘুমাও! 😂",
  "🤔": "ব্যাপারটা কী? 🧐",
  "🥰": "ভালোবাসা রইলো! ❤️",
  "🤦": "হায়রে কপাল! 🤦",
  "😘": "একটা চুমু নাও! 😘",
  "😑": "আর কিছু বলার নেই! 😒",
  "😢": "কেঁদো না, সব ঠিক হবে! ❤️",
  "🙊": "মুখ ফসকে বলে ফেলেছি! 🤭",
  "🤨": "সন্দেহ হচ্ছে কিন্তু! 🧐",
  "😡": "মাথা গরম করিস না! 😤",
  "🤬": "রাগটা একটু কমাও! 😡",
  "🙈": "লজ্জায় শেষ! 😂",
  "😍": "একদম প্রেমে পড়ে গেছি! ❤️",
  "😭": "কাঁদিস না রে ভাই! 💔",
  "😱": "এ কী দেখলাম! 😳",
  "😻": "মাশাআল্লাহ, কী ভালোবাসা! ❤️",
  "😿": "মনটা খারাপ! 🥺",
  "💔": "হৃদয়টা ভেঙে গেল! 💔",
  "🤣": "হাসতে হাসতে শেষ! 😂",
  "🥹": "একটু আবেগী হয়ে গেলাম! 🥺",
  "😩": "আর পারছি না! 😫",
  "🫣": "উঁকি দিয়ে দেখছি! 🤭",
  "🐸": "ব্যাঙ মামা হাজির! 🐸",
  "💋": "আদর রইলো! 😘",
  "🫦": "কী ব্যাপার! 😏",
  "😴": "শুভরাত্রি, ঘুমাও! 🌙",
  "🙏": "আল্লাহ ভরসা! ❤️",
  "😼": "আমাকে চেনো তো? 😎",
  "🖕": "দূরে গিয়ে বসো! 😒",
  "🥵": "উফফ, কী গরম! 🔥",
  "🙂": "মুখে হাসি, মনে কী? 🙂",
  "😒": "এইসব ভালো লাগে না! 😑",
  "😓": "বিপদে পড়ে গেছি! 😅",
  "🤧": "ঠান্ডা লেগেছে নাকি? 🤧",
  "🙄": "আবার শুরু হলো! 😒"
};

function download(url, redirects = 5) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith("https:") ? https : http;

    const req = client.get(url, res => {
      if ([301, 302, 303, 307, 308].includes(res.statusCode)) {
        const location = res.headers.location;
        res.resume();

        if (!location || redirects <= 0)
          return reject(new Error("Redirect error"));

        return resolve(download(new URL(location, url).href, redirects - 1));
      }

      if (res.statusCode !== 200) {
        res.resume();
        return reject(new Error("HTTP " + res.statusCode));
      }

      const chunks = [];
      let total = 0;

      res.on("data", chunk => {
        total += chunk.length;

        if (total > 15 * 1024 * 1024) {
          req.destroy(new Error("Audio too large"));
          return;
        }

        chunks.push(chunk);
      });

      res.on("end", () => {
        if (!total) return reject(new Error("Empty audio"));
        resolve(Buffer.concat(chunks));
      });

      res.on("error", reject);
    });

    req.setTimeout(30000, () => req.destroy(new Error("Timeout")));
    req.on("error", reject);
  });
}

const processing = new Set();

module.exports.handleEvent = async function ({ api, event }) {
  const body = event.body || "";
  if (!body || !event.threadID) return;

  const emoji = Object.keys(emojiAudioMap)
    .sort((a, b) => body.indexOf(a) - body.indexOf(b))
    .find(e => body.includes(e));

  if (!emoji) return;

  const lock = String(event.messageID || event.threadID);
  if (processing.has(lock)) return;
  processing.add(lock);

  let file;

  try {
    const list = emojiAudioMap[emoji];
    const url = list[Math.floor(Math.random() * list.length)];

    const buffer = await download(url);

    file = path.join(
      os.tmpdir(),
      "emoji_" + Date.now() + "_" +
      Math.random().toString(36).slice(2) + ".mp3"
    );

    fs.writeFileSync(file, buffer);

    const stream = fs.createReadStream(file);

    api.sendMessage(
      {
        body: captions[emoji] || "😂",
        attachment: stream
      },
      event.threadID,
      err => {
        if (err) console.error("Emoji send error:", err);

        if (file && fs.existsSync(file)) {
          fs.unlink(file, () => {});
        }

        processing.delete(lock);
      },
      event.messageID
    );

    api.setMessageReaction(emoji, event.messageID, () => {}, true);

  } catch (error) {
    console.error("Emoji Voice Error:", error.message);

    if (file && fs.existsSync(file)) {
      fs.unlink(file, () => {});
    }

    processing.delete(lock);
  }
};
