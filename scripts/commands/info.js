
const fs = require("fs");
const path = require("path");

module.exports.config = {
  name: "info",
  version: "2.0.0",
  permission: 0,
  credits: "Emon",
  prefix: 'awto',
  description: "Bot owner info & uptime",
  category: "admin",
  usages: "info",
  cooldowns: 5,
  dependencies: { "moment-timezone": "" }
};

const INFO_IMG = path.join(__dirname, "Emon", "info.png");

module.exports.run = async function ({ api, event }) {
  const moment = require("moment-timezone");
  const { threadID, messageID } = event;

  const time = process.uptime();
  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = Math.floor(time % 60);

  const juswa = moment.tz("Asia/Dhaka")
    .format("DD/MM/YYYY hh:mm:ss A");

  const botname = global.config.BOTNAME || "ROBIUL-BOT";

  const body =
    `╭━━━ 👑 Oᴡɴᴇʀ Iɴғᴏ 👑 ━━━╮\n` +
    `│\n` +
    `│ 👤 Nᴀᴍᴇ       : Mᴏʜᴀᴍᴍᴀᴅ Rᴏʙɪᴜʟ\n` +
    `│ 🧸 Nɪᴄᴋ       : Rᴏʙɪᴜʟ\n` +
    `│ 🎂 Aɢᴇ        : 23+\n` +
    `│ 💘 Rᴇʟᴀᴛɪᴏɴ   : Sɪɴɢʟᴇ\n` +
    `│ 🎓 Pʀᴏғᴇssɪᴏɴ : Sᴛᴜᴅᴇɴᴛ + Jᴏʙ\n` +
    `│ 📚 Eᴅᴜᴄᴀᴛɪᴏɴ  : Pʀɪᴠᴀᴛᴇ\n` +
    `│ 🏡 Lᴏᴄᴀᴛɪᴏɴ   : 𝐃𝐡𝐚𝐤𝐚 - 𝐆𝐚𝐳𝐢𝐩𝐮𝐫\n` +
    `│\n` +
    `├━━━ 🔗 Cᴏɴᴛᴀᴄᴛ ━━━╮\n` +
    `│\n` +
    `│ 📘 Facebook  : fb.com/61594556540761\n` +
    `│ 💬 Messenger : m.me/61594556540761\n` +
    `│ 📞 WhatsApp  : wa.me/+9660572754616\n` +
    `│\n` +
    `╰━━━━━━━━━━━━━━━━━━╯\n\n` +
    `╭━━━ 🤖 Bᴏᴛ Sᴛᴀᴛᴜs ━━━╮\n` +
    `│\n` +
    `│ 🤖 Bᴏᴛ Nᴀᴍᴇ : ${botname}\n` +
    `│ 📅 Dᴀᴛᴇ    : ${juswa}\n` +
    `│ ⏳ Uᴘᴛɪᴍᴇ  : ${hours}h ${minutes}m ${seconds}s\n` +
    `│\n` +
    `╰━━━━━━━━━━━━━━━━━━╯\n\n` +
    `💎 Thanks for using ${botname}! ❤️`;

  if (fs.existsSync(INFO_IMG)) {
    return api.sendMessage(
      { body, attachment: fs.createReadStream(INFO_IMG) },
      threadID,
      messageID
    );
  }

  return api.sendMessage(body, threadID, messageID);
};
