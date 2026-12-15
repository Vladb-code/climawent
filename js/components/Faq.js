import { CONFIG, store } from "../store.js";

export function Faq() {
  const { lang } = store.state;
  const t = CONFIG.i18n[lang];

  return `
    <section id="faq" class="section container-sm">
        <h2 class="section-title">${t.nav.faq}</h2>
        <div>
            ${CONFIG.faq
              .map(
                (f) => `
                <div class="faq-item">
                    <button class="faq-toggle">
                        <span>${f.q[lang]}</span>
                        <span>▼</span>
                    </button>
                    <div class="faq-answer">${f.a[lang]}</div>
                </div>
            `,
              )
              .join("")}
        </div>
    </section>`;
}
