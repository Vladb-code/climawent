import { CONFIG, store } from "../store.js";

export function Header() {
  const { lang } = store.state;
  const t = CONFIG.i18n[lang];

  return `
    <header class="header">
        <div class="container header-inner">
            <a href="#" class="logo">
                <div class="logo-icon">❄️</div>
                <div>
                    <div class="logo-title">${CONFIG.brand.name}<span>${CONFIG.brand.accent}</span></div>
                    <div class="logo-sub">${t.location}</div>
                </div>
            </a>

            <nav class="nav">
                <a href="#services">${t.nav.services}</a>
                <a href="#gallery">${t.nav.gallery}</a>
                <a href="#calculator">${t.nav.calc}</a>
                <a href="#faq">${t.nav.faq}</a>
            </nav>

            <div class="header-actions">
                <div class="lang-switch">
                    ${["ru", "ge", "en"]
                      .map(
                        (l) => `
                        <button data-lang="${l}" class="lang-btn ${lang === l ? "active" : ""}">${l}</button>
                    `,
                      )
                      .join("")}
                </div>
                <a href="tel:+${CONFIG.brand.phoneRaw}" class="header-phone">${CONFIG.brand.phoneDisplay}</a>
                <a href="https://wa.me{CONFIG.brand.phoneRaw}" target="_blank" class="wa-circle" title="WhatsApp">💬</a>
            </div>
        </div>
    </header>`;
}
