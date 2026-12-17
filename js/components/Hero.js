import { CONFIG, store } from "../store.js";

export function Hero() {
  const { lang, tab } = store.state;
  const t = CONFIG.i18n[lang];
  const isAc = tab === "ac";

  const heroContent = {
    ru: {
      titleTop: "ИНЖЕНЕРНЫЕ СИСТЕМЫ",
      titleBottom: "КОМПЛЕКСНЫЕ РЕШЕНИЯ",
      desc: "Вентиляция, кондиционирование, отопление и автоматизация жилых и коммерческих объектов в Батуми.",
      steps: ["ПРОЕКТИРОВАНИЕ", "ПОСТАВКА", "МОНТАЖ", "СЕРВИС"],
      btnPrimary: "Обсудить проект",
      btnSecondary: "Реализованные объекты",
    },
    ge: {
      titleTop: "საინჟინრო სისტემები",
      titleBottom: "კომპლექსური გადაწყვეტილებები",
      desc: "ვენტილაცია, კონდიცირება, გათბობა და ავტომატიზაცია საცხოვრებელი და კომერციული ობიექტებისთვის ბათუმში.",
      steps: ["პროექტირება", "მიწოდება", "მონტაჟი", "სერვისი"],
      btnPrimary: "პროექტის განხილვა",
      btnSecondary: "შესრულებული ობიექტები",
    },
    en: {
      titleTop: "ENGINEERING SYSTEMS",
      titleBottom: "TURNKEY SOLUTIONS",
      desc: "Ventilation, air conditioning, heating, and automation for residential and commercial buildings in Batumi.",
      steps: ["DESIGN", "SUPPLY", "INSTALLATION", "SERVICE"],
      btnPrimary: "Discuss a Project",
      btnSecondary: "Completed Projects",
    },
  }[lang];

  return `
    <section class="cw-hero">
        <div class="cw-hero-bg" style="background-image: url('img/hero-building.png');"></div>
        <div class="cw-hero-overlay"></div>

        <div class="container cw-hero-inner">
            <div class="cw-hero-left">
                <h1 class="cw-hero-title">
                    <span class="cw-title-white">${heroContent.titleTop}</span>
                    <span class="cw-title-sky">${heroContent.titleBottom}</span>
                </h1>
                <div class="cw-title-underline"></div>
                <p class="cw-hero-desc">${heroContent.desc}</p>

                <div class="cw-steps">
                    ${heroContent.steps
                      .map(
                        (s, idx) =>
                          `${idx > 0 ? '<span class="cw-step-sep">|</span>' : ""}<span>${s}</span>`,
                      )
                      .join("")}
                </div>

                <div class="cw-hero-btns">
                    <button id="open-call-modal" class="cw-btn-primary">${heroContent.btnPrimary}</button>
                    <a href="#gallery" class="cw-btn-outline">${heroContent.btnSecondary}</a>
                </div>
            </div>
        </div>
    </section>

    <section class="cw-live-bar">
        <div class="container cw-live-grid">
            <div class="climate-widget" style="margin-bottom: 0;">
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
    </section>`;
}
