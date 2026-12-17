import { CONFIG, store } from "../store.js";

export function Header() {
  const { lang } = store.state;
  const t = CONFIG.i18n[lang];
  const slash = String.fromCharCode(47);

  return `
    <header class="header cw-header">
        <div class="container header-inner">
            <a href="#" class="cw-logo">
                <span class="cw-logo-bar"></span>
                <div>
                    <div class="cw-logo-title">${CONFIG.brand.name}${CONFIG.brand.accent}</div>
                    <div class="cw-logo-sub">G E O R G I A</div>
                </div>
            </a>

            <nav class="nav cw-nav">
                <a href="#services">${t.nav.services}</a>
                <a href="#gallery">${t.nav.gallery}</a>
                <a href="#calculator">${t.nav.calc}</a>
                <a href="#faq">${t.nav.faq}</a>
            </nav>

            <div class="header-actions">
                <div class="cw-lang-box">
                    ${["ru", "ge", "en"]
                      .map(
                        (l, i) => `
                        ${i > 0 ? '<span class="cw-lang-sep">|</span>' : ""}
                        <button data-lang="${l}" class="cw-lang-btn ${lang === l ? "active" : ""}">${l.toUpperCase()}</button>
                    `,
                      )
                      .join("")}
                </div>
                <a href="https:${slash}${slash}wa.me${slash}${CONFIG.brand.phoneRaw}" target="_blank" class="wa-circle" title="WhatsApp">💬</a>
            </div>
        </div>
    </header>`;
}
