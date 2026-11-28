/* Community Connect website
   This file handles the notice board, notice form and sample translations.
   Notices are kept in the browser for the current visit only.
*/
const initialNotices = [
  {
    id: "water",
    title: "Scheduled water supply interruption",
    description:
      "Water supply will be temporarily unavailable on November 30, from 10:00 AM to 2:00 PM due to essential maintenance. Please store sufficient water in advance. For assistance, contact the community office.",
    category: "Emergency",
    language: "English",
    targetLanguage: "Hindi",
    publishDate: "2026-11-28",
    expiryDate: "2026-12-01",
    author: "Community Office",
    translations: {
      Hindi: {
        title: "निर्धारित जल आपूर्ति में बाधा",
        description:
          "आवश्यक रखरखाव के कारण 30 नवंबर को सुबह 10 बजे से दोपहर 2 बजे तक जल आपूर्ति बंद रहेगी। कृपया पहले से पर्याप्त पानी जमा कर लें। सहायता के लिए सामुदायिक कार्यालय से संपर्क करें।",
      },
      Punjabi: {
        title: "ਪਾਣੀ ਦੀ ਸਪਲਾਈ ਵਿੱਚ ਨਿਰਧਾਰਤ ਰੁਕਾਵਟ",
        description:
          "ਜ਼ਰੂਰੀ ਮੁਰੰਮਤ ਕਾਰਨ 30 ਨਵੰਬਰ ਨੂੰ ਸਵੇਰੇ 10 ਵਜੇ ਤੋਂ ਦੁਪਹਿਰ 2 ਵਜੇ ਤੱਕ ਪਾਣੀ ਦੀ ਸਪਲਾਈ ਬੰਦ ਰਹੇਗੀ। ਕਿਰਪਾ ਕਰਕੇ ਪਹਿਲਾਂ ਹੀ ਲੋੜੀਂਦਾ ਪਾਣੀ ਇਕੱਠਾ ਕਰ ਲਓ। ਮਦਦ ਲਈ ਕਮਿਊਨਿਟੀ ਦਫ਼ਤਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।",
      },
      French: {
        title: "Interruption prévue de l’alimentation en eau",
        description:
          "L’alimentation en eau sera interrompue le 30 novembre, de 10 h à 14 h, pour des travaux de maintenance. Veuillez prévoir une réserve d’eau suffisante. Pour toute assistance, contactez le bureau communautaire.",
      },
      Spanish: {
        title: "Interrupción programada del suministro de agua",
        description:
          "El suministro de agua estará interrumpido el 30 de noviembre, de 10:00 a 14:00, por mantenimiento. Guarde suficiente agua con antelación. Para obtener ayuda, contacte con la oficina comunitaria.",
      },
    },
  },
  {
    id: "gathering",
    title: "Come together for our community picnic",
    description:
      "Join your neighbors for an afternoon of good food, games, and great company at Central Park on December 5, from 12:00 PM to 4:00 PM. Bring a picnic blanket and a dish to share. Everyone is welcome!",
    category: "Community Event",
    language: "English",
    targetLanguage: "Punjabi",
    publishDate: "2026-11-27",
    expiryDate: "2026-12-06",
    author: "Residents Association",
    translations: {
      Hindi: {
        title: "हमारे सामुदायिक पिकनिक में शामिल हों",
        description:
          "5 दिसंबर को दोपहर 12 बजे से शाम 4 बजे तक सेंट्रल पार्क में पड़ोसियों के साथ भोजन और खेल का आनंद लें। एक चादर और साझा करने के लिए भोजन लाएँ। सभी का स्वागत है!",
      },
      Punjabi: {
        title: "ਸਾਡੀ ਕਮਿਊਨਿਟੀ ਪਿਕਨਿਕ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ",
        description:
          "5 ਦਸੰਬਰ ਨੂੰ ਦੁਪਹਿਰ 12 ਵਜੇ ਤੋਂ ਸ਼ਾਮ 4 ਵਜੇ ਤੱਕ ਸੈਂਟਰਲ ਪਾਰਕ ਵਿੱਚ ਗੁਆਂਢੀਆਂ ਨਾਲ ਭੋਜਨ ਅਤੇ ਖੇਡਾਂ ਦਾ ਆਨੰਦ ਲਓ। ਇੱਕ ਚਾਦਰ ਅਤੇ ਸਾਂਝਾ ਕਰਨ ਲਈ ਭੋਜਨ ਲਿਆਓ। ਸਾਰਿਆਂ ਦਾ ਸਵਾਗਤ ਹੈ!",
      },
      French: {
        title: "Retrouvons-nous pour un pique-nique de quartier",
        description:
          "Rejoignez vos voisins à Central Park le 5 décembre, de 12 h à 16 h, pour un après-midi de repas et de jeux. Apportez une couverture et un plat à partager. Tout le monde est le bienvenu !",
      },
      Spanish: {
        title: "Participa en nuestro pícnic comunitario",
        description:
          "Reúnete con tus vecinos en Central Park el 5 de diciembre, de 12:00 a 16:00, para disfrutar de comida y juegos. Trae una manta y un plato para compartir. ¡Todos son bienvenidos!",
      },
    },
  },
  {
    id: "classes",
    title: "Free evening classes for young learners",
    description:
      "Registration is now open for free after-school learning sessions at the Community Learning Center. Classes begin December 7 and run Monday to Thursday, 5:00 PM to 6:30 PM. Open to children aged 8–14.",
    category: "Education",
    language: "English",
    targetLanguage: "French",
    publishDate: "2026-11-26",
    expiryDate: "2026-12-07",
    author: "Learning Center",
    translations: {
      Hindi: {
        title: "बच्चों के लिए निःशुल्क शाम की कक्षाएँ",
        description:
          "सामुदायिक शिक्षा केंद्र में निःशुल्क कक्षाओं के लिए पंजीकरण शुरू हो गया है। कक्षाएँ 7 दिसंबर से सोमवार से गुरुवार शाम 5 बजे से 6:30 बजे तक चलेंगी। 8 से 14 वर्ष के बच्चों के लिए।",
      },
      Punjabi: {
        title: "ਬੱਚਿਆਂ ਲਈ ਮੁਫ਼ਤ ਸ਼ਾਮ ਦੀਆਂ ਕਲਾਸਾਂ",
        description:
          "ਕਮਿਊਨਿਟੀ ਲਰਨਿੰਗ ਸੈਂਟਰ ਵਿੱਚ ਮੁਫ਼ਤ ਕਲਾਸਾਂ ਲਈ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਸ਼ੁਰੂ ਹੈ। ਕਲਾਸਾਂ 7 ਦਸੰਬਰ ਤੋਂ ਸੋਮਵਾਰ ਤੋਂ ਵੀਰਵਾਰ ਸ਼ਾਮ 5 ਵਜੇ ਤੋਂ 6:30 ਵਜੇ ਤੱਕ ਹੋਣਗੀਆਂ। 8 ਤੋਂ 14 ਸਾਲ ਦੇ ਬੱਚਿਆਂ ਲਈ।",
      },
      French: {
        title: "Cours du soir gratuits pour les jeunes",
        description:
          "Les inscriptions aux cours gratuits du centre communautaire sont ouvertes. Les cours commencent le 7 décembre, du lundi au jeudi de 17 h à 18 h 30. Pour les enfants de 8 à 14 ans.",
      },
      Spanish: {
        title: "Clases vespertinas gratuitas para niños",
        description:
          "Ya están abiertas las inscripciones para clases gratuitas en el centro comunitario. Comienzan el 7 de diciembre, de lunes a jueves, de 17:00 a 18:30. Para niños de 8 a 14 años.",
      },
    },
  },
  {
    id: "library",
    title: "A little more time with your favorite books",
    description:
      "Our community library is extending its opening hours. Starting December 1, visit us Monday to Saturday from 9:00 AM to 7:00 PM. Library membership is free for all residents.",
    category: "General",
    language: "English",
    targetLanguage: "Spanish",
    publishDate: "2026-11-25",
    expiryDate: "2026-12-31",
    author: "Community Library",
  },
  {
    id: "cleanup",
    title: "A cleaner neighborhood starts with us",
    description:
      "Help us keep our neighborhood beautiful. Meet outside the community center on December 6 at 9:00 AM for our monthly clean-up drive. Gloves and collection bags will be provided.",
    category: "Community Event",
    language: "English",
    targetLanguage: "Hindi",
    publishDate: "2026-11-24",
    expiryDate: "2026-12-07",
    author: "Green Neighborhood Team",
  },
  {
    id: "health",
    title: "Free health check-up this Sunday",
    description:
      "Visit the community hall on December 6, from 10:00 AM to 3:00 PM for a free basic health screening. Local healthcare volunteers will offer blood pressure checks and general wellness advice.",
    category: "General",
    language: "English",
    targetLanguage: "Hindi",
    publishDate: "2026-11-23",
    expiryDate: "2026-12-07",
    author: "Community Health Team",
  },
];

// These variables keep track of the notices and the current page selection.
// Refreshing the page starts the list again.
let notices = initialNotices.map((notice) => ({ ...notice }));
let currentCategory = "All";
let selectedNoticeId = null;
let returnFocus = null;
const languageCodes = { English: "en", Hindi: "hi", Punjabi: "pa", French: "fr", Spanish: "es" };
// Find an HTML element using its ID.
function getElement(id) {
  return document.getElementById(id);
}

// Keep text entered by visitors safe before showing it on the page.
function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char],
  );
}
function formatDate(value) {
  return new Date(value + "T12:00:00").toLocaleDateString("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
function categoryClass(value) {
  return value.toLowerCase().replace(" ", "-");
}

// Show only the notices that match the search and selected filters.
function renderBoard() {
  const query = getElement("search").value.trim().toLowerCase();
  const language = getElement("language-filter").value;
  const filtered = notices.filter((notice) => {
    const matchesSearch = `${notice.title} ${notice.description} ${notice.author}`
      .toLowerCase()
      .includes(query);
    const matchesCategory = currentCategory === "All" || notice.category === currentCategory;
    const matchesLanguage =
      language === "All" ||
      notice.language === language ||
      Boolean(notice.translations?.[language]);
    return matchesSearch && matchesCategory && matchesLanguage;
  });
  getElement("count-label").textContent = `${notices.length} notices`;
  getElement("result-count").textContent =
    `${filtered.length} ${filtered.length === 1 ? "notice" : "notices"}`;
  getElement("notice-grid").innerHTML = filtered
    .map(
      (notice) => `
    <article class="notice-card ${categoryClass(notice.category)}">
      <div class="card-top"><span class="category-tag">${escapeHTML(notice.category)}</span></div>
      <div class="notice-date">Published ${formatDate(notice.publishDate)}</div>
      <h3>${escapeHTML(notice.title)}</h3><p class="card-description">${escapeHTML(notice.description)}</p>
      <div class="notice-author">${escapeHTML(notice.author)}</div>
      <div class="card-bottom"><span class="language-info">${escapeHTML(notice.language)} ${notice.translations ? '<span class="language-extra">+4</span>' : ""}</span><button class="btn link" type="button" data-read="${escapeHTML(notice.id)}" aria-label="Read more: ${escapeHTML(notice.title)}">Read more</button></div>
    </article>`,
    )
    .join("");
  if (filtered.length === 0) {
    getElement("notice-grid").innerHTML =
      '<div class="empty-state"><h3>No notices found</h3><p>Try a different search, category, or language.</p><button class="btn outline" type="button" id="clear-filters">Clear filters</button></div>';
    getElement("clear-filters").addEventListener("click", () => {
      getElement("search").value = "";
      getElement("language-filter").value = "All";
      setCategory("All");
    });
  }
  document
    .querySelectorAll("[data-read]")
    .forEach((button) =>
      button.addEventListener("click", () => openNotice(button.dataset.read, button)),
    );
}
function setCategory(category) {
  currentCategory = category;
  document.querySelectorAll("[data-category]").forEach((button) => {
    const active = button.dataset.category === category;
    button.className = `btn ${active ? "secondary" : "ghost"}`;
    button.setAttribute("aria-pressed", String(active));
  });
  renderBoard();
}

// Open the selected notice in a small dialog box.
function openNotice(id, trigger) {
  const notice = notices.find((item) => item.id === id);
  if (!notice) return;
  selectedNoticeId = id;
  returnFocus = trigger;
  getElement("delete-confirmation").hidden = true;
  getElement("detail-content").innerHTML =
    `<span class="category-tag ${categoryClass(notice.category)}">${escapeHTML(notice.category)}</span><h2 id="detail-title">${escapeHTML(notice.title)}</h2><p class="detail-byline">Published by ${escapeHTML(notice.author)} · ${formatDate(notice.publishDate)}</p><p class="full-description">${escapeHTML(notice.description)}</p><table class="notice-info"><caption class="sr-only">Notice information</caption><tbody><tr><th scope="row">Original language</th><td>${escapeHTML(notice.language)}</td></tr><tr><th scope="row">Publish date</th><td>${formatDate(notice.publishDate)}</td></tr><tr><th scope="row">Expiry date</th><td>${formatDate(notice.expiryDate)}</td></tr></tbody></table>`;
  getElement("notice-dialog").showModal();
}
getElement("close-dialog").addEventListener("click", () => getElement("notice-dialog").close());
getElement("notice-dialog").addEventListener("close", () => {
  if (returnFocus?.isConnected) returnFocus.focus();
  else getElement("search").focus();
});
getElement("delete-button").addEventListener("click", () => {
  getElement("delete-confirmation").hidden = false;
  getElement("cancel-delete").focus();
});
getElement("cancel-delete").addEventListener("click", () => {
  getElement("delete-confirmation").hidden = true;
  getElement("delete-button").focus();
});
getElement("confirm-delete").addEventListener("click", () => {
  notices = notices.filter((notice) => notice.id !== selectedNoticeId);
  renderBoard();
  updateTranslationOptions();
  getElement("notice-dialog").close();
  getElement("board-status").textContent = "Notice deleted.";
});
getElement("detail-translate").addEventListener("click", () => {
  const id = selectedNoticeId;
  getElement("notice-dialog").close();
  location.hash = "translate";
  updateTranslationOptions(id);
});

// Get the information entered in the form and check that it is valid.
getElement("notice-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const fields = Object.fromEntries(new FormData(form));
  const title = String(fields.title).trim();
  const description = String(fields.description).trim();
  let error = "";
  if (!title || !description) error = "Please add a title and description.";
  else if (!fields.publishDate || !fields.expiryDate) error = "Please select both dates.";
  else if (fields.expiryDate < fields.publishDate)
    error = "Expiry date must be on or after the publish date.";
  getElement("form-error").hidden = !error;
  getElement("form-error").textContent = error;
  if (error) return;
  const id =
    globalThis.crypto?.randomUUID?.() ||
    `notice-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  notices.unshift({ ...fields, id, title, description, author: "Community Member" });
  form.reset();
  getElement("publishDate").value = new Date().toISOString().slice(0, 10);
  getElement("search").value = "";
  getElement("language-filter").value = "All";
  setCategory("All");
  updateTranslationOptions(id);
  getElement("board-status").textContent = "Your notice is published and ready for your community.";
  location.hash = "notices";
});
getElement("publishDate").value = new Date().toISOString().slice(0, 10);

// Show a translation only when a sample has been added for that language.
function updateTranslationOptions(preferredId) {
  const oldId = preferredId || getElement("translate-notice").value;
  getElement("translate-notice").innerHTML = notices
    .map(
      (notice) => `<option value="${escapeHTML(notice.id)}">${escapeHTML(notice.title)}</option>`,
    )
    .join("");
  if (notices.some((notice) => notice.id === oldId)) getElement("translate-notice").value = oldId;
  renderOriginal();
}
function renderOriginal() {
  const notice = notices.find((item) => item.id === getElement("translate-notice").value);
  getElement("translate-button").disabled = !notice;
  getElement("original-language").textContent = notice?.language || "Original";
  getElement("original-copy").lang = languageCodes[notice?.language] || "en";
  getElement("original-copy").innerHTML = notice
    ? `<h2>${escapeHTML(notice.title)}</h2><p>${escapeHTML(notice.description)}</p>`
    : "<p>No notices available. Create a notice to get started.</p>";
  getElement("translation-copy").innerHTML =
    "<p>Choose a language to view the available sample translation.</p>";
}
getElement("translate-button").addEventListener("click", () => {
  const notice = notices.find((item) => item.id === getElement("translate-notice").value);
  if (!notice) return;
  const language = getElement("translate-language").value;
  getElement("result-language").textContent = language;
  getElement("translation-copy").lang = languageCodes[language];
  const sameLanguage = language === notice.language;
  const translation = sameLanguage ? notice : notice.translations?.[language];
  getElement("translation-copy").innerHTML = translation
    ? `<span class="sample-label">${sameLanguage ? "Original language — no translation needed" : "Sample translation"}</span><h2>${escapeHTML(translation.title)}</h2><p>${escapeHTML(translation.description)}</p>`
    : `<h2>No sample available</h2><p>A ${escapeHTML(language)} sample is not available for this notice. No live translation service is connected.</p>`;
});
getElement("translate-notice").addEventListener("change", renderOriginal);
getElement("translate-language").addEventListener("change", () => {
  getElement("result-language").textContent = getElement("translate-language").value;
});
getElement("search").addEventListener("input", renderBoard);
getElement("language-filter").addEventListener("change", renderBoard);
document
  .querySelectorAll("[data-category]")
  .forEach((button) =>
    button.addEventListener("click", () => setCategory(button.dataset.category)),
  );

// Change between the Home, Notice Board, Create and Translate sections.
function showView() {
  const requested = location.hash.slice(1);
  const view = ["home", "notices", "create", "translate"].includes(requested) ? requested : "home";
  getElement("home-view").hidden = view !== "home";
  getElement("board-view").hidden = view !== "home" && view !== "notices";
  getElement("create-view").hidden = view !== "create";
  getElement("translate-view").hidden = view !== "translate";
  getElement("board-title").firstChild.textContent = "Community Notice Board ";
  document.querySelectorAll(".nav-link").forEach((link) => {
    const active = link.hash === `#${view}`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.querySelector(".primary-nav").classList.remove("is-open");
  getElement("menu-button").setAttribute("aria-expanded", "false");
  getElement("menu-button").setAttribute("aria-label", "Open navigation");
  document.title = `${{ home: "Community Connect – Notice Translation Tool", notices: "Notice Board | Community Connect", create: "Create a Notice | Community Connect", translate: "Translate Notices | Community Connect" }[view]}`;
}
getElement("menu-button").addEventListener("click", () => {
  const open = document.querySelector(".primary-nav").classList.toggle("is-open");
  getElement("menu-button").setAttribute("aria-expanded", String(open));
  getElement("menu-button").setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
window.addEventListener("hashchange", showView);
renderBoard();
updateTranslationOptions();
showView();
