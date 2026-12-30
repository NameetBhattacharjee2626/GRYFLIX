/* ============================================================================
GRYFFLIX — Interactive App Logic
Flow: Sealed Letter → "Who dares to enter?" → Home (Gold Hero + 3 Rows)
→ Locked "Restricted Section" (Secret Date → Personal Video Message)
   ============================================================================ */

(function () {
  "use strict";

  const DATA = window.GRYFFLIX_DATA;
  if (!DATA) return;

  const STORAGE_KEYS = {
    myList: "gryfflix_my_list_v2",
    likes: "gryfflix_likes_v2",
    progress: "gryfflix_progress_v2",
    restrictedUnlocked: "gryfflix_restricted_unlocked_v1"
  };

  const SLIDESHOW_DURATION_MS = 6500;

  const state = {
    myList: loadJSON(STORAGE_KEYS.myList, []),
    likes: loadJSON(STORAGE_KEYS.likes, []),
    progress: loadJSON(STORAGE_KEYS.progress, {}),
    restrictedUnlocked: Boolean(loadJSON(STORAGE_KEYS.restrictedUnlocked, false)),
    activeView: "home",
    searchQuery: "",
    openItemId: null,
    openSeasonIndex: 0,
    player: {
      item: null,
      episodes: [],
      index: 0,
      isPhoto: false,
      autoplay: true,
      paused: false,
      photoElapsed: 0,
      photoTimer: null,
      lastTick: 0
    }
  };

  const catalogMap = new Map(DATA.catalog.map((item) => [item.id, item]));
  const $ = (id) => document.getElementById(id);

  const el = {
    // Intro stages
    letterScreen: $("letterScreen"),
    openingEyebrow: $("openingEyebrow"),
    envelopeBtn: $("envelopeBtn"),
    waxSealBtn: $("waxSealBtn"),
    waxStampLetter: $("waxStampLetter"),
    addressPrefix: $("addressPrefix"),
    envelopeRecipient: $("envelopeRecipient"),
    paperHeading: $("paperHeading"),
    paperSubtext: $("paperSubtext"),
    tapSealText: $("tapSealText"),

    profileScreen: $("profileScreen"),
    profileWordmark: $("profileWordmark"),
    profileTitle: $("profileTitle"),
    profileSubtitle: $("profileSubtitle"),
    enterProfileBtn: $("enterProfileBtn"),
    profileAvatarImg: $("profileAvatarImg"),
    profileHousePill: $("profileHousePill"),
    profileName: $("profileName"),

    appShell: $("appShell"),

    // Navbar
    navbar: $("navbar"),
    brandWordmark: $("brandWordmark"),
    brandLink: $("brandLink"),
    recipientInitial: $("recipientInitial"),
    navLinks: $("navLinks"),
    myListCount: $("myListCount"),
    mobileMenuBtn: $("mobileMenuBtn"),
    searchBox: $("searchBox"),
    searchToggle: $("searchToggle"),
    searchInput: $("searchInput"),
    searchClear: $("searchClear"),
    restrictedJumpBtn: $("restrictedJumpBtn"),

    // Hero
    heroSection: $("heroSection"),
    heroBackdrop: $("heroBackdrop"),
    heroVideo: $("heroVideo"),
    heroMuteBtn: $("heroMuteBtn"),
    heroEyebrowText: $("heroEyebrowText"),
    heroTitle: $("heroTitle"),
    heroMeta: $("heroMeta"),
    heroSynopsis: $("heroSynopsis"),
    heroPlayBtn: $("heroPlayBtn"),
    heroInfoBtn: $("heroInfoBtn"),
    heroListBtn: $("heroListBtn"),

    // Rows & Restricted Section
    rowsContainer: $("rowsContainer"),
    restrictedSection: $("restrictedSection"),
    restrictedCard: $("restrictedCard"),
    restrictedLockedView: $("restrictedLockedView"),
    restrictedUnlockedView: $("restrictedUnlockedView"),
    restrictedEyebrow: $("restrictedEyebrow"),
    restrictedTitle: $("restrictedTitle"),
    restrictedDesc: $("restrictedDesc"),
    restrictedForm: $("restrictedForm"),
    restrictedDateInput: $("restrictedDateInput"),
    restrictedFeedback: $("restrictedFeedback"),
    restrictedHint: $("restrictedHint"),
    restrictedUnlockedTitle: $("restrictedUnlockedTitle"),
    restrictedUnlockedMsg: $("restrictedUnlockedMsg"),
    restrictedPlayBtn: $("restrictedPlayBtn"),
    restrictedRelockBtn: $("restrictedRelockBtn"),

    // Grid View
    gridView: $("gridView"),
    gridEyebrow: $("gridEyebrow"),
    gridTitle: $("gridTitle"),
    catalogGrid: $("catalogGrid"),
    emptyState: $("emptyState"),
    clearFilterBtn: $("clearFilterBtn"),

    // Footer
    footerQuote: $("footerQuote"),
    footerCopy: $("footerCopy"),
    replayIntroBtn: $("replayIntroBtn"),

    // Detail Modal
    detailModal: $("detailModal"),
    modalClose: $("modalClose"),
    modalBackdrop: $("modalBackdrop"),
    modalPreviewVideo: $("modalPreviewVideo"),
    modalBadgeRow: $("modalBadgeRow"),
    modalTitle: $("modalTitle"),
    modalPlayBtn: $("modalPlayBtn"),
    modalPlayLabel: $("modalPlayLabel"),
    modalListBtn: $("modalListBtn"),
    modalLikeBtn: $("modalLikeBtn"),
    modalMetaLine: $("modalMetaLine"),
    modalDescription: $("modalDescription"),
    modalSideMeta: $("modalSideMeta"),
    seasonSelectWrap: $("seasonSelectWrap"),
    seasonSelect: $("seasonSelect"),
    episodesList: $("episodesList"),

    // Player
    playerOverlay: $("playerOverlay"),
    playerCloseBtn: $("playerCloseBtn"),
    playerSeriesTitle: $("playerSeriesTitle"),
    playerEpisodeTitle: $("playerEpisodeTitle"),
    playerAutoplayBtn: $("playerAutoplayBtn"),
    autoplayLabel: $("autoplayLabel"),
    playerEpisodesToggle: $("playerEpisodesToggle"),
    playerVideo: $("playerVideo"),
    playerPhotoWrap: $("playerPhotoWrap"),
    playerPhoto: $("playerPhoto"),
    captionDate: $("captionDate"),
    captionTitle: $("captionTitle"),
    captionDesc: $("captionDesc"),
    playerMissing: $("playerMissing"),
    missingTitle: $("missingTitle"),
    missingText: $("missingText"),
    playerPrevBtn: $("playerPrevBtn"),
    playerNextBtn: $("playerNextBtn"),
    progressWrap: $("progressWrap"),
    progressFill: $("progressFill"),
    progressThumb: $("progressThumb"),
    ctrlPlayPause: $("ctrlPlayPause"),
    iconPlay: $("iconPlay"),
    iconPause: $("iconPause"),
    ctrlBack10: $("ctrlBack10"),
    ctrlFwd10: $("ctrlFwd10"),
    ctrlMute: $("ctrlMute"),
    timeDisplay: $("timeDisplay"),
    speedSelect: $("speedSelect"),
    ctrlFullscreen: $("ctrlFullscreen"),
    playerDrawer: $("playerDrawer"),
    drawerCloseBtn: $("drawerCloseBtn"),
    drawerList: $("drawerList"),

    toast: $("toast")
  };

  // ── Helpers ───────────────────────────────────────────────────────────────
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage errors
    }
  }

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeDateDigits(input) {
    return String(input || "").replace(/\D/g, "");
  }

  function flattenEpisodes(item) {
    const list = [];
    (item.seasons || []).forEach((season, sIdx) => {
      (season.episodes || []).forEach((ep, eIdx) => {
        list.push({
          ...ep,
          seasonIndex: sIdx,
          seasonLabel: season.label,
          episodeNumber: eIdx + 1
        });
      });
    });
    return list;
  }

  function getItemProgress(item) {
    const saved = state.progress[item.id];
    if (saved && typeof saved.percent === "number") return saved.percent;
    return item.defaultProgress || 0;
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const mins = Math.floor(sec / 60);
    const rem = Math.floor(sec % 60);
    return `${mins}:${rem.toString().padStart(2, "0")}`;
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2400);
  }

  function updateMyListBadge() {
    const count = state.myList.length;
    el.myListCount.textContent = String(count);
    el.myListCount.hidden = count === 0;
  }

  function setToggleIcon(btn, isActive, type = "plus") {
    btn.classList.toggle("active", isActive);
    if (type === "plus") {
      btn.innerHTML = isActive
        ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg>`;
    } else {
      btn.innerHTML = isActive
        ? `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.4l-1.45-1.32C5.4 14.36 2 11.28 2 7.5A4.5 4.5 0 0 1 6.5 3c1.74 0 3.41.81 4.5 2.09A5.99 5.99 0 0 1 15.5 3 4.5 4.5 0 0 1 20 7.5c0 3.78-3.4 6.86-8.55 11.54L12 20.4z"/></svg>`
        : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20.4l-1.45-1.32C5.4 14.36 2 11.28 2 7.5A4.5 4.5 0 0 1 6.5 3c1.74 0 3.41.81 4.5 2.09A5.99 5.99 0 0 1 15.5 3 4.5 4.5 0 0 1 20 7.5c0 3.78-3.4 6.86-8.55 11.54L12 20.4z"/></svg>`;
    }
  }

  function toggleMyList(itemId) {
    const idx = state.myList.indexOf(itemId);
    if (idx === -1) {
      state.myList.unshift(itemId);
      showToast("Added to My List");
    } else {
      state.myList.splice(idx, 1);
      showToast("Removed from My List");
    }
    saveJSON(STORAGE_KEYS.myList, state.myList);
    updateMyListBadge();
    syncActionButtons();
    if (state.activeView === "mylist") renderGridView();
  }

  function toggleLike(itemId) {
    const idx = state.likes.indexOf(itemId);
    if (idx === -1) {
      state.likes.push(itemId);
      showToast("Saved to Favorites ♥");
    } else {
      state.likes.splice(idx, 1);
      showToast("Removed from Favorites");
    }
    saveJSON(STORAGE_KEYS.likes, state.likes);
    syncActionButtons();
  }

  function syncActionButtons() {
    setToggleIcon(el.heroListBtn, state.myList.includes(DATA.hero.itemId), "plus");
    if (state.openItemId) {
      setToggleIcon(el.modalListBtn, state.myList.includes(state.openItemId), "plus");
      setToggleIcon(el.modalLikeBtn, state.likes.includes(state.openItemId), "heart");
    }
    document.querySelectorAll("[data-list-id]").forEach((btn) => {
      const id = btn.getAttribute("data-list-id");
      setToggleIcon(btn, state.myList.includes(id), "plus");
    });
  }

  // ── Opening Sequence (Letter → Profile → Home) ────────────────────────────
  function initIntroScreens() {
    const letter = DATA.openingLetter;
    const prof = DATA.profileScreen;
    const s = DATA.site;

    el.openingEyebrow.textContent = letter.eyebrow;
    el.addressPrefix.textContent = letter.addressedToLabel;
    el.envelopeRecipient.textContent = letter.recipientLine;
    el.waxStampLetter.textContent = letter.stampLetter || s.recipientInitial || "G";
    el.paperHeading.textContent = letter.letterHeading;
    el.paperSubtext.textContent = letter.letterSubtext;
    el.tapSealText.textContent = letter.tapPrompt;

    el.profileWordmark.textContent = s.brandName;
    el.profileTitle.textContent = prof.title;
    el.profileSubtitle.textContent = prof.subtitle;
    el.profileAvatarImg.onerror = () => {
      el.profileAvatarImg.onerror = null;
      el.profileAvatarImg.src = "media/hero-common-room.jpg";
    };
    el.profileAvatarImg.src = prof.profile.avatarImage;
    el.profileAvatarImg.alt = prof.profile.name;
    el.profileHousePill.textContent = prof.profile.tag;
    el.profileName.textContent = prof.profile.name;

    if (!letter.enabled && !prof.enabled) {
      revealApp();
      return;
    }

    if (letter.enabled) {
      el.letterScreen.hidden = false;
      el.profileScreen.hidden = true;
      el.appShell.hidden = true;
      document.body.classList.add("intro-locked");
    } else {
      el.letterScreen.hidden = true;
      el.profileScreen.hidden = false;
      el.appShell.hidden = true;
      document.body.classList.add("intro-locked");
    }
  }

  let openingInProgress = false;
  function openSealedLetter() {
    if (openingInProgress) return;
    openingInProgress = true;
    el.envelopeBtn.classList.add("opening");

    setTimeout(() => {
      el.letterScreen.classList.add("fade-out");
      setTimeout(() => {
        el.letterScreen.hidden = true;
        el.letterScreen.classList.remove("fade-out");
        el.envelopeBtn.classList.remove("opening");
        openingInProgress = false;

        if (DATA.profileScreen.enabled) {
          el.profileScreen.hidden = false;
        } else {
          revealApp();
        }
      }, 620);
    }, 1050);
  }

  function enterProfile() {
    el.profileScreen.classList.add("fade-out");
    setTimeout(() => {
      el.profileScreen.hidden = true;
      el.profileScreen.classList.remove("fade-out");
      revealApp();
    }, 520);
  }

  function revealApp() {
    el.appShell.hidden = false;
    document.body.classList.remove("intro-locked");
    window.scrollTo({ top: 0 });
    if (DATA.hero.video && !el.heroVideo.hidden) {
      el.heroVideo.play().catch(() => {});
    }
  }

  function replayOpening() {
    window.scrollTo({ top: 0, behavior: "smooth" });
    el.appShell.hidden = true;
    el.profileScreen.hidden = true;
    el.envelopeBtn.classList.remove("opening");
    el.letterScreen.classList.remove("fade-out");
    el.letterScreen.hidden = false;
    document.body.classList.add("intro-locked");
  }

  // ── Branding & Hero ───────────────────────────────────────────────────────
  function initBranding() {
    const s = DATA.site;
    document.title = `${s.brandName} — ${s.brandTagline}`;
    el.brandWordmark.textContent = s.brandName;
    el.recipientInitial.textContent = s.recipientInitial || "G";
    el.footerQuote.textContent = s.footerQuote;
    el.footerCopy.textContent = `${s.brandName} • ${s.house} House Edition • Est. ${s.sinceYear} for ${s.recipientName}`;
    updateMyListBadge();
  }

  function initHero() {
    const h = DATA.hero;
    el.heroBackdrop.src = h.backdrop;
    el.heroBackdrop.alt = h.title;
    el.heroEyebrowText.textContent = h.eyebrow;
    el.heroTitle.textContent = h.title;
    el.heroSynopsis.textContent = h.synopsis;

    el.heroMeta.innerHTML = `
      <span class="match-tag">${escapeHTML(h.match)}</span>
      <span>${escapeHTML(h.year)}</span>
      <span class="meta-pill">${escapeHTML(h.badge)}</span>
      <span>${escapeHTML(h.seasonsLabel)}</span>
      <span class="meta-pill">${escapeHTML(DATA.site.house)}</span>
    `;

    if (h.video) {
      el.heroVideo.src = h.video;
      el.heroVideo.hidden = false;
      el.heroMuteBtn.hidden = false;
      el.heroVideo.play().catch(() => {
        el.heroVideo.hidden = true;
        el.heroMuteBtn.hidden = true;
      });
    } else {
      el.heroVideo.hidden = true;
      el.heroMuteBtn.hidden = true;
    }

    el.heroPlayBtn.onclick = () => {
      const item = catalogMap.get(h.itemId);
      if (item) openPlayer(item, 0);
    };
    el.heroInfoBtn.onclick = () => {
      const item = catalogMap.get(h.itemId);
      if (item) openDetailModal(item.id);
    };
    el.heroListBtn.onclick = () => toggleMyList(h.itemId);
    setToggleIcon(el.heroListBtn, state.myList.includes(h.itemId), "plus");

    el.heroMuteBtn.onclick = () => {
      el.heroVideo.muted = !el.heroVideo.muted;
      el.heroMuteBtn.style.borderColor = el.heroVideo.muted ? "" : "var(--gold-bright)";
    };
  }

  // ── Restricted Section Finale ─────────────────────────────────────────────
  function initRestrictedSection() {
    const r = DATA.restrictedSection;
    el.restrictedEyebrow.textContent = r.eyebrow;
    el.restrictedTitle.textContent = r.title;
    el.restrictedDesc.textContent = r.lockedDescription;
    el.restrictedDateInput.placeholder = r.placeholder || "DD / MM / YYYY";
    el.restrictedHint.textContent = r.hint || "";
    el.restrictedUnlockedTitle.textContent = r.unlockedTitle;
    el.restrictedUnlockedMsg.textContent = r.unlockedMessage;
    renderRestrictedState();
  }

  function renderRestrictedState() {
    el.restrictedLockedView.hidden = state.restrictedUnlocked;
    el.restrictedUnlockedView.hidden = !state.restrictedUnlocked;
  }

  function handleRestrictedUnlock(e) {
    e.preventDefault();
    const r = DATA.restrictedSection;
    const entered = normalizeDateDigits(el.restrictedDateInput.value);
    const expected = normalizeDateDigits(r.secretDate);

    if (entered && entered === expected) {
      state.restrictedUnlocked = true;
      saveJSON(STORAGE_KEYS.restrictedUnlocked, true);
      el.restrictedFeedback.textContent = "";
      el.restrictedDateInput.value = "";
      renderRestrictedState();
      showToast("Restricted Section unlocked ✨");
    } else {
      el.restrictedFeedback.textContent = r.wrongDateMessage;
      el.restrictedCard.classList.remove("shake");
      void el.restrictedCard.offsetWidth; // restart animation
      el.restrictedCard.classList.add("shake");
    }
  }

  function playRestrictedMessage() {
    const vm = DATA.restrictedSection.videoMessage;
    const secretShow = {
      id: vm.id,
      title: DATA.restrictedSection.title,
      backdrop: vm.poster,
      seasons: [
        {
          id: "rs-s1",
          label: "Personal Message",
          episodes: [
            {
              id: vm.id,
              title: vm.title,
              type: "video",
              src: vm.src,
              poster: vm.poster,
              duration: "Personal Video",
              date: vm.date,
              description: vm.note
            }
          ]
        }
      ]
    };
    openPlayer(secretShow, 0);
  }

  // ── Cards & Rows ──────────────────────────────────────────────────────────
  function createCard(item, options = {}) {
    const card = document.createElement("article");
    card.className = `card${options.poster ? " poster" : ""}`;
    card.tabIndex = 0;

    const totalEps = flattenEpisodes(item).length;
    const epLabel = totalEps === 1 ? "1 Episode" : `${totalEps} Episodes`;
    const progressPct = options.showProgress ? getItemProgress(item) : 0;
    const inList = state.myList.includes(item.id);

    card.innerHTML = `
      <div class="card-media">
        <img src="${options.poster ? item.poster : item.backdrop}" alt="${escapeHTML(item.title)}"${options.eager ? "" : ` loading="lazy"`} />
        ${item.badge ? `<span class="card-tag">${escapeHTML(item.badge)}</span>` : ""}
        <div class="card-play-overlay">
          <div class="card-play-circle" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.97-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z" />
            </svg>
          </div>
        </div>
      </div>
      <div class="card-body">
        <div class="card-title-row">
          <h3 class="card-title">${escapeHTML(item.title)}</h3>
          <div class="card-mini-actions">
            <button class="mini-btn${inList ? " active" : ""}" data-list-id="${item.id}" title="Toggle My List" aria-label="Toggle My List"></button>
          </div>
        </div>
        <div class="card-meta">
          <span class="card-match">${escapeHTML(item.match)}</span>
          <span>•</span>
          <span>${epLabel}</span>
        </div>
        ${
          options.showProgress
            ? `<div class="card-progress" aria-label="Progress ${Math.round(progressPct)}%"><div class="card-progress-fill" style="width:${Math.min(100, Math.max(4, progressPct))}%"></div></div>`
            : ""
        }
      </div>
    `;

    const listBtn = card.querySelector("[data-list-id]");
    setToggleIcon(listBtn, inList, "plus");
    listBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMyList(item.id);
    });

    card.addEventListener("click", () => openDetailModal(item.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDetailModal(item.id);
      }
    });

    return card;
  }

  function renderRows() {
    el.rowsContainer.innerHTML = "";

    DATA.rows.forEach((row, rowIndex) => {
      const items = row.itemIds.map((id) => catalogMap.get(id)).filter(Boolean);
      if (!items.length) return;

      const section = document.createElement("section");
      section.className = "row-section";

      const header = document.createElement("div");
      header.className = "row-header";
      header.innerHTML = `
        <div class="row-header-left">
          <h2 class="row-title">${escapeHTML(row.title)}</h2>
          ${row.subtitle ? `<span class="row-subtitle">${escapeHTML(row.subtitle)}</span>` : ""}
        </div>
      `;
      section.appendChild(header);

      const shell = document.createElement("div");
      shell.className = "carousel-shell";

      const prevBtn = document.createElement("button");
      prevBtn.className = "carousel-arrow prev";
      prevBtn.ariaLabel = "Scroll left";
      prevBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M15 18l-6-6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

      const nextBtn = document.createElement("button");
      nextBtn.className = "carousel-arrow next";
      nextBtn.ariaLabel = "Scroll right";
      nextBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M9 18l6-6-6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

      const track = document.createElement("div");
      track.className = "row-track";

      items.forEach((item) => {
        track.appendChild(
          createCard(item, {
            poster: row.layout === "poster",
            showProgress: row.layout === "progress",
            eager: rowIndex === 0
          })
        );
      });

      prevBtn.addEventListener("click", () => {
        track.scrollBy({ left: -Math.max(300, track.clientWidth * 0.78), behavior: "smooth" });
      });
      nextBtn.addEventListener("click", () => {
        track.scrollBy({ left: Math.max(300, track.clientWidth * 0.78), behavior: "smooth" });
      });

      shell.append(prevBtn, track, nextBtn);
      section.appendChild(shell);
      el.rowsContainer.appendChild(section);
    });
  }

  // ── Navigation / Grid View / Search ───────────────────────────────────────
  function setView(view) {
    state.activeView = view;
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.view === view);
    });
    el.navLinks.classList.remove("open");

    const showHome = view === "home" && !state.searchQuery.trim();
    el.heroSection.hidden = !showHome;
    el.rowsContainer.hidden = !showHome;
    el.restrictedSection.hidden = !showHome;
    el.gridView.hidden = showHome;

    if (showHome) {
      renderRows();
    } else {
      renderGridView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function renderGridView() {
    const q = state.searchQuery.trim().toLowerCase();
    let items = DATA.catalog.slice();
    let eyebrow = "COLLECTION";
    let title = "All Moments";

    if (q) {
      eyebrow = "SEARCH RESULTS";
      title = `Results for "${state.searchQuery.trim()}"`;
      items = items.filter((item) => {
        const epText = flattenEpisodes(item)
          .map((ep) => `${ep.title} ${ep.description}`)
          .join(" ");
        const hay = `${item.title} ${item.description} ${(item.genres || []).join(" ")} ${item.mood || ""} ${epText}`.toLowerCase();
        return hay.includes(q);
      });
    } else if (state.activeView === "first-spells") {
      eyebrow = "EARLY DAYS";
      title = "First Spells";
      items = items.filter((i) => i.navGroup === "first-spells");
    } else if (state.activeView === "photos") {
      eyebrow = "PHOTOS";
      title = "Memories Under Enchantment";
      items = items.filter((i) => i.navGroup === "photos");
    } else if (state.activeView === "jokes") {
      eyebrow = "Funny Moments";
      title = "Mischief Managed by Us";
      items = items.filter((i) => i.navGroup === "jokes");
    } else if (state.activeView === "mylist") {
      eyebrow = "SAVED FOR LATER";
      title = "My List";
      items = state.myList.map((id) => catalogMap.get(id)).filter(Boolean);
    }

    el.gridEyebrow.textContent = eyebrow;
    el.gridTitle.textContent = title;
    el.catalogGrid.innerHTML = "";

    if (!items.length) {
      el.emptyState.hidden = false;
      return;
    }

    el.emptyState.hidden = true;
    items.forEach((item) => {
      el.catalogGrid.appendChild(createCard(item, { showProgress: getItemProgress(item) > 0 }));
    });
  }

  // ── Detail Modal ──────────────────────────────────────────────────────────
  function openDetailModal(itemId) {
    const item = catalogMap.get(itemId);
    if (!item) return;

    state.openItemId = item.id;
    state.openSeasonIndex = 0;

    el.modalBackdrop.src = item.backdrop;
    el.modalBackdrop.alt = item.title;
    el.modalPreviewVideo.hidden = true;
    el.modalPreviewVideo.pause();
    el.modalTitle.textContent = item.title;
    el.modalDescription.textContent = item.description;

    el.modalBadgeRow.innerHTML = `
      ${item.isOriginal ? `<span class="meta-pill">GRYFFINDOR ORIGINAL</span>` : ""}
      ${item.badge ? `<span class="meta-pill">${escapeHTML(item.badge)}</span>` : ""}
    `;

    el.modalMetaLine.innerHTML = `
      <span class="match-tag">${escapeHTML(item.match)}</span>
      <span>${escapeHTML(item.year)}</span>
      <span class="meta-pill">${escapeHTML(item.quality || "HD")}</span>
      <span class="meta-pill">${escapeHTML(item.rating || "FOREVER")}</span>
    `;

    el.modalSideMeta.innerHTML = `
      <div><span class="label">Cast:</span> ${escapeHTML(item.cast || DATA.site.recipientName)}</div>
      <div><span class="label">Genres:</span> ${escapeHTML((item.genres || []).join(", "))}</div>
      <div><span class="label">Vibe:</span> ${escapeHTML(item.mood || "Magical")}</div>
    `;

    const savedEpIdx = state.progress[item.id]?.episodeIndex || 0;
    const allEps = flattenEpisodes(item);
    el.modalPlayLabel.textContent = savedEpIdx > 0 && allEps[savedEpIdx] ? `Resume Ep. ${savedEpIdx + 1}` : "Play";
    el.modalPlayBtn.onclick = () => openPlayer(item, Math.min(savedEpIdx, Math.max(0, allEps.length - 1)));

    setToggleIcon(el.modalListBtn, state.myList.includes(item.id), "plus");
    el.modalListBtn.onclick = () => toggleMyList(item.id);
    setToggleIcon(el.modalLikeBtn, state.likes.includes(item.id), "heart");
    el.modalLikeBtn.onclick = () => toggleLike(item.id);

    const seasons = item.seasons || [];
    el.seasonSelect.innerHTML = "";
    seasons.forEach((season, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = season.label;
      el.seasonSelect.appendChild(opt);
    });
    el.seasonSelectWrap.hidden = seasons.length <= 1;
    el.seasonSelect.onchange = () => {
      state.openSeasonIndex = Number(el.seasonSelect.value);
      renderEpisodesList(item);
    };

    renderEpisodesList(item);
    el.detailModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function renderEpisodesList(item) {
    const seasons = item.seasons || [];
    const season = seasons[state.openSeasonIndex] || seasons[0];
    el.episodesList.innerHTML = "";
    if (!season) return;

    let offset = 0;
    for (let i = 0; i < state.openSeasonIndex; i++) {
      offset += (seasons[i].episodes || []).length;
    }

    const lastEpIdx = state.progress[item.id]?.episodeIndex;

    (season.episodes || []).forEach((ep, idx) => {
      const flatIdx = offset + idx;
      const row = document.createElement("div");
      row.className = `episode-row${lastEpIdx === flatIdx ? " last-watched" : ""}`;
      row.innerHTML = `
        <div class="ep-num">${idx + 1}</div>
        <div class="ep-thumb">
          <img src="${ep.poster || ep.src || item.backdrop}" alt="${escapeHTML(ep.title)}" loading="lazy" />
          <div class="ep-play-badge"><span>&#9658;</span></div>
          <span class="ep-type-pill">${ep.type === "video" ? "VIDEO" : "PHOTO"}</span>
        </div>
        <div class="ep-info">
          <div class="ep-top">
            <h4 class="ep-title">${escapeHTML(ep.title)}</h4>
            <span class="ep-duration">${escapeHTML(ep.duration || ep.date || "")}</span>
          </div>
          <p class="ep-desc">${escapeHTML(ep.description || "")}</p>
        </div>
      `;
      row.addEventListener("click", () => openPlayer(item, flatIdx));
      el.episodesList.appendChild(row);
    });
  }

  function closeDetailModal() {
    el.detailModal.hidden = true;
    el.modalPreviewVideo.pause();
    if (el.playerOverlay.hidden) {
      document.body.style.overflow = "";
    }
  }

  // ── Full-Screen Theatre Player ────────────────────────────────────────────
  function openPlayer(item, startIndex = 0) {
    const episodes = flattenEpisodes(item);
    if (!episodes.length) return;

    state.player.item = item;
    state.player.episodes = episodes;
    state.player.index = Math.max(0, Math.min(startIndex, episodes.length - 1));

    el.playerSeriesTitle.textContent = item.title;
    el.playerOverlay.hidden = false;
    el.playerDrawer.hidden = true;
    el.playerEpisodesToggle.hidden = episodes.length <= 1;
    document.body.style.overflow = "hidden";

    renderPlayerDrawer();
    loadEpisode(state.player.index);
  }

  function loadEpisode(index) {
    stopPhotoTimer();
    const p = state.player;
    const ep = p.episodes[index];
    if (!ep) return;

    p.index = index;
    p.isPhoto = ep.type !== "video";
    p.paused = false;
    p.photoElapsed = 0;

    el.playerEpisodeTitle.textContent = ep.title;
    el.playerPrevBtn.hidden = p.episodes.length <= 1;
    el.playerNextBtn.hidden = p.episodes.length <= 1;
    el.playerPrevBtn.disabled = index === 0;
    el.playerNextBtn.disabled = index === p.episodes.length - 1;
    el.playerMissing.hidden = true;

    if (catalogMap.has(p.item.id)) {
      const pct = Math.round(((index + 1) / p.episodes.length) * 100);
      state.progress[p.item.id] = { episodeIndex: index, percent: pct };
      saveJSON(STORAGE_KEYS.progress, state.progress);
    }

    el.drawerList.querySelectorAll(".drawer-item").forEach((btn, i) => {
      btn.classList.toggle("active", i === index);
    });

    document.querySelectorAll(".video-only").forEach((node) => {
      node.style.display = p.isPhoto ? "none" : "";
    });
    el.playerAutoplayBtn.hidden = !p.isPhoto;

    if (p.isPhoto) {
      el.playerVideo.pause();
      el.playerVideo.hidden = true;
      el.playerPhotoWrap.hidden = false;
      el.playerPhotoWrap.classList.remove("paused");
      el.playerPhoto.src = ep.src || ep.poster || p.item.backdrop;
      el.playerPhoto.alt = ep.title;
      el.captionDate.textContent = `${ep.date || `Episode ${index + 1}`} • ${index + 1} / ${p.episodes.length}`;
      el.captionTitle.textContent = ep.title;
      el.captionDesc.textContent = ep.description || "";
      updatePlayPauseIcons(false);
      updateProgressUI(0, `${index + 1} / ${p.episodes.length}`);
      startPhotoTimer();
    } else {
      el.playerPhotoWrap.hidden = true;
      el.playerVideo.hidden = false;
      el.playerVideo.src = ep.src;
      el.playerVideo.poster = ep.poster || p.item.backdrop;
      el.playerVideo.playbackRate = Number(el.speedSelect.value) || 1;
      el.playerVideo.play().then(() => {
        updatePlayPauseIcons(false);
      }).catch(() => {
        updatePlayPauseIcons(true);
      });
    }
  }

  function startPhotoTimer() {
    stopPhotoTimer();
    const p = state.player;
    p.lastTick = performance.now();
    p.photoTimer = setInterval(() => {
      if (p.paused || !p.isPhoto) {
        p.lastTick = performance.now();
        return;
      }
      const now = performance.now();
      if (p.autoplay) {
        p.photoElapsed += now - p.lastTick;
        const pct = Math.min(100, (p.photoElapsed / SLIDESHOW_DURATION_MS) * 100);
        updateProgressUI(pct, `${p.index + 1} / ${p.episodes.length}`);
        if (p.photoElapsed >= SLIDESHOW_DURATION_MS) {
          if (p.index < p.episodes.length - 1) {
            loadEpisode(p.index + 1);
          } else {
            p.paused = true;
            el.playerPhotoWrap.classList.add("paused");
            updatePlayPauseIcons(true);
          }
        }
      } else {
        updateProgressUI(((p.index + 1) / p.episodes.length) * 100, `${p.index + 1} / ${p.episodes.length}`);
      }
      p.lastTick = now;
    }, 80);
  }

  function stopPhotoTimer() {
    if (state.player.photoTimer) {
      clearInterval(state.player.photoTimer);
      state.player.photoTimer = null;
    }
  }

  function updatePlayPauseIcons(isPaused) {
    el.iconPlay.hidden = !isPaused;
    el.iconPause.hidden = isPaused;
  }

  function updateProgressUI(percent, timeLabel) {
    const safe = Math.max(0, Math.min(100, percent));
    el.progressFill.style.width = `${safe}%`;
    el.progressThumb.style.left = `${safe}%`;
    if (timeLabel !== undefined) el.timeDisplay.textContent = timeLabel;
  }

  function togglePlayPause() {
    const p = state.player;
    if (p.isPhoto) {
      p.paused = !p.paused;
      el.playerPhotoWrap.classList.toggle("paused", p.paused);
      updatePlayPauseIcons(p.paused);
    } else if (el.playerVideo.paused) {
      el.playerVideo.play().catch(() => {});
      updatePlayPauseIcons(false);
    } else {
      el.playerVideo.pause();
      updatePlayPauseIcons(true);
    }
  }

  function renderPlayerDrawer() {
    el.drawerList.innerHTML = "";
    state.player.episodes.forEach((ep, idx) => {
      const btn = document.createElement("button");
      btn.className = `drawer-item${idx === state.player.index ? " active" : ""}`;
      const typeLabel = ep.type === "video" ? "Video" : "Photo";
      const detailLabel =
        ep.duration && ep.duration.toLowerCase() !== typeLabel.toLowerCase()
          ? ep.duration
          : ep.date || `Ep ${idx + 1}`;
      btn.innerHTML = `
        <img src="${ep.poster || ep.src || state.player.item.backdrop}" alt="" />
        <div>
          <strong>${escapeHTML(ep.title)}</strong>
          <span>${typeLabel} • ${escapeHTML(detailLabel)}</span>
        </div>
      `;
      btn.addEventListener("click", () => {
        loadEpisode(idx);
        el.playerDrawer.hidden = true;
      });
      el.drawerList.appendChild(btn);
    });
  }

  function closePlayer() {
    stopPhotoTimer();
    el.playerVideo.pause();
    el.playerVideo.src = "";
    el.playerOverlay.hidden = true;
    el.playerDrawer.hidden = true;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    if (el.detailModal.hidden) document.body.style.overflow = "";
    if (state.activeView === "home" && !state.searchQuery.trim()) renderRows();
  }

  // ── Event Binding ─────────────────────────────────────────────────────────
  function bindEvents() {
    // Stage 1: Sealed Letter
    el.envelopeBtn.addEventListener("click", openSealedLetter);
    el.waxSealBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openSealedLetter();
    });
    el.envelopeBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openSealedLetter();
      }
    });

    // Stage 2: Profile Screen
    el.enterProfileBtn.addEventListener("click", enterProfile);

    // Replay Opening
    el.replayIntroBtn.addEventListener("click", replayOpening);

    // Jump to Restricted Section
    el.restrictedJumpBtn.addEventListener("click", () => {
      setView("home");
      setTimeout(() => {
        el.restrictedSection.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 60);
    });

    // Restricted Section unlock / relock / play
    el.restrictedForm.addEventListener("submit", handleRestrictedUnlock);
    el.restrictedPlayBtn.addEventListener("click", playRestrictedMessage);
    el.restrictedRelockBtn.addEventListener("click", () => {
      state.restrictedUnlocked = false;
      saveJSON(STORAGE_KEYS.restrictedUnlocked, false);
      renderRestrictedState();
      showToast("Restricted Section locked");
    });

    // Navbar scroll glass
    window.addEventListener("scroll", () => {
      el.navbar.classList.toggle("scrolled", window.scrollY > 36);
    }, { passive: true });

    el.brandLink.addEventListener("click", (e) => {
      e.preventDefault();
      state.searchQuery = "";
      el.searchInput.value = "";
      el.searchClear.hidden = true;
      el.searchBox.classList.remove("open");
      setView("home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    el.navLinks.querySelectorAll(".nav-link").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.searchQuery = "";
        el.searchInput.value = "";
        el.searchClear.hidden = true;
        setView(btn.dataset.view);
      });
    });

    el.mobileMenuBtn.addEventListener("click", () => el.navLinks.classList.toggle("open"));

    el.clearFilterBtn.addEventListener("click", () => {
      state.searchQuery = "";
      el.searchInput.value = "";
      el.searchClear.hidden = true;
      el.searchBox.classList.remove("open");
      setView("home");
    });

    // Search
    el.searchToggle.addEventListener("click", () => {
      const opening = !el.searchBox.classList.contains("open");
      el.searchBox.classList.toggle("open", opening);
      if (opening) el.searchInput.focus();
    });
    el.searchInput.addEventListener("input", () => {
      state.searchQuery = el.searchInput.value;
      el.searchClear.hidden = !state.searchQuery;
      setView(state.searchQuery.trim() ? state.activeView : "home");
    });
    el.searchClear.addEventListener("click", () => {
      state.searchQuery = "";
      el.searchInput.value = "";
      el.searchClear.hidden = true;
      setView("home");
      el.searchInput.focus();
    });

    // Modal
    el.modalClose.addEventListener("click", closeDetailModal);
    el.detailModal.addEventListener("click", (e) => {
      if (e.target === el.detailModal) closeDetailModal();
    });

    // Player controls
    el.playerCloseBtn.addEventListener("click", closePlayer);
    el.ctrlPlayPause.addEventListener("click", togglePlayPause);
    el.playerPrevBtn.addEventListener("click", () => loadEpisode(state.player.index - 1));
    el.playerNextBtn.addEventListener("click", () => loadEpisode(state.player.index + 1));

    el.playerAutoplayBtn.addEventListener("click", () => {
      state.player.autoplay = !state.player.autoplay;
      el.autoplayLabel.textContent = state.player.autoplay ? "On" : "Off";
      showToast(state.player.autoplay ? "Slideshow autoplay enabled" : "Slideshow autoplay paused");
    });

    el.playerEpisodesToggle.addEventListener("click", () => {
      el.playerDrawer.hidden = !el.playerDrawer.hidden;
    });
    el.drawerCloseBtn.addEventListener("click", () => (el.playerDrawer.hidden = true));

    el.ctrlBack10.addEventListener("click", () => {
      el.playerVideo.currentTime = Math.max(0, el.playerVideo.currentTime - 10);
    });
    el.ctrlFwd10.addEventListener("click", () => {
      el.playerVideo.currentTime = Math.min(el.playerVideo.duration || 0, el.playerVideo.currentTime + 10);
    });
    el.ctrlMute.addEventListener("click", () => {
      el.playerVideo.muted = !el.playerVideo.muted;
      el.ctrlMute.style.color = el.playerVideo.muted ? "var(--crimson-bright)" : "";
    });
    el.speedSelect.addEventListener("change", () => {
      el.playerVideo.playbackRate = Number(el.speedSelect.value) || 1;
    });

    el.ctrlFullscreen.addEventListener("click", () => {
      if (!document.fullscreenElement) el.playerOverlay.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
    });

    el.playerVideo.addEventListener("timeupdate", () => {
      if (state.player.isPhoto) return;
      const dur = el.playerVideo.duration || 0;
      const cur = el.playerVideo.currentTime || 0;
      updateProgressUI(dur ? (cur / dur) * 100 : 0, `${formatTime(cur)} / ${formatTime(dur)}`);
    });

    el.playerVideo.addEventListener("ended", () => {
      if (state.player.index < state.player.episodes.length - 1) loadEpisode(state.player.index + 1);
      else updatePlayPauseIcons(true);
    });

    el.playerVideo.addEventListener("error", () => {
      if (state.player.isPhoto) return;
      const ep = state.player.episodes[state.player.index];
      el.playerVideo.hidden = true;
      el.playerMissing.hidden = false;
      el.missingTitle.textContent =
        ep?.id === DATA.restrictedSection.videoMessage.id
          ? "Your Personal Video Message Slot"
          : "Ready for Your Video!";
      el.missingText.textContent = `Drop your video file at "${ep?.src || "media/secret-message.mp4"}" and refresh—it will play right here inside the Restricted Section theatre player.`;
      updatePlayPauseIcons(true);
    });

    el.progressWrap.addEventListener("click", (e) => {
      const rect = el.progressWrap.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      if (state.player.isPhoto) {
        state.player.photoElapsed = ratio * SLIDESHOW_DURATION_MS;
        updateProgressUI(ratio * 100, `${state.player.index + 1} / ${state.player.episodes.length}`);
      } else if (el.playerVideo.duration) {
        el.playerVideo.currentTime = ratio * el.playerVideo.duration;
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!el.playerOverlay.hidden) closePlayer();
        else if (!el.detailModal.hidden) closeDetailModal();
        return;
      }
      if (el.playerOverlay.hidden) return;
      if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
      if (e.code === "Space") {
        e.preventDefault();
        togglePlayPause();
      } else if (e.key === "ArrowRight" && state.player.index < state.player.episodes.length - 1) {
        loadEpisode(state.player.index + 1);
      } else if (e.key === "ArrowLeft" && state.player.index > 0) {
        loadEpisode(state.player.index - 1);
      } else if (e.key.toLowerCase() === "f") {
        el.ctrlFullscreen.click();
      }
    });
  }

  // ── Boot ──────────────────────────────────────────────────────────────────
  initBranding();
  initHero();
  renderRows();
  initRestrictedSection();
  initIntroScreens();
  bindEvents();
})();
