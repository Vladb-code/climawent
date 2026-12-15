import { CONFIG, store } from "../store.js";

export function Calculator() {
  const { lang, selectedService } = store.state;
  const t = CONFIG.i18n[lang];
  const allServices = [...CONFIG.services.ac, ...CONFIG.services.boiler];

  return `
    <section id="calculator" class="section container-sm">
        <div class="calc-box">
            <h2 class="calc-title">${t.calcTitle}</h2>
            <p class="calc-sub">${t.calcSub}</p>

            <form id="order-form" class="form-grid">
                <div>
                    <label class="form-label">${t.lblService}</label>
                    <select id="f-service" class="form-input">
                        ${allServices.map((s) => `<option value="${s.title[lang]} (${s.price})" ${s.id === selectedService ? "selected" : ""}>${s.title[lang]} (${s.price})</option>`).join("")}
                    </select>
                </div>
                <div>
                    <label class="form-label">${t.lblDistrict}</label>
                    <input type="text" id="f-district" placeholder="Orbi City, Батуми..." class="form-input">
                </div>
                <div>
                    <label class="form-label">${t.lblPhone}</label>
                    <input type="text" id="f-contact" required placeholder="+995..." class="form-input">
                </div>
                <div>
                    <label class="form-label">${t.lblNote}</label>
                    <input type="text" id="f-note" placeholder="Bosch / Midea..." class="form-input">
                </div>

                <div class="form-actions">
                    <button type="submit" class="btn-submit">✉️ ${t.btnSubmitSite}</button>
                    <button type="button" data-msg="whatsapp" class="btn-wa">💬 WhatsApp</button>
                    <button type="button" data-msg="telegram" class="btn-tg">✈️ Telegram</button>
                </div>
            </form>
        </div>
    </section>`;
}
