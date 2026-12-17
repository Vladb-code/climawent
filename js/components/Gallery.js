import { CONFIG, store } from "../store.js";

export function Gallery() {
  const { lang } = store.state;
  const t = CONFIG.i18n[lang];

  if (!window.openWorkModal) {
    window.openWorkModal = (imgSrc, title, badge) => {
      let modal = document.getElementById("work-lightbox");
      if (!modal) {
        modal = document.createElement("div");
        modal.id = "work-lightbox";
        modal.style.cssText =
          "position:fixed;inset:0;background:rgba(15,23,42,0.92);z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;cursor:zoom-out;";
        modal.innerHTML = `
          <button id="work-lightbox-close" style="position:absolute;top:20px;right:24px;background:rgba(255,255,255,0.15);border:none;color:#fff;font-size:28px;width:44px;height:44px;border-radius:50%;cursor:pointer;line-height:1;">&times;</button>
          <img id="work-lightbox-img" src="" alt="" style="max-width:92vw;max-height:78vh;border-radius:12px;box-shadow:0 20px 40px rgba(0,0,0,0.5);object-fit:contain;cursor:default;">
          <div id="work-lightbox-badge" style="margin-top:14px;color:#38bdf8;font-size:14px;font-weight:600;"></div>
          <div id="work-lightbox-caption" style="margin-top:4px;color:#fff;font-size:18px;font-weight:600;text-align:center;"></div>
        `;
        document.body.appendChild(modal);

        modal.addEventListener("click", (e) => {
          if (e.target === modal || e.target.id === "work-lightbox-close") {
            modal.style.display = "none";
          }
        });
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape") modal.style.display = "none";
        });
      }

      document.getElementById("work-lightbox-img").src = imgSrc;
      document.getElementById("work-lightbox-badge").textContent = badge;
      document.getElementById("work-lightbox-caption").textContent = title;
      modal.style.display = "flex";
    };
  }

  return `
    <section id="gallery" class="gallery-sec">
        <div class="container">
            <h2 class="section-title">${t.secGallery}</h2>
            <div class="cards-grid">
                ${CONFIG.gallery
                  .map(
                    (g) => `
                    <div class="gallery-item" 
                         onclick="${g.img ? `window.openWorkModal('${g.img}', '${g.title[lang].replace(/'/g, "\\'")}', '${g.badge.replace(/'/g, "\\'")}')` : ""}"
                         style="position: relative; overflow: hidden; background: ${g.bg}; min-height: 240px; display: flex; flex-direction: column; justify-content: space-between; cursor: ${g.img ? "zoom-in" : "default"};">
                        ${
                          g.img
                            ? `<img src="${g.img}" alt="${g.title[lang]}" loading="lazy" onerror="this.style.display='none'" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0; transition: transform 0.3s ease;">`
                            : ""
                        }
                        <div style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(15,23,42,0.45) 0%, rgba(15,23,42,0.15) 45%, rgba(15,23,42,0.88) 100%); z-index: 1; pointer-events: none;"></div>
                        <div style="position: relative; z-index: 2; pointer-events: none;">${g.badge}</div>
                        <div class="gallery-caption" style="position: relative; z-index: 2; pointer-events: none;">${g.title[lang]}</div>
                    </div>
                `,
                  )
                  .join("")}
            </div>
        </div>
    </section>`;
}
