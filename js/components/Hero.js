import { CONFIG, store } from "../store.js";

export function Hero() {
  const { lang, tab } = store.state;
  const t = CONFIG.i18n[lang];
  const isAc = tab === "ac";

  return `
    <section class="hero">
        <div class="container hero-grid">
            <div>
                <div class="badge"><span class="badge-dot"></span> ${t.badge}</div>
                <h1>${t.heroTitle}</h1>
                <p class="hero-sub">${t.heroSub}</p>
                <div class="hero-btns">
                    <a href="#calculator" class="btn-primary">${t.btnCalc} →</a>
                    <button id="open-call-modal" class="btn-secondary">📞 ${t.btnCall}</button>
                </div>
            </div>

            <div>
                <div class="climate-widget">
                    <div class="widget-tabs">
                        <button data-tab="ac" class="widget-tab ${isAc ? "active-ac" : ""}">${t.tabAc}</button>
                        <button data-tab="boiler" class="widget-tab ${!isAc ? "active-boiler" : ""}">${t.tabBoiler}</button>
                    </div>

                    ${
                      isAc
                        ? `
                        <div class="ac-unit">
                            <div class="ac-display">
                                <span class="ac-brand">CLIMAWENT INVERTER</span>
                                <span class="ac-temp">18°C ❄️</span>
                            </div>
                            <div class="ac-flap"></div>
                        </div>
                        <div class="air-flows">
                            <div class="air-wave"></div>
                            <div class="air-wave"></div>
                            <div class="air-wave"></div>
                            <div class="air-wave"></div>
                            <div class="air-wave"></div>
                        </div>
                    `
                        : `
                        <div class="boiler-unit">
                            <div class="boiler-window">
                                <div class="flame"></div>
                                <div class="flame"></div>
                                <div class="flame"></div>
                            </div>
                            <div class="boiler-panel">
                                <div style="font-size:0.75rem; font-weight:800; color:#475569; margin-bottom:4px;">CLIMAWENT ECO GAS</div>
                                <div class="boiler-temp">65°C 🔥</div>
                                <div style="font-size:0.72rem; color:#059669; font-weight:700; margin-top:4px;">● 1.4 bar OK</div>
                            </div>
                        </div>
                    `
                    }
                </div>

                <div class="stats-card">
                    <div class="stats-grid">
                        ${t.stats
                          .map(
                            (s) => `
                            <div class="stat-box">
                                <div class="stat-val">${s.val}</div>
                                <div class="stat-lbl">${s.label}</div>
                            </div>
                        `,
                          )
                          .join("")}
                    </div>
                    <a href="tel:+${CONFIG.brand.phoneRaw}" class="btn-dark-full">📞 ${CONFIG.brand.phoneDisplay}</a>
                </div>
            </div>
        </div>
    </section>`;
}
