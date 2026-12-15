import { CONFIG, store } from "../store.js";

export function Modals() {
  const { modalCallOpen, lang } = store.state;
  const t = CONFIG.i18n[lang];

  return `
    <div id="call-modal" class="modal-overlay ${modalCallOpen ? "open" : ""}">
        <div class="modal-card">
            <button id="close-call-modal" class="modal-close">✕</button>
            <h3 style="font-size:1.3rem; font-weight:800;">${t.btnCall}</h3>
            <form id="callback-form" class="modal-form">
                <input type="text" id="cb-name" required placeholder="Имя / Name" class="modal-input">
                <input type="tel" id="cb-phone" required placeholder="+995..." class="modal-input">
                <button type="submit" class="btn-submit">${t.btnSubmitSite}</button>
            </form>
        </div>
    </div>`;
}
