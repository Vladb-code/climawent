import { CONFIG, store } from "../store.js";

export function Gallery() {
  const { lang } = store.state;
  const t = CONFIG.i18n[lang];

  return `
    <section id="gallery" class="gallery-sec">
        <div class="container">
            <h2 class="section-title">${t.secGallery}</h2>
            <div class="cards-grid">
                ${CONFIG.gallery
                  .map(
                    (g) => `
                    <div class="gallery-item" style="background: ${g.bg}">
                        <div>${g.badge}</div>
                        <div class="gallery-caption">${g.title[lang]}</div>
                    </div>
                `,
                  )
                  .join("")}
            </div>
        </div>
    </section>`;
}
