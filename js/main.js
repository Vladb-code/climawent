import { CONFIG, store } from "./store.js";
import { sendToTelegramBot, openMessengerLink } from "./telegram.js";
import { Header } from "./components/Header.js";
import { Hero } from "./components/Hero.js";
import { Services } from "./components/Services.js";
import { Gallery } from "./components/Gallery.js";
import { Calculator } from "./components/Calculator.js";
import { Faq } from "./components/Faq.js";
import { Modals } from "./components/Modals.js";

function render() {
  const root = document.getElementById("root");
  root.innerHTML = `
        ${Header()}
        <main>
            ${Hero()}
            ${Services()}
            ${Gallery()}
            ${Calculator()}
            ${Faq()}
        </main>
        <footer class="footer">
            © ${new Date().getFullYear()} ${CONFIG.brand.name}${CONFIG.brand.accent} Batumi
        </footer>
        ${Modals()}
    `;
}

store.subscribe(render);

document.addEventListener("click", (e) => {
  const langBtn = e.target.closest("[data-lang]");
  if (langBtn) return store.setState({ lang: langBtn.dataset.lang });

  const tabBtn = e.target.closest("[data-tab]");
  if (tabBtn) return store.setState({ tab: tabBtn.dataset.tab });

  const pickBtn = e.target.closest("[data-pick]");
  if (pickBtn) {
    store.setState({ selectedService: pickBtn.dataset.pick });
    document
      .getElementById("calculator")
      ?.scrollIntoView({ behavior: "smooth" });
    return;
  }

  if (e.target.closest("#open-call-modal"))
    return store.setState({ modalCallOpen: true });
  if (e.target.closest("#close-call-modal"))
    return store.setState({ modalCallOpen: false });

  const faqBtn = e.target.closest(".faq-toggle");
  if (faqBtn) return faqBtn.parentElement.classList.toggle("open");

  const msgBtn = e.target.closest("[data-msg]");
  if (msgBtn) {
    const text = buildOrderText();
    openMessengerLink(msgBtn.dataset.msg, text);
  }
});

document.addEventListener("submit", async (e) => {
  e.preventDefault();
  const t = CONFIG.i18n[store.state.lang];

  if (e.target.id === "order-form") {
    const text = buildOrderText();
    const ok = await sendToTelegramBot(text);
    if (ok) {
      alert(t.alertSent);
      e.target.reset();
    }
  }

  if (e.target.id === "callback-form") {
    const name = document.getElementById("cb-name").value.trim();
    const phone = document.getElementById("cb-phone").value.trim();
    const text = `📞 Обратный звонок ClimaWent:\n• Имя: ${name}\n• Тел: ${phone}`;
    const ok = await sendToTelegramBot(text);
    if (ok) {
      store.setState({ modalCallOpen: false });
      alert(t.alertSent);
    }
  }
});

function buildOrderText() {
  const service = document.getElementById("f-service")?.value || "";
  const district = document.getElementById("f-district")?.value.trim() || "—";
  const contact = document.getElementById("f-contact")?.value.trim() || "—";
  const note = document.getElementById("f-note")?.value.trim() || "—";

  return `🛠 Новая заявка ClimaWent:\n• Услуга: ${service}\n• Район/ЖК: ${district}\n• Контакт: ${contact}\n• Детали: ${note}`;
}

render();
