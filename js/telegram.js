import { CONFIG } from "./store.js";

export async function sendToTelegramBot(text) {
  const { botToken, chatId, phoneRaw } = CONFIG.brand;

  if (!botToken || botToken === "YOUR_BOT_TOKEN") {
    window.open(
      "https://wa.me" + phoneRaw + "?text=" + encodeURIComponent(text),
      "_blank",
    );
    return true;
  }

  try {
    const res = await fetch(
      "https://telegram.org" + botToken + "/sendMessage",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text: text }),
      },
    );
    return res.ok;
  } catch (e) {
    console.error(e);
    return false;
  }
}

export function openMessengerLink(platform, text) {
  const encoded = encodeURIComponent(text);
  const url =
    platform === "whatsapp"
      ? "https://wa.me" + CONFIG.brand.phoneRaw + "?text=" + encoded
      : "https://t.me" + CONFIG.brand.telegramUser + "?text=" + encoded;
  window.open(url, "_blank");
}
