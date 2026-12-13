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
      <div class="flex gap-1.5 overflow-x-auto pb-1">${pills}</div>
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
    const viewport = page.getViewport({ scale: scale * dpr });
    const ctx = pdfCanvas.getContext("2d");
    pdfCanvas.width = Math.floor(viewport.width);
    pdfCanvas.height = Math.floor(viewport.height);
    pdfCanvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
    pdfCanvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

    await page.render({ canvasContext: ctx, viewport }).promise;

    pdfPageNum = num;
    pdfPageInput.value = String(num);
    pdfPrev.disabled = num <= 1;
    pdfNext.disabled = num >= pdfDoc.numPages;
    if (pdfProgressBar && pdfDoc.numPages > 0) {
      pdfProgressBar.style.width = `${((num / pdfDoc.numPages) * 100).toFixed(1)}%`;
    }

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
    pdfPageInput.max = String(pdfDoc.numPages);

    const clamped = Math.min(Math.max(1, startPage), pdfDoc.numPages);
    if (clamped > 1) {
      pdfResumeBadge.textContent = `Resumed P.${clamped}`;
      pdfResumeBadge.hidden = false;
    }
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
