(function () {
  "use strict";

  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const spotlightSection = document.getElementById("spotlight-section");
  const spotlightEpisode = document.getElementById("spotlight-episode");
  const spotlightCard = document.getElementById("spotlight-card");
  const filterList = document.getElementById("filter-list");
  const searchInput = document.getElementById("search-input");
  const archiveList = document.getElementById("archive-list");
  const resultMeta = document.getElementById("result-meta");
  const loadingBox = document.getElementById("state-loading");
  const errorBox = document.getElementById("state-error");
  const errorDetail = document.getElementById("error-detail");
  const emptyBox = document.getElementById("state-empty");
  const retryBtn = document.getElementById("retry-btn");
  const resetFilterBtn = document.getElementById("reset-filter-btn");
  const liveStatus = document.getElementById("live-status");

  const state = {
    query: "",
    category: "Semua",
    items: []
  };

  function announce(msg) {
    if (!liveStatus) return;
    liveStatus.textContent = "";
    window.setTimeout(() => {
      liveStatus.textContent = msg;
    }, 20);
  }

  function applyTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    if (themeBtn) {
      const isDark = next === "dark";
      themeBtn.setAttribute("aria-pressed", String(isDark));
      themeBtn.setAttribute("aria-label", isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap");
      themeBtn.textContent = isDark ? "Mode Terang" : "Mode Gelap";
    }
    try {
      window.localStorage.setItem("dkkk_z_theme", next);
    } catch (_) {
      // Ignore storage failures in restricted contexts
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = window.localStorage.getItem("dkkk_z_theme");
    } catch (_) {
      saved = null;
    }
    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      applyTheme("dark");
    } else {
      applyTheme("light");
    }
  }

  function applyProfile() {
    if (!window.BIO_PROFILE) return;
    const p = window.BIO_PROFILE;
    const handleEl = document.getElementById("profile-handle");
    const nameEl = document.getElementById("profile-name");
    const bioEl = document.getElementById("profile-bio");
    const tiktokEl = document.getElementById("tiktok-link");
    if (handleEl && p.handle) handleEl.textContent = p.handle;
    if (nameEl && p.name) nameEl.textContent = p.name;
    if (bioEl && p.bio) bioEl.textContent = p.bio;
    if (tiktokEl && p.tiktokUrl) tiktokEl.href = p.tiktokUrl;
  }

  async function copyText(text, btn) {
    const prev = btn.textContent;
    let ok = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch (_) {
        ok = false;
      }
    }
    if (!ok) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch (_) {
        ok = false;
      }
      document.body.removeChild(ta);
    }
    btn.textContent = ok ? "Tersalin" : "Gagal salin";
    announce(ok ? "Perintah disalin ke clipboard." : "Gagal menyalin perintah.");
    window.setTimeout(() => {
      btn.textContent = prev;
    }, 1800);
  }

  function renderSpotlight(items) {
    const feat = items.find((item) => item.featured) || items[0];
    if (!feat) {
      spotlightSection.hidden = true;
      return;
    }
    spotlightSection.hidden = false;
    spotlightEpisode.textContent = feat.episode || feat.category || "";
    spotlightCard.innerHTML = "";

    const top = document.createElement("div");
    top.className = "spotlight-top";

    const title = document.createElement("h3");
    title.className = "spotlight-title";
    title.textContent = feat.title;

    const sub = document.createElement("p");
    sub.className = "item-subtitle";
    sub.textContent = feat.subtitle || feat.url;

    const desc = document.createElement("p");
    desc.className = "item-desc";
    desc.textContent = feat.description;

    top.append(title, sub, desc);

    const actions = document.createElement("div");
    actions.className = "spotlight-actions";

    const link = document.createElement("a");
    link.className = "btn btn-primary";
    link.href = feat.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = feat.actionLabel || "Buka tautan";
    actions.appendChild(link);

    spotlightCard.append(top, actions);
  }

  function renderFilters(items) {
    const categories = ["Semua"];
    items.forEach((item) => {
      if (item.category && !categories.includes(item.category)) {
        categories.push(item.category);
      }
    });

    filterList.innerHTML = "";
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn";
      btn.textContent = cat;
      btn.setAttribute("aria-pressed", String(state.category === cat));
      btn.addEventListener("click", () => {
        state.category = cat;
        renderFilters(state.items);
        renderList();
      });
      filterList.appendChild(btn);
    });
  }

  function createArchiveCard(item) {
    const li = document.createElement("li");
    li.className = "archive-card";

    const top = document.createElement("div");

    const meta = document.createElement("div");
    meta.className = "card-meta-row";

    const cat = document.createElement("span");
    cat.className = "card-category";
    cat.textContent = item.category || "Tautan";

    const ep = document.createElement("span");
    ep.className = "card-episode";
    ep.textContent = item.episode || "";

    meta.append(cat, ep);

    const h3 = document.createElement("h3");
    h3.className = "card-title";
    h3.textContent = item.title;

    const sub = document.createElement("p");
    sub.className = "item-subtitle";
    sub.textContent = item.subtitle || item.url;

    const desc = document.createElement("p");
    desc.className = "item-desc";
    desc.textContent = item.description;

    top.append(meta, h3, sub, desc);

    const bottom = document.createElement("div");
    bottom.className = "card-actions-wrap";

    if (item.command) {
      const cmdBox = document.createElement("div");
      cmdBox.className = "cmd-box";

      const code = document.createElement("code");
      code.className = "cmd-text";
      code.textContent = item.command;

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "copy-btn";
      copyBtn.textContent = "Salin";
      copyBtn.setAttribute("aria-label", "Salin perintah install untuk " + item.title);
      copyBtn.addEventListener("click", () => copyText(item.command, copyBtn));

      cmdBox.append(code, copyBtn);
      bottom.appendChild(cmdBox);
    }

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const link = document.createElement("a");
    link.className = "btn btn-secondary";
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = item.actionLabel || "Buka tautan";
    actions.appendChild(link);

    bottom.appendChild(actions);
    li.append(top, bottom);
    return li;
  }

  function renderList() {
    const q = state.query.trim().toLowerCase();
    const filtered = state.items.filter((item) => {
      const matchCat = state.category === "Semua" || item.category === state.category;
      if (!matchCat) return false;
      if (!q) return true;
      const hay = [item.title, item.subtitle, item.description, item.category, item.episode]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    archiveList.innerHTML = "";
    resultMeta.textContent = filtered.length + " dari " + state.items.length + " link";

    if (filtered.length === 0) {
      emptyBox.hidden = false;
      archiveList.hidden = true;
      return;
    }

    emptyBox.hidden = true;
    archiveList.hidden = false;
    filtered.forEach((item) => {
      archiveList.appendChild(createArchiveCard(item));
    });
  }

  function readQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const cat = params.get("cat");
    if (q) {
      state.query = q;
      searchInput.value = q;
    }
    if (cat) {
      const found = state.items.find((i) => i.category && i.category.toLowerCase() === cat.toLowerCase());
      if (found) state.category = found.category;
    }
  }

  function boot() {
    initTheme();
    applyProfile();

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const cur = root.getAttribute("data-theme");
        applyTheme(cur === "dark" ? "light" : "dark");
      });
    }

    if (retryBtn) {
      retryBtn.addEventListener("click", () => window.location.reload());
    }

    if (resetFilterBtn) {
      resetFilterBtn.addEventListener("click", () => {
        state.query = "";
        state.category = "Semua";
        searchInput.value = "";
        renderFilters(state.items);
        renderList();
        searchInput.focus();
      });
    }

    loadingBox.hidden = false;
    errorBox.hidden = true;
    emptyBox.hidden = true;

    if (!Array.isArray(window.BIO_ITEMS)) {
      loadingBox.hidden = true;
      errorBox.hidden = false;
      errorDetail.textContent = "Data tautan di data/links.js tidak ditemukan atau tidak valid.";
      return;
    }

    state.items = window.BIO_ITEMS.filter((item) => item && item.title && item.url);
    loadingBox.hidden = true;

    readQueryParams();
    renderSpotlight(state.items);
    renderFilters(state.items);
    renderList();

    searchInput.addEventListener("input", (ev) => {
      state.query = ev.target.value;
      renderList();
    });
  }

  boot();
})();
