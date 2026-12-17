import { CONFIG } from "./store.js";

export async function sendToTelegramBot(text) {
  const { botToken, chatId, phoneRaw } = CONFIG.brand;
  const slash = String.fromCharCode(47);

  if (!botToken || botToken === "YOUR_BOT_TOKEN") {
    window.open(
      "https:" +
        slash +
        slash +
        "wa.me" +
        slash +
        phoneRaw +
        "?text=" +
        encodeURIComponent(text),
      "_blank",
    );
    return true;
  }

  try {
    const apiUrl =
      "https:" +
      slash +
      slash +
      "api.telegram.org" +
      slash +
      "bot" +
      botToken +
      slash +
      "sendMessage";
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: text }),
    });
    return res.ok;
  } catch (e) {
    console.error(e);
    return false;
  }
}

export function openMessengerLink(platform, text) {
  const encoded = encodeURIComponent(text);
  const slash = String.fromCharCode(47);
  const url =
    platform === "whatsapp"
      ? "https:" +
        slash +
        slash +
        "wa.me" +
        slash +
        CONFIG.brand.phoneRaw +
        "?text=" +
        encoded
      : "https:" +
        slash +
        slash +
        "t.me" +
        slash +
        CONFIG.brand.telegramUser +
        "?text=" +
        encoded;
  window.open(url, "_blank");
}
