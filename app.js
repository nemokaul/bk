import "./vendor/media-chrome.js";
import * as pdfjsLib from "./vendor/pdfjs/pdf.min.mjs";

pdfjsLib.GlobalWorkerOptions.workerSrc = "./vendor/pdfjs/pdf.worker.min.mjs";

const STORAGE_PREFIX = "content-reader";
const THEME_KEY = "color-scheme";

const darkMQ = window.matchMedia("(prefers-color-scheme: dark)");
const safeStorage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch {}
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {}
  },
};

const getSystemScheme = () => (darkMQ.matches ? "dark" : "light");
const getRenderedScheme = () => {
  const s = safeStorage.get(THEME_KEY);
  return s === "light" || s === "dark" ? s : getSystemScheme();
};
const applyColorScheme = () => {
  const s = safeStorage.get(THEME_KEY);
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.content = s === "light" || s === "dark" ? s : "light dark";
};

applyColorScheme();
darkMQ.addEventListener("change", applyColorScheme);
window.addEventListener("storage", (e) => {
  if (e.key === THEME_KEY) applyColorScheme();
});

const formatTime = (sec) => {
  const total = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
};

const formatSize = (bytes) => {
  if (!bytes) return "";
  if (bytes > 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
};

// State
let manifest = { collections: [], items: [] };
let activeItem = null;
let activeMode = "pdf";
let activeCollectionFilter = "All";
let searchQuery = "";

// PDF.js state
let pdfDoc = null;
let pdfPageNum = 1;
let pdfZoom = "fit"; // "fit" or numeric scale
let pdfRendering = false;
let pdfPendingPage = null;

// DOM refs
const desktopHost = document.getElementById("desktop-library-host");
const mobileHost = document.getElementById("mobile-library-host");
const activeTitleEl = document.getElementById("active-title");
const activeColEl = document.getElementById("active-collection");
const modeSwitcher = document.getElementById("mode-switcher");
const downloadActive = document.getElementById("download-active");
const emptyState = document.getElementById("empty-state");
const pdfSection = document.getElementById("pdf-section");
const videoSection = document.getElementById("video-section");

const pdfCanvas = document.getElementById("pdf-canvas");
const pdfCanvasWrap = document.getElementById("pdf-canvas-wrap");
const pdfLoading = document.getElementById("pdf-loading");
const pdfPrev = document.getElementById("pdf-prev");
const pdfNext = document.getElementById("pdf-next");
const pdfPageInput = document.getElementById("pdf-page-input");
const pdfPageCount = document.getElementById("pdf-page-count");
const pdfZoomOut = document.getElementById("pdf-zoom-out");
const pdfZoomIn = document.getElementById("pdf-zoom-in");
const pdfZoomFit = document.getElementById("pdf-zoom-fit");
const pdfZoomLabel = document.getElementById("pdf-zoom-label");
const pdfFullscreen = document.getElementById("pdf-fullscreen");
const pdfResumeBadge = document.getElementById("pdf-resume-badge");
const pdfProgressBar = document.getElementById("pdf-progress-bar");
const pdfNightToggle = document.getElementById("pdf-night-toggle");
const pdfPageContainer = document.getElementById("pdf-page-container");
const pdfHighlightLayer = document.getElementById("pdf-highlight-layer");
const pdfTextLayer = document.getElementById("pdf-text-layer");
const pdfAnnotationLayer = document.getElementById("pdf-annotation-layer");
const pdfPanelToggle = document.getElementById("pdf-panel-toggle");
const pdfPanelClose = document.getElementById("pdf-panel-close");
const pdfSidePanel = document.getElementById("pdf-side-panel");
const pdfNotesCount = document.getElementById("pdf-notes-count");
const pdfTabToc = document.getElementById("pdf-tab-toc");
const pdfTabNotes = document.getElementById("pdf-tab-notes");
const pdfTabFind = document.getElementById("pdf-tab-find");
const pdfNoteForm = document.getElementById("pdf-note-form");
const pdfNoteInput = document.getElementById("pdf-note-input");
const pdfNotesList = document.getElementById("pdf-notes-list");
const pdfFindForm = document.getElementById("pdf-find-form");
const pdfFindInput = document.getElementById("pdf-find-input");
const pdfFindResults = document.getElementById("pdf-find-results");
const pdfSelectionPopover = document.getElementById("pdf-selection-popover");
const pdfSelNoteBtn = document.getElementById("pdf-sel-note");
const pdfSelReadBtn = document.getElementById("pdf-sel-read");
const pdfSelCopyBtn = document.getElementById("pdf-sel-copy");
const pdfTtsToggle = document.getElementById("pdf-tts-toggle");
const pdfTtsBar = document.getElementById("pdf-tts-bar");
const ttsPlayPause = document.getElementById("tts-play-pause");
const ttsPlayLabel = document.getElementById("tts-play-label");
const ttsStopBtn = document.getElementById("tts-stop");
const ttsStatus = document.getElementById("tts-status");
const ttsRateSelect = document.getElementById("tts-rate");
const ttsVoiceSelect = document.getElementById("tts-voice");
const pdfFloatPrev = document.getElementById("pdf-float-prev");
const pdfFloatNext = document.getElementById("pdf-float-next");
const pdfFloatPage = document.getElementById("pdf-float-page");
const pdfFloatCount = document.getElementById("pdf-float-count");
const pdfFloatZoomOut = document.getElementById("pdf-float-zoom-out");
const pdfFloatZoomIn = document.getElementById("pdf-float-zoom-in");
const pdfFloatTop = document.getElementById("pdf-float-top");

const videoPlayer = document.getElementById("video-player");
const videoResumeBadge = document.getElementById("video-resume-badge");

// Theme toggle
document.getElementById("theme-toggle")?.addEventListener("click", () => {
  const target = getRenderedScheme() === "dark" ? "light" : "dark";
  if (target === getSystemScheme()) safeStorage.remove(THEME_KEY);
  else safeStorage.set(THEME_KEY, target);
  applyColorScheme();
});

// Mobile Drawer (<dialog>)
const drawer = document.getElementById("library-drawer");
const openBtn = document.getElementById("drawer-open");
const closeBtn = document.getElementById("drawer-close");
let closeDrawerFn = () => {};

if (drawer && openBtn && closeBtn) {
  const scroller = drawer.querySelector(".Drawer-scroller");
  const sheet = drawer.querySelector(".Drawer-sheet");

  const openDrawer = async () => {
    drawer.showModal();
    if (!CSS.supports("scroll-initial-target", "nearest")) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }
    scroller.scrollTo({ left: 0, behavior: "auto" });
  };
  closeDrawerFn = () => scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });

  if (!CSS.supports("animation-timeline: scroll()")) {
    scroller.addEventListener("scroll", () => {
      const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / (sheet.offsetWidth || 1)));
      drawer.style.setProperty("--drawer-backdrop", String(ratio));
    });
  }

  const threshold = Math.min(0.05, 1 / Math.max(window.innerWidth, 320));
  new IntersectionObserver(
    (entries) => {
      const e = entries[entries.length - 1];
      if (!e) return;
      if (e.intersectionRatio < threshold && drawer.open) {
        drawer.close();
        openBtn.setAttribute("aria-expanded", "false");
      } else if (e.intersectionRatio >= 0.99 && drawer.open) {
        openBtn.setAttribute("aria-expanded", "true");
      }
    },
    { root: drawer, threshold: [threshold, 0.99] }
  ).observe(sheet);

  openBtn.addEventListener("click", openDrawer);
  closeBtn.addEventListener("click", closeDrawerFn);
  drawer.addEventListener("click", (e) => {
    if (!sheet.contains(e.target)) closeDrawerFn();
  });
  drawer.addEventListener("cancel", (e) => {
    if (e.cancelable) {
      e.preventDefault();
      closeDrawerFn();
    }
  });
}

// Library Sidebar Renderer (shared between desktop and mobile drawer)
function buildLibraryMarkup() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = manifest.items.filter((item) => {
    if (activeCollectionFilter !== "All" && item.collection !== activeCollectionFilter) return false;
    if (q && !`${item.title} ${item.collection}`.toLowerCase().includes(q)) return false;
    return true;
  });

  const groups = new Map();
  for (const item of filtered) {
    if (!groups.has(item.collection)) groups.set(item.collection, []);
    groups.get(item.collection).push(item);
  }

  const pills = ["All", ...manifest.collections]
    .map((c) => {
      const active = c === activeCollectionFilter;
      return `<button type="button" data-col="${c}" class="col-pill shrink-0 rounded-full px-2.5 py-1 text-xs font-medium border cursor-pointer ${
        active ? "btn-accent border-transparent" : "elevated"
      }">${c}</button>`;
    })
    .join("");

  let listHtml = "";
  for (const [col, items] of groups.entries()) {
    listHtml += `<div class="px-3 pt-4 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted">${col}</div>`;
    for (const item of items) {
      const isSelected = activeItem?.id === item.id;
      const pdfSaved = item.pdf ? safeStorage.get(`${STORAGE_PREFIX}:pdf:${item.pdf.path}`) : null;
      const vidSaved = item.video ? safeStorage.get(`${STORAGE_PREFIX}:video:${item.video.path}`) : null;
      let progressLabel = "";
      if (pdfSaved) {
        try {
          const p = JSON.parse(pdfSaved);
          if (p.page > 1) progressLabel = `P.${p.page}`;
        } catch {}
      }
      if (vidSaved) {
        try {
          const v = JSON.parse(vidSaved);
          if (v.time > 2) progressLabel = progressLabel ? `${progressLabel} · ${formatTime(v.time)}` : formatTime(v.time);
        } catch {}
      }

      listHtml += `
        <button type="button" data-item-id="${item.id}" class="lib-item w-full text-start px-3 py-2.5 flex flex-col gap-1 border-b elevated/50 cursor-pointer transition ${
          isSelected ? "btn-accent" : "hover:opacity-85"
        }">
          <span class="text-sm font-medium leading-snug line-clamp-2">${item.title}</span>
          <span class="flex items-center justify-between gap-2 text-[11px] ${isSelected ? "opacity-90" : "text-muted"}">
            <span>${[item.pdf ? "PDF" : "", item.video ? "Video" : ""].filter(Boolean).join(" + ")}</span>
            <span class="tabular-nums">${progressLabel || formatSize(item.pdf?.size || item.video?.size)}</span>
          </span>
        </button>`;
    }
  }

  if (!filtered.length) {
    listHtml = `<p class="p-4 text-sm text-muted text-center">No matching items.</p>`;
  }

  return `
    <div class="p-3 border-b elevated space-y-2.5">
      <input type="search" value="${searchQuery.replace(/"/g, "&quot;")}" placeholder="Filter playbooks & videos..." class="lib-search w-full min-h-10 rounded-lg border surface px-3 text-sm" />
      <div class="flex flex-wrap gap-1.5">${pills}</div>
    </div>
    <div class="flex-1 overflow-y-auto">${listHtml}</div>
  `;
}

function renderLibraries() {
  const html = buildLibraryMarkup();
  for (const host of [desktopHost, mobileHost]) {
    if (!host) continue;
    const prevScroll = host.querySelector(".overflow-y-auto")?.scrollTop || 0;
    host.innerHTML = html;
    const scroller = host.querySelector(".overflow-y-auto");
    if (scroller) scroller.scrollTop = prevScroll;

    const input = host.querySelector(".lib-search");
    if (input) {
      input.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderLibraries();
        // Keep focus in the active input
        const nextInput = host.querySelector(".lib-search");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(searchQuery.length, searchQuery.length);
        }
      });
    }

    host.querySelectorAll(".col-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCollectionFilter = btn.dataset.col || "All";
        renderLibraries();
      });
    });

    host.querySelectorAll(".lib-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = manifest.items.find((i) => i.id === btn.dataset.itemId);
        if (found) {
          selectItem(found);
          if (drawer?.open) closeDrawerFn();
        }
      });
    });
  }
}

// PDF Rendering
async function renderPdfPage(num) {
  if (!pdfDoc) return;
  if (pdfRendering) {
    pdfPendingPage = num;
    return;
  }
  pdfRendering = true;
  pdfLoading.hidden = false;

  try {
    const page = await pdfDoc.getPage(num);
    const baseViewport = page.getViewport({ scale: 1 });
    let scale = 1.25;
    if (pdfZoom === "fit") {
      const availW = Math.max(280, (pdfCanvasWrap.clientWidth || 720) - 32);
      scale = availW / baseViewport.width;
      pdfZoomLabel.textContent = "Fit";
    } else {
      scale = pdfZoom;
      pdfZoomLabel.textContent = `${Math.round(scale * 100)}%`;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displayViewport = page.getViewport({ scale });
    const viewport = page.getViewport({ scale: scale * dpr });
    const ctx = pdfCanvas.getContext("2d");
    const cssWidth = Math.floor(displayViewport.width);
    const cssHeight = Math.floor(displayViewport.height);
    pdfCanvas.width = Math.floor(viewport.width);
    pdfCanvas.height = Math.floor(viewport.height);
    pdfCanvas.style.width = `${cssWidth}px`;
    pdfCanvas.style.height = `${cssHeight}px`;

    if (pdfPageContainer) {
      pdfPageContainer.style.width = `${cssWidth}px`;
      pdfPageContainer.style.height = `${cssHeight}px`;
      pdfPageContainer.style.setProperty("--scale-factor", String(scale));
      pdfPageContainer.style.setProperty("--total-scale-factor", String(scale));
    }

    await page.render({ canvasContext: ctx, viewport }).promise;

    // Render selectable TextLayer
    if (pdfTextLayer) {
      pdfTextLayer.innerHTML = "";
      pdfjsLib.setLayerDimensions(pdfTextLayer, displayViewport);
      const textLayer = new pdfjsLib.TextLayer({
        textContentSource: page.streamTextContent(),
        container: pdfTextLayer,
        viewport: displayViewport,
      });
      await textLayer.render();
    }

    // Render clickable AnnotationLayer (internal TOC links & external links)
    if (pdfAnnotationLayer) {
      pdfAnnotationLayer.innerHTML = "";
      pdfjsLib.setLayerDimensions(pdfAnnotationLayer, displayViewport);
      const annotations = await page.getAnnotations({ intent: "display" });
      if (annotations.length) {
        const annotLayer = new pdfjsLib.AnnotationLayer({
          div: pdfAnnotationLayer,
          page,
          viewport: displayViewport,
          linkService: pdfLinkService,
        });
        await annotLayer.render({ annotations });
      }
    }

    pdfPageNum = num;
    pdfPageInput.value = String(num);
    pdfPrev.disabled = num <= 1;
    pdfNext.disabled = num >= pdfDoc.numPages;
    if (pdfFloatPrev) pdfFloatPrev.disabled = num <= 1;
    if (pdfFloatNext) pdfFloatNext.disabled = num >= pdfDoc.numPages;
    if (pdfFloatPage) pdfFloatPage.textContent = String(num);
    if (pdfProgressBar && pdfDoc.numPages > 0) {
      pdfProgressBar.style.width = `${((num / pdfDoc.numPages) * 100).toFixed(1)}%`;
    }

    renderPageHighlights();

    if (activeItem?.pdf) {
      safeStorage.set(
        `${STORAGE_PREFIX}:pdf:${activeItem.pdf.path}`,
        JSON.stringify({ page: num, zoom: pdfZoom, ts: Date.now() })
      );
      renderLibraries();
    }
  } finally {
    pdfRendering = false;
    pdfLoading.hidden = true;
    if (pdfPendingPage !== null) {
      const next = pdfPendingPage;
      pdfPendingPage = null;
      renderPdfPage(next);
    }
  }
}

async function loadPdf(pdfInfo) {
  pdfLoading.hidden = false;
  pdfResumeBadge.hidden = true;
  const savedRaw = safeStorage.get(`${STORAGE_PREFIX}:pdf:${pdfInfo.path}`);
  let startPage = 1;
  if (savedRaw) {
    try {
      const saved = JSON.parse(savedRaw);
      if (saved.page >= 1) startPage = saved.page;
      if (saved.zoom) pdfZoom = saved.zoom;
    } catch {}
  }

  const resolvedUrl = new URL(pdfInfo.path, window.location.href).href;
  try {
    const task = pdfjsLib.getDocument({ url: resolvedUrl });
    pdfDoc = await task.promise;
    pdfPageCount.textContent = String(pdfDoc.numPages);
    if (pdfFloatCount) pdfFloatCount.textContent = String(pdfDoc.numPages);
    pdfPageInput.max = String(pdfDoc.numPages);

    const clamped = Math.min(Math.max(1, startPage), pdfDoc.numPages);
    if (clamped > 1) {
      pdfResumeBadge.textContent = `Resumed P.${clamped}`;
      pdfResumeBadge.hidden = false;
    }
    renderPdfOutline();
    renderNotesList();
    if (pdfFindResults) pdfFindResults.innerHTML = "";
    await renderPdfPage(clamped);
  } catch (err) {
    pdfLoading.textContent = `Failed to load PDF: ${err?.message || err}`;
    pdfLoading.hidden = false;
  }
}

// Video Loading & Resume
function loadVideo(videoInfo) {
  videoResumeBadge.hidden = true;
  const videoKey = `${STORAGE_PREFIX}:video:${videoInfo.path}`;
  videoPlayer.src = videoInfo.path;

  const savedRate = Number(safeStorage.get(`${STORAGE_PREFIX}:video-rate`));
  if (savedRate >= 0.5 && savedRate <= 2.5) {
    videoPlayer.playbackRate = savedRate;
  }

  const onMeta = () => {
    const raw = safeStorage.get(videoKey);
    if (!raw) return;
    try {
      const data = JSON.parse(raw);
      const t = Number(data?.time || 0);
      if (t > 1 && (!videoPlayer.duration || t < videoPlayer.duration - 2)) {
        videoPlayer.currentTime = t;
        videoResumeBadge.textContent = `Resumed ${formatTime(t)}`;
        videoResumeBadge.hidden = false;
      }
    } catch {}
  };
  videoPlayer.addEventListener("loadedmetadata", onMeta, { once: true });
}

let lastVideoSave = 0;
const saveVideoProgress = (force = false) => {
  if (!activeItem?.video || activeMode !== "video") return;
  const now = Date.now();
  if (!force && now - lastVideoSave < 1000) return;
  lastVideoSave = now;
  const key = `${STORAGE_PREFIX}:video:${activeItem.video.path}`;
  if (videoPlayer.currentTime > 1 && (!videoPlayer.duration || videoPlayer.currentTime < videoPlayer.duration - 2)) {
    safeStorage.set(key, JSON.stringify({ time: videoPlayer.currentTime, ts: now }));
  }
};

videoPlayer.addEventListener("timeupdate", () => saveVideoProgress(false));
videoPlayer.addEventListener("pause", () => {
  saveVideoProgress(true);
  renderLibraries();
});
videoPlayer.addEventListener("ended", () => {
  if (activeItem?.video) {
    safeStorage.remove(`${STORAGE_PREFIX}:video:${activeItem.video.path}`);
    renderLibraries();
  }
});
window.addEventListener("pagehide", () => saveVideoProgress(true));

videoPlayer.addEventListener("ratechange", () => {
  if (videoPlayer.playbackRate >= 0.5 && videoPlayer.playbackRate <= 2.5) {
    safeStorage.set(`${STORAGE_PREFIX}:video-rate`, String(videoPlayer.playbackRate));
  }
});

// PDF controls
pdfPrev.addEventListener("click", () => {
  if (pdfPageNum > 1) renderPdfPage(pdfPageNum - 1);
});
pdfNext.addEventListener("click", () => {
  if (pdfDoc && pdfPageNum < pdfDoc.numPages) renderPdfPage(pdfPageNum + 1);
});
pdfPageInput.addEventListener("change", () => {
  if (!pdfDoc) return;
  const target = Math.min(Math.max(1, parseInt(pdfPageInput.value, 10) || 1), pdfDoc.numPages);
  renderPdfPage(target);
});
pdfZoomOut.addEventListener("click", () => {
  const cur = pdfZoom === "fit" ? 1.0 : pdfZoom;
  pdfZoom = Math.max(0.5, Number((cur - 0.2).toFixed(2)));
  renderPdfPage(pdfPageNum);
});
pdfZoomIn.addEventListener("click", () => {
  const cur = pdfZoom === "fit" ? 1.0 : pdfZoom;
  pdfZoom = Math.min(3.0, Number((cur + 0.2).toFixed(2)));
  renderPdfPage(pdfPageNum);
});
pdfZoomFit.addEventListener("click", () => {
  pdfZoom = "fit";
  renderPdfPage(pdfPageNum);
});
pdfFullscreen.addEventListener("click", () => {
  if (document.fullscreenElement === pdfSection) document.exitFullscreen?.();
  else pdfSection.requestFullscreen?.();
});

// Night Paper mode toggle (dim/invert bright PDF pages in dark mode)
const NIGHT_PAPER_KEY = `${STORAGE_PREFIX}:pdf-night-paper`;
const applyNightPaper = (enabled) => {
  pdfCanvas.classList.toggle("pdf-night-paper", enabled);
  if (pdfNightToggle) {
    pdfNightToggle.setAttribute("aria-pressed", enabled ? "true" : "false");
    pdfNightToggle.classList.toggle("btn-accent", enabled);
  }
};
applyNightPaper(safeStorage.get(NIGHT_PAPER_KEY) === "1");
pdfNightToggle?.addEventListener("click", () => {
  const next = !pdfCanvas.classList.contains("pdf-night-paper");
  safeStorage.set(NIGHT_PAPER_KEY, next ? "1" : "0");
  applyNightPaper(next);
});

// Touch swipe navigation on mobile PDF stage (when not zoomed horizontally)
let touchStartX = 0;
let touchStartY = 0;
pdfCanvasWrap?.addEventListener("touchstart", (e) => {
  if (e.touches.length !== 1) return;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });
pdfCanvasWrap?.addEventListener("touchend", (e) => {
  if (e.changedTouches.length !== 1 || !pdfDoc) return;
  if (pdfCanvasWrap.scrollWidth > pdfCanvasWrap.clientWidth + 8) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    if (dx < 0 && pdfPageNum < pdfDoc.numPages) renderPdfPage(pdfPageNum + 1);
    else if (dx > 0 && pdfPageNum > 1) renderPdfPage(pdfPageNum - 1);
  }
}, { passive: true });

window.addEventListener("resize", () => {
  if (activeMode === "pdf" && pdfZoom === "fit" && pdfDoc) {
    renderPdfPage(pdfPageNum);
  }
});

document.addEventListener("keydown", (e) => {
  if (activeMode !== "pdf" || !pdfDoc) return;
  if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
  if (e.key === "ArrowLeft" && pdfPageNum > 1) renderPdfPage(pdfPageNum - 1);
  if (e.key === "ArrowRight" && pdfPageNum < pdfDoc.numPages) renderPdfPage(pdfPageNum + 1);
});

// Mode switching
function updateModeUI() {
  const hasPdf = Boolean(activeItem?.pdf);
  const hasVideo = Boolean(activeItem?.video);
  modeSwitcher.hidden = !(hasPdf && hasVideo);

  modeSwitcher.querySelectorAll(".mode-tab").forEach((tab) => {
    const selected = tab.dataset.mode === activeMode;
    tab.setAttribute("aria-selected", selected ? "true" : "false");
    tab.className = `mode-tab min-h-9 px-3 rounded-md text-xs sm:text-sm font-medium cursor-pointer transition ${
      selected ? "btn-accent" : ""
    }`;
  });

  pdfSection.hidden = activeMode !== "pdf" || !hasPdf;
  videoSection.hidden = activeMode !== "video" || !hasVideo;

  if (activeMode !== "video" && !videoPlayer.paused) {
    videoPlayer.pause();
  }
  if (activeMode !== "pdf" && typeof stopTts === "function") {
    stopTts();
  }

  const activeFile = activeMode === "video" ? activeItem?.video : activeItem?.pdf;
  if (activeFile) {
    downloadActive.href = activeFile.path;
    downloadActive.hidden = false;
  } else {
    downloadActive.hidden = true;
  }

  safeStorage.set(`${STORAGE_PREFIX}:last-item`, JSON.stringify({ id: activeItem.id, mode: activeMode }));
}

modeSwitcher.querySelectorAll(".mode-tab").forEach((tab) => {
  tab.addEventListener("click", async () => {
    const nextMode = tab.dataset.mode;
    if (!activeItem || nextMode === activeMode) return;
    activeMode = nextMode;
    updateModeUI();
    if (activeMode === "pdf" && activeItem.pdf) await loadPdf(activeItem.pdf);
    if (activeMode === "video" && activeItem.video) loadVideo(activeItem.video);
  });
});

async function selectItem(item, preferredMode = null) {
  activeItem = item;
  activeTitleEl.textContent = item.title;
  activeColEl.textContent = item.collection;
  emptyState.hidden = true;

  if (preferredMode && ((preferredMode === "pdf" && item.pdf) || (preferredMode === "video" && item.video))) {
    activeMode = preferredMode;
  } else {
    activeMode = item.pdf ? "pdf" : "video";
  }

  updateModeUI();
  renderLibraries();

  if (activeMode === "pdf" && item.pdf) {
    await loadPdf(item.pdf);
  } else if (activeMode === "video" && item.video) {
    loadVideo(item.video);
  }
}

// --- PDF LinkService (clickable TOC & internal links) ---
const pdfLinkService = {
  pagesCount: 0,
  page: 1,
  rotation: 0,
  externalLinkTarget: 2,
  getDestinationHash(dest) {
    return `#${encodeURIComponent(JSON.stringify(dest))}`;
  },
  getAnchorUrl(hash) {
    return hash;
  },
  async goToDestination(dest) {
    if (!pdfDoc) return;
    let explicitDest = dest;
    if (typeof dest === "string") {
      explicitDest = await pdfDoc.getDestination(dest);
    }
    if (!Array.isArray(explicitDest)) return;
    const ref = explicitDest[0];
    let pageIdx = null;
    if (typeof ref === "number") {
      pageIdx = ref;
    } else if (ref && typeof ref === "object") {
      pageIdx = await pdfDoc.getPageIndex(ref);
    }
    if (typeof pageIdx === "number" && pageIdx >= 0 && pageIdx < pdfDoc.numPages) {
      await renderPdfPage(pageIdx + 1);
      pdfCanvasWrap?.scrollTo({ top: 0, behavior: "smooth" });
    }
  },
  goToPage(pageNumber) {
    const p = Number(pageNumber);
    if (pdfDoc && p >= 1 && p <= pdfDoc.numPages) {
      renderPdfPage(p);
    }
  },
  addLinkAttributes(link, url, newWindow) {
    link.href = url;
    if (newWindow || url.startsWith("http")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  },
};

// --- PDF Outline / TOC Panel ---
async function renderPdfOutline() {
  if (!pdfTabToc || !pdfDoc) return;
  pdfTabToc.innerHTML = `<p class="text-xs text-muted">Loading outline...</p>`;
  try {
    const outline = await pdfDoc.getOutline();
    if (!outline || !outline.length) {
      pdfTabToc.innerHTML = `<p class="text-xs text-muted">No embedded table of contents in this PDF. You can still click links inside the document or use Notes &amp; Find.</p>`;
      return;
    }
    const buildTree = (items, depth = 0) => {
      const ul = document.createElement("ul");
      ul.className = depth === 0 ? "space-y-1" : "space-y-1 ps-3 mt-1 border-s elevated";
      for (const item of items) {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "w-full text-start px-2 py-1.5 rounded-md text-xs hover:opacity-80 elevated cursor-pointer truncate";
        btn.textContent = item.title || "Untitled";
        btn.title = item.title || "";
        btn.addEventListener("click", () => {
          if (item.dest) pdfLinkService.goToDestination(item.dest);
          else if (item.url) window.open(item.url, "_blank", "noopener,noreferrer");
          if (window.innerWidth < 640 && pdfSidePanel) {
            pdfSidePanel.hidden = true;
            pdfPanelToggle?.setAttribute("aria-expanded", "false");
          }
        });
        li.appendChild(btn);
        if (item.items && item.items.length) {
          li.appendChild(buildTree(item.items, depth + 1));
        }
        ul.appendChild(li);
      }
      return ul;
    };
    pdfTabToc.innerHTML = "";
    pdfTabToc.appendChild(buildTree(outline));
  } catch {
    pdfTabToc.innerHTML = `<p class="text-xs text-muted">Outline unavailable.</p>`;
  }
}

// --- Highlights & Notes Persistence ---
function getAnnKey() {
  return activeItem?.pdf ? `${STORAGE_PREFIX}:pdf-ann:${activeItem.pdf.path}` : null;
}

function loadAnnotations() {
  const key = getAnnKey();
  if (!key) return [];
  try {
    const raw = safeStorage.get(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveAnnotations(list) {
  const key = getAnnKey();
  if (!key) return;
  safeStorage.set(key, JSON.stringify(list));
  renderNotesList();
  renderPageHighlights();
}

function renderPageHighlights() {
  if (!pdfHighlightLayer) return;
  pdfHighlightLayer.innerHTML = "";
  const list = loadAnnotations().filter((a) => a.page === pdfPageNum && Array.isArray(a.rects));
  for (const ann of list) {
    for (const r of ann.rects) {
      const div = document.createElement("div");
      div.className = `pdf-hl-rect pdf-hl-${ann.color || "yellow"}`;
      div.style.left = `${r.x}%`;
      div.style.top = `${r.y}%`;
      div.style.width = `${r.w}%`;
      div.style.height = `${r.h}%`;
      pdfHighlightLayer.appendChild(div);
    }
  }
}

function renderNotesList() {
  if (!pdfNotesList) return;
  const list = loadAnnotations();
  if (pdfNotesCount) {
    pdfNotesCount.textContent = String(list.length);
    pdfNotesCount.hidden = list.length === 0;
  }
  if (!list.length) {
    pdfNotesList.innerHTML = `<p class="text-xs text-muted">Select text on any page to highlight it, or add a page note above.</p>`;
    return;
  }
  pdfNotesList.innerHTML = "";
  const sorted = [...list].sort((a, b) => a.page - b.page || b.ts - a.ts);
  for (const ann of sorted) {
    const card = document.createElement("div");
    card.className = "rounded-lg border surface p-2.5 text-xs space-y-1.5";
    const header = document.createElement("div");
    header.className = "flex items-center justify-between gap-2";
    const jump = document.createElement("button");
    jump.type = "button";
    jump.className = "font-semibold cursor-pointer hover:underline";
    jump.textContent = `Page ${ann.page}${ann.color ? ` · ${ann.color}` : ""}`;
    jump.addEventListener("click", () => renderPdfPage(ann.page));
    const del = document.createElement("button");
    del.type = "button";
    del.className = "text-muted hover:opacity-80 cursor-pointer";
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      saveAnnotations(loadAnnotations().filter((x) => x.id !== ann.id));
    });
    header.append(jump, del);
    card.appendChild(header);

    if (ann.text) {
      const quote = document.createElement("blockquote");
      quote.className = `border-s-2 ps-2 italic text-muted line-clamp-3`;
      quote.textContent = `"${ann.text}"`;
      card.appendChild(quote);
    }
    if (ann.note) {
      const p = document.createElement("p");
      p.className = "whitespace-pre-wrap";
      p.textContent = ann.note;
      card.appendChild(p);
    }
    pdfNotesList.appendChild(card);
  }
}

// Selection Popover for Highlight / Note / Copy
let pendingSelection = null;

function hideSelectionPopover() {
  if (pdfSelectionPopover) pdfSelectionPopover.hidden = true;
}

function captureSelectionInPdf() {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || !pdfTextLayer || !pdfPageContainer) {
    hideSelectionPopover();
    return;
  }
  const text = sel.toString().trim();
  if (!text) {
    hideSelectionPopover();
    return;
  }
  const range = sel.getRangeAt(0);
  if (!pdfTextLayer.contains(range.commonAncestorContainer)) {
    hideSelectionPopover();
    return;
  }
  const pageRect = pdfPageContainer.getBoundingClientRect();
  if (!pageRect.width || !pageRect.height) return;

  const clientRects = Array.from(range.getClientRects()).filter((r) => r.width > 1 && r.height > 1);
  if (!clientRects.length) return;

  const rects = clientRects.map((r) => ({
    x: Number((((r.left - pageRect.left) / pageRect.width) * 100).toFixed(2)),
    y: Number((((r.top - pageRect.top) / pageRect.height) * 100).toFixed(2)),
    w: Number(((r.width / pageRect.width) * 100).toFixed(2)),
    h: Number(((r.height / pageRect.height) * 100).toFixed(2)),
  }));

  pendingSelection = { text, rects, page: pdfPageNum };

  const bound = range.getBoundingClientRect();
  if (pdfSelectionPopover) {
    pdfSelectionPopover.hidden = false;
    const isTouchOrNarrow = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 640;
    if (isTouchOrNarrow) {
      // Dock above the bottom floating navigator on mobile so it never collides with the native OS selection menu
      pdfSelectionPopover.style.top = "auto";
      pdfSelectionPopover.style.bottom = "4.75rem";
      pdfSelectionPopover.style.left = "50%";
      pdfSelectionPopover.style.transform = "translateX(-50%)";
    } else {
      pdfSelectionPopover.style.bottom = "auto";
      pdfSelectionPopover.style.transform = "none";
      const top = Math.max(8, bound.top - 44);
      const left = Math.min(window.innerWidth - 260, Math.max(8, bound.left));
      pdfSelectionPopover.style.top = `${top}px`;
      pdfSelectionPopover.style.left = `${left}px`;
    }
  }
}

document.addEventListener("mouseup", () => setTimeout(captureSelectionInPdf, 10));
document.addEventListener("touchend", () => setTimeout(captureSelectionInPdf, 120));
document.addEventListener("selectionchange", () => {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed) {
    hideSelectionPopover();
  } else if (window.matchMedia("(pointer: coarse)").matches) {
    captureSelectionInPdf();
  }
});

pdfSelectionPopover?.querySelectorAll("[data-hl-color]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!pendingSelection) return;
    const list = loadAnnotations();
    list.push({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      page: pendingSelection.page,
      text: pendingSelection.text,
      rects: pendingSelection.rects,
      color: btn.dataset.hlColor || "yellow",
      note: "",
      ts: Date.now(),
    });
    saveAnnotations(list);
    window.getSelection()?.removeAllRanges();
    hideSelectionPopover();
  });
});

pdfSelNoteBtn?.addEventListener("click", () => {
  if (!pendingSelection) return;
  const note = window.prompt("Add note for this highlight:", "") || "";
  if (!note.trim()) return;
  const list = loadAnnotations();
  list.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    page: pendingSelection.page,
    text: pendingSelection.text,
    rects: pendingSelection.rects,
    color: "yellow",
    note: note.trim(),
    ts: Date.now(),
  });
  saveAnnotations(list);
  window.getSelection()?.removeAllRanges();
  hideSelectionPopover();
  if (pdfSidePanel) {
    pdfSidePanel.hidden = false;
    switchPdfSideTab("notes");
  }
});

pdfSelCopyBtn?.addEventListener("click", () => {
  if (!pendingSelection?.text) return;
  navigator.clipboard?.writeText(pendingSelection.text);
  window.getSelection()?.removeAllRanges();
  hideSelectionPopover();
});

pdfNoteForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const note = pdfNoteInput?.value.trim();
  if (!note) return;
  const list = loadAnnotations();
  list.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    page: pdfPageNum,
    text: "",
    rects: null,
    color: "",
    note,
    ts: Date.now(),
  });
  saveAnnotations(list);
  if (pdfNoteInput) pdfNoteInput.value = "";
});

// --- Side Panel Toggle & Tabs ---
function switchPdfSideTab(tabName) {
  document.querySelectorAll(".pdf-side-tab").forEach((t) => {
    const active = t.dataset.pdfTab === tabName;
    t.setAttribute("aria-selected", active ? "true" : "false");
    t.classList.toggle("btn-accent", active);
  });
  if (pdfTabToc) pdfTabToc.hidden = tabName !== "toc";
  if (pdfTabNotes) pdfTabNotes.hidden = tabName !== "notes";
  if (pdfTabFind) pdfTabFind.hidden = tabName !== "find";
}

document.querySelectorAll(".pdf-side-tab").forEach((t) => {
  t.addEventListener("click", () => switchPdfSideTab(t.dataset.pdfTab));
});

pdfPanelToggle?.addEventListener("click", () => {
  if (!pdfSidePanel) return;
  pdfSidePanel.hidden = !pdfSidePanel.hidden;
  pdfPanelToggle.setAttribute("aria-expanded", pdfSidePanel.hidden ? "false" : "true");
});

pdfPanelClose?.addEventListener("click", () => {
  if (!pdfSidePanel) return;
  pdfSidePanel.hidden = true;
  pdfPanelToggle?.setAttribute("aria-expanded", "false");
});

// --- In-PDF Find ---
pdfFindForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!pdfDoc || !pdfFindResults || !pdfFindInput) return;
  const q = pdfFindInput.value.trim().toLowerCase();
  if (!q) return;
  pdfFindResults.innerHTML = `<p class="text-muted">Searching ${pdfDoc.numPages} pages...</p>`;
  const matches = [];
  for (let p = 1; p <= pdfDoc.numPages; p++) {
    const page = await pdfDoc.getPage(p);
    const tc = await page.getTextContent();
    const fullText = tc.items.map((it) => it.str).join(" ");
    const idx = fullText.toLowerCase().indexOf(q);
    if (idx !== -1) {
      const start = Math.max(0, idx - 35);
      const end = Math.min(fullText.length, idx + q.length + 55);
      matches.push({ page: p, snippet: fullText.slice(start, end) });
    }
  }
  if (!matches.length) {
    pdfFindResults.innerHTML = `<p class="text-muted">No matches found.</p>`;
    return;
  }
  pdfFindResults.innerHTML = "";
  for (const m of matches) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "w-full text-start rounded-lg border surface p-2 hover:opacity-80 cursor-pointer space-y-0.5";
    btn.innerHTML = `<div class="font-semibold">Page ${m.page}</div><div class="text-muted line-clamp-2">...${m.snippet}...</div>`;
    btn.addEventListener("click", () => renderPdfPage(m.page));
    pdfFindResults.appendChild(btn);
  }
});

// Ctrl+F / Cmd+F opens Find tab when viewing a PDF
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f" && activeMode === "pdf" && pdfDoc) {
    e.preventDefault();
    if (pdfSidePanel) {
      pdfSidePanel.hidden = false;
      pdfPanelToggle?.setAttribute("aria-expanded", "true");
      switchPdfSideTab("find");
      pdfFindInput?.focus();
    }
  }
});

// --- Floating Bottom Page Navigator ---
pdfFloatPrev?.addEventListener("click", () => {
  if (pdfPageNum > 1) renderPdfPage(pdfPageNum - 1);
});
pdfFloatNext?.addEventListener("click", () => {
  if (pdfDoc && pdfPageNum < pdfDoc.numPages) renderPdfPage(pdfPageNum + 1);
});
pdfFloatZoomOut?.addEventListener("click", () => pdfZoomOut?.click());
pdfFloatZoomIn?.addEventListener("click", () => pdfZoomIn?.click());
pdfFloatTop?.addEventListener("click", () => {
  pdfCanvasWrap?.scrollTo({ top: 0, behavior: "smooth" });
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// --- Edge-style Read Aloud (TTS) with live word-by-word highlighting ---
let ttsState = "stopped"; // "stopped" | "playing" | "paused"
let ttsUtterance = null;
let ttsFallbackTimer = null;
let ttsReceivedBoundary = false;
let ttsWords = [];
let ttsSegments = [];
let ttsFullText = "";

function clearTtsHighlight() {
  pdfHighlightLayer?.querySelectorAll(".pdf-tts-word").forEach((el) => el.remove());
}

function stopTts() {
  ttsState = "stopped";
  if (ttsFallbackTimer) {
    clearTimeout(ttsFallbackTimer);
    ttsFallbackTimer = null;
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  ttsUtterance = null;
  clearTtsHighlight();
  if (ttsPlayLabel) ttsPlayLabel.textContent = "Play";
  if (ttsStatus) ttsStatus.textContent = "Ready";
}

function populateTtsVoices() {
  if (!ttsVoiceSelect || !("speechSynthesis" in window)) return;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return;
  const savedVoice = safeStorage.get(`${STORAGE_PREFIX}:tts-voice`);
  ttsVoiceSelect.innerHTML = "";
  voices.forEach((v, idx) => {
    const opt = document.createElement("option");
    opt.value = v.name;
    opt.textContent = `${v.name} (${v.lang})`;
    if (savedVoice ? v.name === savedVoice : (v.default || idx === 0)) {
      opt.selected = true;
    }
    ttsVoiceSelect.appendChild(opt);
  });
}

if ("speechSynthesis" in window) {
  populateTtsVoices();
  window.speechSynthesis.addEventListener("voiceschanged", populateTtsVoices);
}

const savedTtsRate = safeStorage.get(`${STORAGE_PREFIX}:tts-rate`);
if (ttsRateSelect && savedTtsRate) {
  ttsRateSelect.value = savedTtsRate;
}

function buildTtsWordMap() {
  ttsSegments = [];
  ttsWords = [];
  ttsFullText = "";
  if (!pdfTextLayer || !pdfPageContainer) return;

  const pageRect = pdfPageContainer.getBoundingClientRect();
  const hasPageRect = pageRect.height > 0;

  const walker = document.createTreeWalker(pdfTextLayer, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const rawVal = node.nodeValue || "";
    if (!rawVal.trim()) continue;

    // Ignore running headers (top < 6.5%) and footers/page numbers (bottom > 92.5%)
    const parentEl = node.parentElement;
    if (hasPageRect && parentEl) {
      const r = parentEl.getBoundingClientRect();
      if (r.height > 0) {
        const centerY = (r.top + r.height / 2 - pageRect.top) / pageRect.height;
        if (centerY < 0.065 || centerY > 0.925) {
          continue;
        }
      }
    }

    // Collapse internal whitespace runs to single spaces so speechSynthesis charIndex never drifts
    const normalized = rawVal.replace(/\s+/g, " ").trim();
    if (!normalized) continue;

    if (ttsFullText.length > 0) {
      ttsFullText += " ";
    }
    const globalStart = ttsFullText.length;
    ttsFullText += normalized;
    ttsSegments.push({
      node,
      rawLen: rawVal.length,
      normLen: normalized.length,
      globalStart,
      globalEnd: ttsFullText.length,
    });
  }

  const re = /\S+/g;
  let m;
  while ((m = re.exec(ttsFullText)) !== null) {
    ttsWords.push({ text: m[0], start: m.index, end: m.index + m[0].length });
  }
}

function getGlobalCharFromDomPoint(targetNode, targetOffset) {
  for (const seg of ttsSegments) {
    if (seg.node === targetNode) {
      return Math.min(seg.globalEnd, seg.globalStart + Math.max(0, targetOffset));
    }
  }
  return 0;
}

function highlightWordRange(globalStart, globalEnd) {
  if (!pdfHighlightLayer || !pdfPageContainer) return;
  clearTtsHighlight();
  const pageRect = pdfPageContainer.getBoundingClientRect();
  if (!pageRect.width || !pageRect.height) return;

  let firstTopPx = null;
  for (const seg of ttsSegments) {
    if (seg.globalEnd <= globalStart || seg.globalStart >= globalEnd) continue;
    const normStart = Math.max(0, globalStart - seg.globalStart);
    const normEnd = Math.min(seg.normLen, globalEnd - seg.globalStart);
    if (normEnd <= normStart) continue;

    // Map normalized offsets back proportionally to raw DOM text node offsets
    const rawVal = seg.node.nodeValue || "";
    const leadTrim = rawVal.length - rawVal.trimStart().length;
    const scale = seg.normLen > 0 ? (rawVal.trim().length / seg.normLen) : 1;
    const localStart = Math.min(rawVal.length, leadTrim + Math.floor(normStart * scale));
    const localEnd = Math.min(rawVal.length, Math.max(localStart + 1, leadTrim + Math.ceil(normEnd * scale)));

    const range = document.createRange();
    range.setStart(seg.node, localStart);
    range.setEnd(seg.node, localEnd);
    for (const r of range.getClientRects()) {
      if (r.width < 1 || r.height < 1) continue;
      if (firstTopPx === null) firstTopPx = r.top;
      const box = document.createElement("div");
      box.className = "pdf-tts-word";
      box.style.left = `${(((r.left - pageRect.left) / pageRect.width) * 100).toFixed(2)}%`;
      box.style.top = `${(((r.top - pageRect.top) / pageRect.height) * 100).toFixed(2)}%`;
      box.style.width = `${((r.width / pageRect.width) * 100).toFixed(2)}%`;
      box.style.height = `${((r.height / pageRect.height) * 100).toFixed(2)}%`;
      pdfHighlightLayer.appendChild(box);
    }
  }

  // Keep spoken word in view inside the PDF scroller
  if (firstTopPx !== null && pdfCanvasWrap) {
    const wrapRect = pdfCanvasWrap.getBoundingClientRect();
    if (firstTopPx < wrapRect.top + 48 || firstTopPx > wrapRect.bottom - 96) {
      const targetTop = pdfCanvasWrap.scrollTop + (firstTopPx - wrapRect.top) - wrapRect.height * 0.35;
      pdfCanvasWrap.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
    }
  }
}

function highlightWordAtChar(charIdx, charLen = 0) {
  if (charLen > 0) {
    highlightWordRange(charIdx, charIdx + charLen);
    return;
  }
  if (!ttsWords.length) return;
  let match = ttsWords.find((w) => charIdx >= w.start && charIdx <= w.end);
  if (!match) {
    match = ttsWords.find((w) => w.start >= charIdx) || ttsWords[ttsWords.length - 1];
  }
  if (match) {
    highlightWordRange(match.start, match.end);
  }
}

function splitIntoSentenceChunks(text, baseOffset) {
  const chunks = [];
  const re = /[^.!?\n]+(?:[.!?\n]+|$)/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    const raw = m[0];
    const leadWs = raw.length - raw.trimStart().length;
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const start = baseOffset + m.index + leadWs;
    chunks.push({ text: trimmed, start, end: start + trimmed.length });
  }
  return chunks;
}

let ttsCurrentChar = 0;

function startTtsFromChar(startChar = 0) {
  if (!("speechSynthesis" in window)) {
    if (ttsStatus) ttsStatus.textContent = "TTS unsupported";
    return;
  }
  window.speechSynthesis.cancel();
  if (ttsFallbackTimer) {
    clearTimeout(ttsFallbackTimer);
    ttsFallbackTimer = null;
  }

  buildTtsWordMap();
  const slice = ttsFullText.slice(startChar);
  const chunks = splitIntoSentenceChunks(slice, startChar);
  if (!chunks.length) {
    if (pdfDoc && pdfPageNum < pdfDoc.numPages) {
      renderPdfPage(pdfPageNum + 1).then(() => startTtsFromChar(0));
    } else {
      stopTts();
    }
    return;
  }

  const rate = Number(ttsRateSelect?.value || 1) || 1;
  const voices = window.speechSynthesis.getVoices();
  const selectedVoice = voices.find((v) => v.name === ttsVoiceSelect?.value);

  ttsState = "playing";
  if (ttsPlayLabel) ttsPlayLabel.textContent = "Pause";
  if (ttsStatus) ttsStatus.textContent = `Reading P.${pdfPageNum}`;

  let chunkIdx = 0;
  const speakNextChunk = () => {
    if (ttsState !== "playing") return;
    if (chunkIdx >= chunks.length) {
      clearTtsHighlight();
      if (pdfDoc && pdfPageNum < pdfDoc.numPages) {
        renderPdfPage(pdfPageNum + 1).then(() => {
          if (ttsState === "playing") startTtsFromChar(0);
        });
      } else {
        stopTts();
      }
      return;
    }

    const chunk = chunks[chunkIdx];
    ttsCurrentChar = chunk.start;
    const utter = new SpeechSynthesisUtterance(chunk.text);
    utter.rate = rate;
    if (selectedVoice) utter.voice = selectedVoice;

    ttsUtterance = utter;
    ttsReceivedBoundary = false;

    utter.onstart = () => {
      if (ttsUtterance !== utter || ttsState !== "playing") return;
      // Highlight the current sentence immediately; if onboundary fires, it refines to the exact word
      highlightWordRange(chunk.start, chunk.end);
    };

    utter.onboundary = (e) => {
      if (ttsUtterance !== utter || ttsState !== "playing") return;
      if (e.name && e.name !== "word") return;
      if (typeof e.charIndex === "number") {
        ttsReceivedBoundary = true;
        ttsCurrentChar = chunk.start + e.charIndex;
        // Anchor at charIndex and extract up to next whitespace if charLength is missing (e.g. Safari)
        let len = e.charLength || 0;
        if (!len) {
          const rest = chunk.text.slice(e.charIndex).match(/^\S+/);
          len = rest ? rest[0].length : 0;
        }
        highlightWordAtChar(chunk.start + e.charIndex, len);
      }
    };

    utter.onend = () => {
      if (ttsUtterance !== utter || ttsState !== "playing") return;
      chunkIdx++;
      speakNextChunk();
    };

    utter.onerror = (e) => {
      if (e.error === "canceled" || e.error === "interrupted") return;
      if (ttsUtterance === utter && ttsState === "playing") {
        stopTts();
      }
    };

    window.speechSynthesis.speak(utter);
  };

  speakNextChunk();
}

pdfTtsToggle?.addEventListener("click", () => {
  if (!pdfTtsBar) return;
  const opening = pdfTtsBar.hidden;
  pdfTtsBar.hidden = !opening;
  pdfTtsToggle.setAttribute("aria-expanded", opening ? "true" : "false");
  pdfTtsToggle.classList.toggle("btn-accent", opening);
  if (!opening) stopTts();
});

ttsPlayPause?.addEventListener("click", () => {
  if (!("speechSynthesis" in window)) return;
  if (ttsState === "stopped") {
    startTtsFromChar(0);
  } else if (ttsState === "playing") {
    window.speechSynthesis.pause();
    ttsState = "paused";
    if (ttsFallbackTimer) clearTimeout(ttsFallbackTimer);
    if (ttsPlayLabel) ttsPlayLabel.textContent = "Resume";
    if (ttsStatus) ttsStatus.textContent = "Paused";
  } else if (ttsState === "paused") {
    window.speechSynthesis.resume();
    ttsState = "playing";
    if (ttsPlayLabel) ttsPlayLabel.textContent = "Pause";
    if (ttsStatus) ttsStatus.textContent = `Reading P.${pdfPageNum}`;
  }
});

ttsStopBtn?.addEventListener("click", stopTts);

ttsRateSelect?.addEventListener("change", () => {
  safeStorage.set(`${STORAGE_PREFIX}:tts-rate`, ttsRateSelect.value);
  if (ttsState === "playing") startTtsFromChar(ttsCurrentChar);
});

ttsVoiceSelect?.addEventListener("change", () => {
  safeStorage.set(`${STORAGE_PREFIX}:tts-voice`, ttsVoiceSelect.value);
  if (ttsState === "playing") startTtsFromChar(ttsCurrentChar);
});

pdfSelReadBtn?.addEventListener("click", () => {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed) return;
  const range = sel.getRangeAt(0);
  if (pdfTtsBar) {
    pdfTtsBar.hidden = false;
    pdfTtsToggle?.setAttribute("aria-expanded", "true");
    pdfTtsToggle?.classList.add("btn-accent");
  }
  buildTtsWordMap();
  const startChar = getGlobalCharFromDomPoint(range.startContainer, range.startOffset);
  sel.removeAllRanges();
  hideSelectionPopover();
  startTtsFromChar(startChar);
});

// Double-click (or Alt+Click) any word in the PDF text layer to start reading from there
pdfTextLayer?.addEventListener("dblclick", (e) => {
  const sel = window.getSelection();
  if (!sel || !sel.rangeCount) return;
  const range = sel.getRangeAt(0);
  if (pdfTtsBar) {
    pdfTtsBar.hidden = false;
    pdfTtsToggle?.setAttribute("aria-expanded", "true");
    pdfTtsToggle?.classList.add("btn-accent");
  }
  buildTtsWordMap();
  const startChar = getGlobalCharFromDomPoint(range.startContainer, range.startOffset);
  sel.removeAllRanges();
  hideSelectionPopover();
  startTtsFromChar(startChar);
});

window.addEventListener("pagehide", stopTts);

// Bootstrap from manifest.json
(async () => {
  try {
    const res = await fetch("manifest.json");
    manifest = await res.json();
    renderLibraries();

    let initialItem = manifest.items[0];
    let initialMode = null;
    const savedLast = safeStorage.get(`${STORAGE_PREFIX}:last-item`);
    if (savedLast) {
      try {
        const parsed = JSON.parse(savedLast);
        const found = manifest.items.find((i) => i.id === parsed.id);
        if (found) {
          initialItem = found;
          initialMode = parsed.mode;
        }
      } catch {}
    }

    if (initialItem) {
      await selectItem(initialItem, initialMode);
    } else {
      emptyState.querySelector("h2").textContent = "No content found";
      emptyState.querySelector("p").textContent = "Add PDFs or videos to content/ and rebuild.";
    }
  } catch (err) {
    emptyState.querySelector("h2").textContent = "Failed to load manifest";
    emptyState.querySelector("p").textContent = String(err);
  }
})();
