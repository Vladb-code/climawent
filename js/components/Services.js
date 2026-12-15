import { CONFIG, store } from "../store.js";

export function Services() {
  const { lang, tab } = store.state;
  const t = CONFIG.i18n[lang];
  const items = CONFIG.services[tab];

  return `
    <section id="services" class="section container">
        <h2 class="section-title">${t.secServices}</h2>

        <div class="tabs-wrap">
            <div class="tabs-box">
                <button data-tab="ac" class="tab-btn ${tab === "ac" ? "active" : ""}">${t.tabAc}</button>
                <button data-tab="boiler" class="tab-btn ${tab === "boiler" ? "active" : ""}">${t.tabBoiler}</button>
            </div>
        </div>

        <div class="cards-grid">
            ${items
              .map(
                (item) => `
                <div class="service-card">
                    <div>
                        <div class="service-icon ${tab === "boiler" ? "amber" : ""}">${item.icon}</div>
                        <h3>${item.title[lang]}</h3>
                        <p>${item.desc[lang]}</p>
                    </div>
                    <div class="service-footer">
                        <span class="service-price">${item.price}</span>
                        <button data-pick="${item.id}" class="btn-select">${t.btnOrder}</button>
                    </div>
                </div>
            `,
              )
              .join("")}
        </div>
    </section>`;
}
