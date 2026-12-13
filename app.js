(function () {
  "use strict";

  const data = window.ARCHIVE_DATA || { entries: [], collections: [], total: 0 };
  const entries = Array.isArray(data.entries) ? data.entries : [];
  const collections = Array.isArray(data.collections) ? data.collections : [];

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));
  const number = (value) => new Intl.NumberFormat("en-US").format(value || 0);
  const escapeHtml = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    }[character]));

  const collectionMeta = {
    "00_ARCHIVE_ADMINISTRATION": {
      title: "Control Room",
      glyph: "⌁",
      description: "Policies, provenance rules, naming standards, and the archive’s operating system.",
      accent: "var(--amber)",
    },
    "01_PRIMARY_SOURCE_DOCUMENTS": {
      title: "Primary Sources",
      glyph: "▣",
      description: "Agency-organised records from the rooms where the paper trail begins.",
      accent: "var(--cyan)",
    },
    "02_HISTORICAL_UFO_CASES": {
      title: "Historical Cases",
      glyph: "◌",
      description: "Older investigations, programmes, and the cases that built the mythology.",
      accent: "var(--violet)",
    },
    "03_MODERN_UAP_INCIDENTS": {
      title: "Modern Incidents",
      glyph: "⌁",
      description: "Contemporary encounters, sensor records, and high-interest incident files.",
      accent: "#7bd5ff",
    },
    "04_INTELLIGENCE_AND_DISCLOSURE": {
      title: "Disclosure",
      glyph: "◈",
      description: "FOIA releases, oversight, declassification, testimony, and intelligence history.",
      accent: "var(--red)",
    },
    "05_INTERNATIONAL_UAP_RECORDS": {
      title: "International",
      glyph: "◎",
      description: "A wider signal: records, reports, and archives from beyond the United States.",
      accent: "var(--amber)",
    },
    "06_RESEARCH_AND_ANALYSIS": {
      title: "Research Lab",
      glyph: "∿",
      description: "Crosswalks, timelines, evidence assessments, claims, and open questions.",
      accent: "#d4a8ff",
    },
    "07_SEARCHABLE_TEXT": {
      title: "Text Layer",
      glyph: "≡",
      description: "OCR, transcripts, extracted metadata, and the machine-readable layer.",
      accent: "#87e8ff",
    },
    "08_MEDIA_AND_SENSOR_DATA": {
      title: "Sensor Room",
      glyph: "◉",
      description: "Images, video, radar, sonar, and other visual or instrument records.",
      accent: "#ffad8d",
    },
    "09_SOURCE_REGISTERS": {
      title: "Source Registers",
      glyph: "▤",
      description: "Machine-readable indexes for relationships, URLs, duplicates, and missing records.",
      accent: "var(--cyan)",
    },
    "10_INTEGRITY_AND_AUDITING": {
      title: "Integrity",
      glyph: "⌬",
      description: "Hashes, manifests, validation trails, ingestion logs, and audit evidence.",
      accent: "#9be7b1",
    },
    "11_RESEARCH_PUBLICATIONS": {
      title: "Publications",
      glyph: "✦",
      description: "Reports, guides, chronologies, and finished research outputs.",
      accent: "var(--amber)",
    },
  };

  const formatLabel = {
    document: "DOCUMENT",
    image: "VISUAL",
    register: "REGISTER",
    archive: "PACKET",
    text: "TEXT",
    other: "FILE",
  };

  const state = {
    query: "",
    format: "all",
    collection: "all",
    sort: "signal",
    visible: 24,
  };

  function encodedPath(path) {
    return String(path)
      .split("/")
      .map((part) => encodeURIComponent(part))
      .join("/");
  }

  function githubLink(path) {
    return `https://github.com/Nortaq-PlayNexus/uap-ufo-archive/blob/main/${encodedPath(path)}`;
  }

  function rawLink(path) {
    return `https://raw.githubusercontent.com/Nortaq-PlayNexus/uap-ufo-archive/main/${encodedPath(path)}`;
  }

  function fileAccent(entry) {
    if (entry.format === "image") return "#ffad8d";
    if (entry.format === "register") return "var(--amber)";
    if (entry.format === "archive") return "var(--violet)";
    if (entry.format === "text") return "#87e8ff";
    return "var(--cyan)";
  }

  function setStats() {
    const stats = {
      total: entries.length,
      pdf: entries.filter((entry) => entry.extension === ".pdf").length,
      image: entries.filter((entry) => entry.format === "image").length,
      collection: collections.length,
    };

    Object.entries(stats).forEach(([key, value]) => {
      const target = $(`[data-stat="${key}"]`);
      if (target) target.textContent = number(value);
    });
  }

  function renderCollections() {
    const grid = $("#collectionGrid");
    const select = $("#collectionSelect");
    if (!grid || !select) return;

    grid.innerHTML = collections.map((collection, index) => {
      const meta = collectionMeta[collection.id] || {
        title: collection.title || collection.id.replace(/^\d+_/, "").replaceAll("_", " "),
        glyph: "＋",
        description: "A connected room in the public archive.",
        accent: "var(--cyan)",
      };

      return `
        <a class="collection-card" href="#explorer" data-collection-card="${escapeHtml(collection.id)}" style="--card-accent:${meta.accent}">
          <div class="collection-card__top">
            <span class="collection-card__index">${String(index).padStart(2, "0")} / ${String(collections.length).padStart(2, "0")}</span>
            <span class="collection-card__glyph" aria-hidden="true">${meta.glyph}</span>
          </div>
          <div class="collection-card__body">
            <h3>${escapeHtml(meta.title)}</h3>
            <p>${escapeHtml(meta.description)}</p>
          </div>
          <div class="collection-card__bottom">
            <span class="collection-card__count">${number(collection.count)} records</span>
            <span class="collection-card__open">OPEN ↘</span>
          </div>
        </a>
      `;
    }).join("");

    collections.forEach((collection) => {
      const option = document.createElement("option");
      option.value = collection.id;
      option.textContent = `${collectionMeta[collection.id]?.title || collection.title} · ${number(collection.count)}`;
      select.appendChild(option);
    });

    $$("[data-collection-card]").forEach((card) => {
      card.addEventListener("click", () => {
        state.collection = card.dataset.collectionCard;
        select.value = state.collection;
        state.visible = 24;
        renderResults();
      });
    });
  }

  function resultEntries() {
    const query = state.query.trim().toLowerCase();
    const filtered = entries.filter((entry) => {
      const matchesFormat = state.format === "all" || entry.format === state.format;
      const matchesCollection = state.collection === "all" || entry.collection === state.collection;
      const haystack = [
        entry.name,
        entry.path,
        entry.collection,
        entry.subgroup,
        entry.extension,
        entry.format,
      ].join(" ").toLowerCase();
      return matchesFormat && matchesCollection && (!query || haystack.includes(query));
    });

    return filtered.sort((a, b) => {
      if (state.sort === "az") return a.name.localeCompare(b.name);
      if (state.sort === "za") return b.name.localeCompare(a.name);
      if (state.sort === "type") return `${a.format}${a.name}`.localeCompare(`${b.format}${b.name}`);
      return `${a.collection}${a.subgroup}${a.name}`.localeCompare(`${b.collection}${b.subgroup}${b.name}`);
    });
  }

  function renderResults() {
    const grid = $("#resultGrid");
    const empty = $("#emptyState");
    const loadMore = $("#loadMore");
    const count = $("#resultCount");
    if (!grid || !empty || !loadMore || !count) return;

    const filtered = resultEntries();
    const visible = filtered.slice(0, state.visible);
    count.textContent = `${number(filtered.length)} matching record${filtered.length === 1 ? "" : "s"}`;

    empty.hidden = filtered.length !== 0;
    grid.innerHTML = visible.map((entry) => {
      const meta = collectionMeta[entry.collection];
      const title = meta?.title || entry.collection;
      return `
        <article class="result-card" style="--card-accent:${fileAccent(entry)}">
          <div class="result-card__head">
            <span class="file-type">${formatLabel[entry.format] || "FILE"}</span>
            <span class="file-meta">${escapeHtml(entry.extension || "record")}</span>
          </div>
          <a href="${githubLink(entry.path)}" target="_blank" rel="noreferrer">
            <h3 title="${escapeHtml(entry.name)}">${escapeHtml(entry.name)}</h3>
            <span class="result-path" title="${escapeHtml(entry.path)}">${escapeHtml(entry.path)}</span>
          </a>
          <div class="result-card__foot">
            <span class="result-sector">${escapeHtml(title)}</span>
            <a class="result-open" href="${githubLink(entry.path)}" target="_blank" rel="noreferrer" aria-label="Open ${escapeHtml(entry.name)}">↗</a>
          </div>
        </article>
      `;
    }).join("");

    loadMore.hidden = visible.length >= filtered.length || filtered.length === 0;
  }

  function galleryCandidates() {
    const preferred = [
      "01_PRIMARY_SOURCE_DOCUMENTS/CIA/00_JPG/t0001.jpg",
      "01_PRIMARY_SOURCE_DOCUMENTS/CIA/00_JPG/t0002.jpg",
      "01_PRIMARY_SOURCE_DOCUMENTS/CIA/00_JPG/t0003.jpg",
      "01_PRIMARY_SOURCE_DOCUMENTS/US_AIR_FORCE/Project_1794/project-1794-cover.webp",
      "01_PRIMARY_SOURCE_DOCUMENTS/US_AIR_FORCE/Project_1794/fig-1-cutaway.webp",
      "01_PRIMARY_SOURCE_DOCUMENTS/CIA/p69-03.png",
    ];
    const found = preferred.map((path) => entries.find((entry) => entry.path === path)).filter(Boolean);
    const fallback = entries.filter((entry) => ["jpg", "png", "webp"].some((ext) => entry.extension === `.${ext}`));
    return [...found, ...fallback.filter((entry) => !found.some((item) => item.path === entry.path))].slice(0, 6);
  }

  function renderGallery() {
    const grid = $("#galleryGrid");
    if (!grid) return;

    grid.innerHTML = galleryCandidates().map((entry) => `
      <a class="gallery-card" href="${githubLink(entry.path)}" target="_blank" rel="noreferrer">
        <img class="gallery-card__image" src="${rawLink(entry.path)}" alt="${escapeHtml(entry.name)}" loading="lazy" onerror="this.style.display='none'" />
        <span class="gallery-card__fallback" aria-hidden="true"></span>
        <span class="gallery-card__overlay">
          <strong>${escapeHtml(entry.name)}</strong>
          <span>${escapeHtml(entry.subgroup || entry.collection)} · open source</span>
        </span>
      </a>
    `).join("");
  }

  function setupControls() {
    const input = $("#searchInput");
    const clear = $("#clearSearch");
    const collection = $("#collectionSelect");
    const sort = $("#sortSelect");
    const loadMore = $("#loadMore");

    input?.addEventListener("input", (event) => {
      state.query = event.target.value;
      state.visible = 24;
      renderResults();
    });

    clear?.addEventListener("click", () => {
      state.query = "";
      if (input) input.value = "";
      input?.focus();
      renderResults();
    });

    collection?.addEventListener("change", (event) => {
      state.collection = event.target.value;
      state.visible = 24;
      renderResults();
    });

    sort?.addEventListener("change", (event) => {
      state.sort = event.target.value;
      renderResults();
    });

    $$("[data-format]").forEach((button) => {
      button.addEventListener("click", () => {
        state.format = button.dataset.format;
        state.visible = 24;
        $$("[data-format]").forEach((item) => item.classList.toggle("is-active", item === button));
        renderResults();
      });
    });

    loadMore?.addEventListener("click", () => {
      state.visible += 24;
      renderResults();
    });

    $$("[data-gallery-search]").forEach((link) => {
      link.addEventListener("click", () => {
        state.format = "image";
        state.collection = "all";
        state.visible = 24;
        $$("[data-format]").forEach((item) => item.classList.toggle("is-active", item.dataset.format === "image"));
        if (collection) collection.value = "all";
        renderResults();
      });
    });

    document.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        input?.focus();
      }
      if (event.key === "Escape" && document.activeElement === input) {
        clear?.click();
      }
    });
  }

  function setupNavigation() {
    const toggle = $("#navToggle");
    const nav = $("#mainNav");
    toggle?.addEventListener("click", () => {
      const open = nav?.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(Boolean(open)));
    });

    $$("#mainNav a").forEach((link) => {
      link.addEventListener("click", () => {
        nav?.classList.remove("is-open");
        toggle?.setAttribute("aria-expanded", "false");
      });
    });

    const signal = $("#signalToggle");
    signal?.addEventListener("click", () => {
      const quiet = document.body.classList.toggle("quiet-signal");
      signal.setAttribute("aria-pressed", String(!quiet));
      signal.lastChild.textContent = quiet ? " Quiet signal" : " Live signal";
      showToast(quiet ? "Ambient signal quieted." : "Live signal restored.");
    });
  }

  let toastTimer;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  function setupReveal() {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((items) => {
      items.forEach((item) => {
        if (item.isIntersecting) {
          item.target.classList.add("is-visible");
          observer.unobserve(item.target);
        }
      });
    }, { threshold: 0.08 });
    $$(".collection-card, .result-card, .gallery-card, .method-card").forEach((element) => observer.observe(element));
  }

  setStats();
  renderCollections();
  renderResults();
  renderGallery();
  setupControls();
  setupNavigation();
  setupReveal();
})();
