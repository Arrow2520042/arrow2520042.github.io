const THEME_STORAGE_KEY = 'tapesandcassettes-theme';
const DENSITY_STORAGE_KEY = 'tapesandcassettes-density';

(function applySavedPreferencesEarly() {
    try {
        if (localStorage.getItem(THEME_STORAGE_KEY) !== 'light') {
            document.documentElement.setAttribute('data-theme', 'dark');
        }
        if (localStorage.getItem(DENSITY_STORAGE_KEY) === 'compact') {
            document.documentElement.setAttribute('data-density', 'compact');
        }
    } catch (_) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
})();

const SHARED_NAV_MENU_TEMPLATE = `
<li><a href="/subpages/historie.html" class="wanted-list header-shortcut info-shortcut">Sick stories!</a></li>
<li class="dropdown">
    <a href="/subpages/page1.html">Data Storage Media ▾</a>
    <ul class="dropdown-content">
        <li class="sub-dropdown">
            <a href="/subpages/page1.html">Diskettes ▸</a>
            <ul class="sub-dropdown-content">
                <li><a href="/page1subpages/page1-1.html">2 inches</a></li>
                <li><a href="/page1subpages/page1-2.html">2.5 inches</a></li>
                <li><a href="/page1subpages/page1-3.html">2.6 inches</a></li>
                <li><a href="/page1subpages/page1-4.html">2.8 inches</a></li>
                <li><a href="/page1subpages/page1-5.html">3 inches</a></li>
                <li><a href="/page1subpages/page1-6.html">3.5 inches</a></li>
                <li><a href="/page1subpages/page1-7.html">3.94 inches</a></li>
                <li><a href="/page1subpages/page1-8.html">5.25 inches</a></li>
                <li><a href="/page1subpages/page1-9.html">8 inches</a></li>
            </ul>
        </li>
        <li class="sub-dropdown">
            <a href="/subpages/page2.html">Discs ▸</a>
            <ul class="sub-dropdown-content">
                <li class="sub-sub-dropdown">
                    <a href="/page2subpages/page2-1.html">Audio ▸</a>
                    <ul class="sub-sub-dropdown-content">
                        <li><a href="/page2-1subpages/page2-1-1.html">Magnetic</a></li>
                        <li><a href="/page2-1subpages/page2-1-2.html">Optical</a></li>
                        <li><a href="/page2-1subpages/page2-1-5.html">Optical Recordable</a></li>
                        <li><a href="/page2-1subpages/page2-1-3.html">Other Audio</a></li>
                        <li><a href="/page2-1subpages/page2-1-4.html">Vinyls</a></li>
                    </ul>
                </li>
                <li class="sub-sub-dropdown">
                    <a href="/page2subpages/page2-2.html">Data & Game & Photo & Video ▸</a>
                    <ul class="sub-sub-dropdown-content">
                        <li><a href="/page2-2subpages/page2-2-1.html">Optical</a></li>
                        <li><a href="/page2-2subpages/page2-2-3.html">Optical Recordable</a></li>
                        <li><a href="/page2-2subpages/page2-2-2.html">Vinyls</a></li>
                    </ul>
                </li>
                <li class="sub-sub-dropdown">
                    <a href="/page2subpages/page2-3.html">Video ▸</a>
                    <ul class="sub-sub-dropdown-content">
                        <li><a href="/page2-3subpages/page2-3-1.html">Magnetic</a></li>
                        <li><a href="/page2-3subpages/page2-3-2.html">Optical</a></li>
                        <li><a href="/page2-3subpages/page2-3-3.html">Vinyls</a></li>
                    </ul>
                </li>
                <li><a href="/page2subpages/page2-4.html">Photo</a></li>
            </ul>
        </li>
        <li class="sub-dropdown">
            <a href="/subpages/page3.html">Removable Discs ▸</a>
            <ul class="sub-dropdown-content">
                <li><a href="/page3subpages/page3-1.html">Magnetic</a></li>
                <li><a href="/page3subpages/page3-2.html">Optical</a></li>
            </ul>
        </li>
        <li class="sub-dropdown">
            <a href="/subpages/page4.html">Tapes & Cassettes ▸</a>
            <ul class="sub-dropdown-content">
                <li class="sub-sub-dropdown">
                    <a href="/page4subpages/page4-1.html">Audio ▸</a>
                    <ul class="sub-sub-dropdown-content">
                        <li><a href="/page4-1subpages/page4-1-1.html">Compact Cassettes</a></li>
                        <li><a href="/page4-1subpages/page4-1-2.html">Small Cassettes</a></li>
                        <li><a href="/page4-1subpages/page4-1-3.html">Other</a></li>
                    </ul>
                </li>
                <li><a href="/page4subpages/page4-2.html">Data</a></li>
                <li><a href="/page4subpages/page4-3.html">Video</a></li>
            </ul>
        </li>
        <li><a href="/subpages/page5.html">Other Media</a></li>
        <li><a href="/subpages/page10.html">Lots</a></li>
        <li><a href="/subpages/page15.html">Santana Abraxas CDs</a></li>
        <li><a href="/subpages/page18.html">TDK D</a></li>
    </ul>
</li>
<li class="dropdown">
    <a href="/subpages/page6.html">Other Collectables ▾</a>
    <ul class="dropdown-content">
        <li><a href="/subpages/page6.html">Butterflies</a></li>
        <li><a href="/subpages/page7.html">CPUs</a></li>
        <li><a href="/subpages/page8.html">HDDs</a></li>
        <li><a href="/subpages/page9.html">Light Bulbs</a></li>
        <li><a href="/subpages/page11.html">Minerals</a></li>
        <li><a href="/subpages/page12.html">PC Cards</a></li>
        <li class="sub-dropdown">
            <a href="#">Airplane Models ▸</a>
            <ul class="sub-dropdown-content">
                <li><a href="/page13subpages/page13-1.html">32 scale</a></li>
                <li><a href="/page13subpages/page13-2.html">35 scale</a></li>
                <li><a href="/page13subpages/page13-3.html">48 scale</a></li>
                <li><a href="/page13subpages/page13-4.html">72 scale</a></li>
                <li><a href="/page13subpages/page13-5.html">87 scale</a></li>
            </ul>
        </li>
        <li><a href="/subpages/page14.html">Porcelain Cups</a></li>
        <li><a href="/subpages/page16.html">Stamps</a></li>
        <li><a href="/subpages/page17.html">Stickers</a></li>
        <li><a href="/subpages/page19.html">Train Bahns H0</a></li>
    </ul>
</li>
<li><a href="/subpages/page20.html" class="wanted-list header-shortcut">Wanted</a></li>
<li><a href="/subpages/about.html" class="about-shortcut header-shortcut">About Me</a></li>
<li class="density-toggle-item"><button type="button" id="density-toggle" class="header-shortcut nav-icon-btn density-toggle-btn" aria-label="Switch to compact grid" title="Compact grid view" aria-pressed="false"></button></li>
<li class="theme-toggle-item"><button type="button" id="theme-toggle" class="header-shortcut nav-icon-btn theme-toggle-btn" aria-label="Switch to light mode" title="Switch to light mode" aria-pressed="true"></button></li>
`;

const NAV_MENU_DESKTOP_BREAKPOINT = 1080;

const MOON_ICON_SVG = '<svg class="nav-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
const SUN_ICON_SVG = '<svg class="nav-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
const COMPACT_GRID_SVG = '<svg class="nav-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="4" height="4" rx="0.6"></rect><rect x="10" y="3" width="4" height="4" rx="0.6"></rect><rect x="17" y="3" width="4" height="4" rx="0.6"></rect><rect x="3" y="10" width="4" height="4" rx="0.6"></rect><rect x="10" y="10" width="4" height="4" rx="0.6"></rect><rect x="17" y="10" width="4" height="4" rx="0.6"></rect><rect x="3" y="17" width="4" height="4" rx="0.6"></rect><rect x="10" y="17" width="4" height="4" rx="0.6"></rect><rect x="17" y="17" width="4" height="4" rx="0.6"></rect></svg>';
const STANDARD_GRID_SVG = '<svg class="nav-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect></svg>';

function isCompactDensityActive() {
    return document.documentElement.getAttribute('data-density') === 'compact';
}

function syncDensityToggleButton(button) {
    if (!button) {
        return;
    }
    const compact = isCompactDensityActive();
    const labelText = compact ? 'Standard Grid' : 'Compact Grid';
    const ariaLabel = compact ? 'Switch to standard grid view' : 'Switch to compact grid view';
    button.innerHTML = `${compact ? STANDARD_GRID_SVG : COMPACT_GRID_SVG}<span class="nav-icon-label">${labelText}</span>`;
    button.setAttribute('aria-pressed', String(compact));
    button.setAttribute('aria-label', ariaLabel);
    button.setAttribute('title', ariaLabel);
}

function setDensity(density) {
    const useCompact = density === 'compact';
    if (useCompact) {
        document.documentElement.setAttribute('data-density', 'compact');
    } else {
        document.documentElement.removeAttribute('data-density');
    }
    try {
        localStorage.setItem(DENSITY_STORAGE_KEY, useCompact ? 'compact' : 'standard');
    } catch (_) {
        // Ignore storage access errors
    }
    syncDensityToggleButton(document.getElementById('density-toggle'));
}

function isDarkThemeActive() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
}

function syncThemeToggleButton(button) {
    if (!button) {
        return;
    }
    const dark = isDarkThemeActive();
    const labelText = dark ? 'Light Mode' : 'Dark Mode';
    const ariaLabel = dark ? 'Switch to light mode' : 'Switch to dark mode';
    button.innerHTML = `${dark ? SUN_ICON_SVG : MOON_ICON_SVG}<span class="nav-icon-label">${labelText}</span>`;
    button.setAttribute('aria-pressed', String(dark));
    button.setAttribute('aria-label', ariaLabel);
    button.setAttribute('title', ariaLabel);
}

function setTheme(theme) {
    const useDark = theme === 'dark';
    if (useDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
    try {
        localStorage.setItem(THEME_STORAGE_KEY, useDark ? 'dark' : 'light');
    } catch (_) {
        // Ignore storage access errors
    }
    syncThemeToggleButton(document.getElementById('theme-toggle'));
}

document.addEventListener("DOMContentLoaded", () => {
    const navMenu = document.querySelector(".nav-menu");
    if (navMenu) {
        navMenu.innerHTML = SHARED_NAV_MENU_TEMPLATE;
    }

    const densityToggle = document.getElementById("density-toggle");
    if (densityToggle) {
        syncDensityToggleButton(densityToggle);
        densityToggle.addEventListener("click", () => {
            setDensity(isCompactDensityActive() ? "standard" : "compact");
        });
    }

    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
        syncThemeToggleButton(themeToggle);
        themeToggle.addEventListener("click", () => {
            setTheme(isDarkThemeActive() ? "light" : "dark");
        });
    }
});

window.addEventListener("storage", (event) => {
    if (event.key === THEME_STORAGE_KEY) {
        if (event.newValue !== "light") {
            document.documentElement.setAttribute("data-theme", "dark");
        } else {
            document.documentElement.removeAttribute("data-theme");
        }
        syncThemeToggleButton(document.getElementById("theme-toggle"));
    } else if (event.key === DENSITY_STORAGE_KEY) {
        if (event.newValue === "compact") {
            document.documentElement.setAttribute("data-density", "compact");
        } else {
            document.documentElement.removeAttribute("data-density");
        }
        syncDensityToggleButton(document.getElementById("density-toggle"));
    }
});

//Obsluga fade-in fade-out
function showPageAfterNavigation() {
    document.body.classList.remove("fade-out");
    document.body.classList.add("fade-in");
}

document.addEventListener("DOMContentLoaded", () => {
    showPageAfterNavigation();

    const links = document.querySelectorAll("a");
    links.forEach(link => {
        link.addEventListener("click", (event) => {
            if (
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey ||
                event.button !== 0 ||
                link.classList.contains("download-button") ||
                link.classList.contains("blockZ")
            ) {
                return;
            }

            if (
                link.href &&
                link.href.startsWith(window.location.origin) &&
                !link.closest('.dropdown-content') &&
                !link.closest('.dropdown') &&
                !(link.classList.contains('search-shortcut') && document.getElementById('search-input'))
            ) {
                if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                    return;
                }
                event.preventDefault();
                document.body.classList.remove("fade-in");
                document.body.classList.add("fade-out");

                setTimeout(() => {
                    window.location.href = link.href;
                }, 100); 
            }
        });
    });
});

window.addEventListener("pageshow", showPageAfterNavigation);
//Obsluga nav
document.addEventListener("DOMContentLoaded", () => {
    const navElements = document.querySelectorAll(".block-wrapper, .header-link, .header-button");

    navElements.forEach(nav => {
        nav.addEventListener("click", () => {
            const url = nav.getAttribute("data-url");
            if (url) {
                window.location.href = url; 
            }
        });
    });
});
//Obsluga powieszkania zdjec (Lightbox: minimalistyczny podpis, center zoom, drag-to-pan, pinch-to-zoom, swipe)
(function initLightboxSystem() {
    let activeCleanup = null;

    function getFilenameFromHref(href) {
        try {
            const urlObj = new URL(href, window.location.href);
            const parts = urlObj.pathname.split('/');
            return decodeURIComponent(parts[parts.length - 1] || '');
        } catch (_) {
            return '';
        }
    }

    function updatePhotoQueryParam(photoKey) {
        try {
            const url = new URL(window.location.href);
            if (photoKey) {
                url.searchParams.set('photo', photoKey);
            } else {
                url.searchParams.delete('photo');
            }
            window.history.replaceState(null, '', url.toString());
        } catch (_) {
            // Ignore history errors on file://
        }
    }

    function touchDistance(t1, t2) {
        return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
    }

    function openLightbox(items, startIndex, options = {}) {
        if (!Array.isArray(items) || items.length === 0) {
            return;
        }
        if (activeCleanup) {
            activeCleanup(true);
        }

        let currentIndex = Math.max(0, Math.min(startIndex, items.length - 1));
        const syncPhotoParam = Boolean(options.syncPhotoParam);
        const onRandom = typeof options.onRandom === 'function' ? options.onRandom : null;
        const prevHtmlOverflow = document.documentElement.style.overflow;
        document.documentElement.style.overflow = 'hidden';

        const overlay = document.createElement('div');
        overlay.className = 'image-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', 'Image viewer');

        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'lightbox-close';
        closeBtn.setAttribute('aria-label', 'Close image viewer');
        closeBtn.innerHTML = '&times;';

        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'lightbox-nav lightbox-prev';
        prevBtn.setAttribute('aria-label', 'Previous image');
        prevBtn.innerHTML = '&#8249;';

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'lightbox-nav lightbox-next';
        nextBtn.setAttribute('aria-label', 'Next image');
        nextBtn.innerHTML = '&#8250;';

        const stage = document.createElement('div');
        stage.className = 'lightbox-stage';

        const img = document.createElement('img');
        img.className = 'lightbox-image';
        img.draggable = false;
        stage.appendChild(img);

        const captionWrap = document.createElement('div');
        captionWrap.className = 'lightbox-caption-wrap';

        const titleEl = document.createElement('div');
        titleEl.className = 'lightbox-caption-title';

        const subEl = document.createElement('div');
        subEl.className = 'lightbox-caption-sub';

        const counterEl = document.createElement('span');
        counterEl.className = 'lightbox-count-text';

        const sep1 = document.createElement('span');
        sep1.className = 'lightbox-sep';
        sep1.textContent = '·';

        const categoryLinkEl = document.createElement('a');
        categoryLinkEl.className = 'lightbox-inline-link';
        categoryLinkEl.hidden = true;

        const sep2 = document.createElement('span');
        sep2.className = 'lightbox-sep';
        sep2.textContent = '·';

        const randomLinkBtn = document.createElement('button');
        randomLinkBtn.type = 'button';
        randomLinkBtn.className = 'lightbox-inline-btn';
        randomLinkBtn.textContent = 'Another random ↻';
        randomLinkBtn.hidden = !onRandom;

        subEl.appendChild(counterEl);
        subEl.appendChild(sep1);
        subEl.appendChild(categoryLinkEl);
        subEl.appendChild(sep2);
        subEl.appendChild(randomLinkBtn);

        captionWrap.appendChild(titleEl);
        captionWrap.appendChild(subEl);

        overlay.appendChild(closeBtn);
        if (items.length > 1) {
            overlay.appendChild(prevBtn);
            overlay.appendChild(nextBtn);
        }
        overlay.appendChild(stage);
        overlay.appendChild(captionWrap);
        document.body.appendChild(overlay);

        const MIN_SCALE = 1;
        const MAX_SCALE = 4;
        const DOUBLE_TAP_SCALE = 2.25;

        let scale = 1;
        let translateX = 0;
        let translateY = 0;
        let isDraggingMouse = false;
        let dragStartX = 0;
        let dragStartY = 0;
        let dragOriginX = 0;
        let dragOriginY = 0;
        let suppressNextClick = false;

        function clampPan() {
            if (scale <= 1.001) {
                translateX = 0;
                translateY = 0;
                return;
            }
            const stageRect = stage.getBoundingClientRect();
            const baseW = img.offsetWidth || stageRect.width;
            const baseH = img.offsetHeight || stageRect.height;
            const maxX = Math.max(0, (baseW * scale - stageRect.width) / 2 + 40);
            const maxY = Math.max(0, (baseH * scale - stageRect.height) / 2 + 40);
            translateX = Math.max(-maxX, Math.min(maxX, translateX));
            translateY = Math.max(-maxY, Math.min(maxY, translateY));
        }

        function applyTransform(immediate = false) {
            if (immediate) {
                img.classList.add('is-dragging');
            } else {
                img.classList.remove('is-dragging');
            }
            img.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`;
            img.classList.toggle('is-zoomed', scale > 1.01);
        }

        function setScale(nextScale, immediate = false) {
            scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, nextScale));
            clampPan();
            applyTransform(immediate);
        }

        function resetZoom(immediate = false) {
            scale = 1;
            translateX = 0;
            translateY = 0;
            applyTransform(immediate);
        }

        function toggleDoubleZoom() {
            if (scale > 1.05) {
                resetZoom(false);
            } else {
                setScale(DOUBLE_TAP_SCALE, false);
            }
        }

        function renderCurrentItem() {
            const item = items[currentIndex];
            if (!item) return;

            resetZoom(true);
            img.src = item.src;
            img.alt = item.alt || item.caption || '';
            titleEl.textContent = item.caption || item.alt || '';

            let hasCounter = false;
            if (items.length > 1) {
                counterEl.textContent = `${currentIndex + 1} / ${items.length}`;
                counterEl.hidden = false;
                hasCounter = true;
            } else {
                counterEl.textContent = '';
                counterEl.hidden = true;
            }

            let hasCategory = false;
            if (item.categoryLabel && item.categoryUrl) {
                categoryLinkEl.href = item.categoryUrl;
                categoryLinkEl.textContent = item.categoryLabel;
                categoryLinkEl.hidden = false;
                hasCategory = true;
            } else {
                categoryLinkEl.hidden = true;
            }

            const hasRandom = Boolean(onRandom);
            sep1.hidden = !(hasCounter && hasCategory);
            sep2.hidden = !((hasCounter || hasCategory) && hasRandom);
            subEl.hidden = !(hasCounter || hasCategory || hasRandom);

            if (syncPhotoParam && item.photoKey) {
                updatePhotoQueryParam(item.photoKey);
            }
        }

        function step(delta) {
            if (items.length <= 1) {
                if (onRandom) {
                    const nextItem = onRandom();
                    if (nextItem) {
                        items = [nextItem];
                        currentIndex = 0;
                        renderCurrentItem();
                    }
                }
                return;
            }
            currentIndex = (currentIndex + delta + items.length) % items.length;
            renderCurrentItem();
        }

        function onMouseDown(e) {
            if (e.button !== 0 || scale <= 1.01) {
                return;
            }
            e.preventDefault();
            isDraggingMouse = true;
            suppressNextClick = false;
            dragStartX = e.clientX;
            dragStartY = e.clientY;
            dragOriginX = translateX;
            dragOriginY = translateY;
            img.classList.add('is-dragging');
        }

        function onMouseMove(e) {
            if (!isDraggingMouse) {
                return;
            }
            const dx = e.clientX - dragStartX;
            const dy = e.clientY - dragStartY;
            if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
                suppressNextClick = true;
            }
            translateX = dragOriginX + dx;
            translateY = dragOriginY + dy;
            clampPan();
            applyTransform(true);
        }

        function onMouseUp() {
            if (!isDraggingMouse) {
                return;
            }
            isDraggingMouse = false;
            img.classList.remove('is-dragging');
        }

        function keyHandler(e) {
            if (e.key === 'Escape') {
                closeOverlay();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                step(1);
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                step(-1);
            } else if (e.key === '+' || e.key === '=') {
                e.preventDefault();
                setScale(scale * 1.25);
            } else if (e.key === '-') {
                e.preventDefault();
                setScale(scale / 1.25);
            } else if (e.key === '0') {
                e.preventDefault();
                resetZoom();
            }
        }

        // Uniform wheel zoom centered on the image (position stays unchanged)
        function zoomHandler(e) {
            e.preventDefault();
            const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
            setScale(scale * factor, false);
        }

        // Mobile touch gestures: pinch-to-zoom, 1-finger pan when zoomed, swipe when unzoomed, double-tap
        let touchMode = 'none'; // 'pinch' | 'pan' | 'swipe'
        let pinchStartDist = 0;
        let pinchStartScale = 1;
        let touchStartX = 0;
        let touchStartY = 0;
        let touchOriginX = 0;
        let touchOriginY = 0;
        let touchMoved = false;
        let lastTapTime = 0;

        function onTouchStart(e) {
            if (e.target.closest('button, a')) {
                return;
            }
            if (e.touches.length === 2) {
                touchMode = 'pinch';
                pinchStartDist = touchDistance(e.touches[0], e.touches[1]);
                pinchStartScale = scale;
                touchMoved = true;
                img.classList.add('is-dragging');
            } else if (e.touches.length === 1) {
                touchStartX = e.touches[0].clientX;
                touchStartY = e.touches[0].clientY;
                touchOriginX = translateX;
                touchOriginY = translateY;
                touchMoved = false;
                touchMode = scale > 1.02 ? 'pan' : 'swipe';
            }
        }

        function onTouchMove(e) {
            if (touchMode === 'pinch' && e.touches.length === 2) {
                e.preventDefault();
                const dist = touchDistance(e.touches[0], e.touches[1]);
                if (pinchStartDist > 0) {
                    setScale(pinchStartScale * (dist / pinchStartDist), true);
                }
            } else if (touchMode === 'pan' && e.touches.length === 1) {
                e.preventDefault();
                const dx = e.touches[0].clientX - touchStartX;
                const dy = e.touches[0].clientY - touchStartY;
                if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
                    touchMoved = true;
                }
                translateX = touchOriginX + dx;
                translateY = touchOriginY + dy;
                clampPan();
                applyTransform(true);
            } else if (touchMode === 'swipe' && e.touches.length === 1) {
                const dx = e.touches[0].clientX - touchStartX;
                const dy = e.touches[0].clientY - touchStartY;
                if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
                    touchMoved = true;
                }
            }
        }

        function onTouchEnd(e) {
            if (e.touches.length === 0) {
                img.classList.remove('is-dragging');
                if (touchMode === 'swipe' && e.changedTouches.length === 1 && scale <= 1.02) {
                    const dx = e.changedTouches[0].clientX - touchStartX;
                    const dy = e.changedTouches[0].clientY - touchStartY;
                    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                        step(dx < 0 ? 1 : -1);
                        suppressNextClick = true;
                    } else if (!touchMoved && e.target === img) {
                        const now = Date.now();
                        if (now - lastTapTime < 280) {
                            e.preventDefault();
                            toggleDoubleZoom();
                            suppressNextClick = true;
                            lastTapTime = 0;
                        } else {
                            lastTapTime = now;
                        }
                    }
                } else if (touchMode === 'pinch' || (touchMode === 'pan' && touchMoved)) {
                    suppressNextClick = true;
                } else if (touchMode === 'pan' && !touchMoved && e.target === img) {
                    const now = Date.now();
                    if (now - lastTapTime < 280) {
                        e.preventDefault();
                        toggleDoubleZoom();
                        suppressNextClick = true;
                        lastTapTime = 0;
                    } else {
                        lastTapTime = now;
                    }
                }
                touchMode = 'none';
            } else if (e.touches.length === 1 && touchMode === 'pinch') {
                touchStartX = e.touches[0].clientX;
                touchStartY = e.touches[0].clientY;
                touchOriginX = translateX;
                touchOriginY = translateY;
                touchMode = scale > 1.02 ? 'pan' : 'none';
            }
        }

        function closeOverlay(immediate = false) {
            document.removeEventListener('keydown', keyHandler);
            overlay.removeEventListener('wheel', zoomHandler);
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseup', onMouseUp);
            document.documentElement.style.overflow = prevHtmlOverflow;
            if (syncPhotoParam) {
                updatePhotoQueryParam('');
            }
            activeCleanup = null;

            if (immediate) {
                if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
                return;
            }
            overlay.style.opacity = 0;
            setTimeout(() => {
                if (overlay.parentNode) {
                    overlay.parentNode.removeChild(overlay);
                }
            }, 180);
        }

        activeCleanup = closeOverlay;

        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeOverlay();
        });

        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            step(-1);
        });

        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            step(1);
        });

        if (onRandom) {
            randomLinkBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const nextItem = onRandom();
                if (nextItem) {
                    items = [nextItem];
                    currentIndex = 0;
                    renderCurrentItem();
                }
            });
        }

        captionWrap.addEventListener('click', (e) => {
            if (e.target.closest('a, button')) {
                e.stopPropagation();
            }
        });

        img.addEventListener('mousedown', onMouseDown);
        img.addEventListener('dblclick', (e) => {
            e.stopPropagation();
            toggleDoubleZoom();
        });

        overlay.addEventListener('touchstart', onTouchStart, { passive: true });
        overlay.addEventListener('touchmove', onTouchMove, { passive: false });
        overlay.addEventListener('touchend', onTouchEnd, { passive: false });

        overlay.addEventListener('click', (e) => {
            if (suppressNextClick) {
                suppressNextClick = false;
                return;
            }
            if (e.target === img && scale > 1.01) {
                return;
            }
            if (e.target === overlay || e.target === stage || e.target === captionWrap) {
                closeOverlay();
            }
        });

        renderCurrentItem();
        requestAnimationFrame(() => {
            overlay.style.opacity = 1;
        });

        document.addEventListener('keydown', keyHandler);
        overlay.addEventListener('wheel', zoomHandler, { passive: false });
        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseup', onMouseUp);
    }

    window.openGalleryLightbox = openLightbox;

    function buildGalleryItemsFromDOM() {
        const links = Array.from(document.querySelectorAll('.container .blockZ'));
        const isHomeSearch = Boolean(document.getElementById('search-input'));
        return links.map(link => {
            const thumb = link.querySelector('img');
            const wrapper = link.closest('.block-wrapper');
            const captionEl = wrapper ? wrapper.querySelector('.block-caption') : null;
            const catLink = wrapper ? wrapper.querySelector('.search-result-category') : null;
            const filename = getFilenameFromHref(link.href);
            return {
                element: link,
                src: link.href,
                alt: thumb ? thumb.alt : '',
                caption: captionEl ? captionEl.textContent.trim() : filename.replace(/\.[^/.]+$/, ''),
                photoKey: filename,
                categoryLabel: catLink ? catLink.textContent.trim() : '',
                categoryUrl: catLink && catLink.tagName === 'A' ? catLink.getAttribute('href') : '',
                isHomeSearch
            };
        });
    }

    function buildStoryItemsFromDOM() {
        const imgs = Array.from(document.querySelectorAll('.william-story-content img'));
        return imgs.map(img => {
            const fig = img.closest('figure');
            const figcaption = fig ? fig.querySelector('figcaption') : null;
            const captionText = figcaption
                ? figcaption.textContent.trim()
                : (img.alt || '').trim();
            return {
                element: img,
                src: img.currentSrc || img.src,
                alt: img.alt || '',
                caption: captionText,
                photoKey: ''
            };
        });
    }

    document.addEventListener('DOMContentLoaded', function() {
        document.body.addEventListener('click', function(event) {
            const clickedGalleryLink = event.target.closest('.blockZ');
            if (clickedGalleryLink) {
                event.preventDefault();
                const items = buildGalleryItemsFromDOM();
                const idx = items.findIndex(item => item.element === clickedGalleryLink);
                if (idx >= 0) {
                    openLightbox(items, idx, { syncPhotoParam: !items[idx].isHomeSearch });
                }
                return;
            }

            const clickedStoryImg = event.target.closest('.william-story-content img');
            if (clickedStoryImg) {
                event.preventDefault();
                const items = buildStoryItemsFromDOM();
                const idx = items.findIndex(item => item.element === clickedStoryImg);
                if (idx >= 0) {
                    openLightbox(items, idx, { syncPhotoParam: false });
                }
            }
        });

        const params = new URLSearchParams(window.location.search);
        const targetPhoto = params.get('photo');
        if (targetPhoto && !document.getElementById('search-input')) {
            const items = buildGalleryItemsFromDOM();
            const targetLower = targetPhoto.toLowerCase();
            const idx = items.findIndex(
                item => item.photoKey.toLowerCase() === targetLower || item.caption.toLowerCase() === targetLower
            );
            if (idx >= 0) {
                items[idx].element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                openLightbox(items, idx, { syncPhotoParam: true });
            }
        }
    });
})();
//Obsluga backspace
document.addEventListener("DOMContentLoaded", () => {
    const headerButton = document.querySelector(".header-button");

    if (!headerButton) {
        return;
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Backspace") {
            const active = document.activeElement;
            const activeTag = active ? active.tagName : "";
            if (activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT" || (active && active.isContentEditable)) {
                return;
            }
            event.preventDefault();
            const url = headerButton.getAttribute("data-url");
            if (url) {
                window.location.href = url;
            }
        }
    });
});
//Nowa wersja .json loading + lazy loading
document.addEventListener('DOMContentLoaded', function() {
    const planeModelFolders = new Set([
        '32sMedia',
        '35sMedia',
        '48sMedia',
        '72sMedia',
        '87sMedia'
    ]);

    const folderToPageMapping = {
        "2inMedia": "/page1subpages/page1-1.html",
        "2.5inMedia": "/page1subpages/page1-2.html",
        "2.6inMedia": "/page1subpages/page1-3.html",
        "2.8inMedia": "/page1subpages/page1-4.html",
        "3inMedia": "/page1subpages/page1-5.html",
        "3.5inMedia": "/page1subpages/page1-6.html",
        "3.94inMedia": "/page1subpages/page1-7.html",
        "5.25inMedia": "/page1subpages/page1-8.html",
        "8inMedia": "/page1subpages/page1-9.html",
        "32sMedia": "/page13subpages/page13-1.html",
        "35sMedia": "/page13subpages/page13-2.html",
        "48sMedia": "/page13subpages/page13-3.html",
        "72sMedia": "/page13subpages/page13-4.html",
        "87sMedia": "/page13subpages/page13-5.html",
        "otherMedia": "/subpages/page5.html",
        "butterfliesMedia": "/subpages/page6.html",
        "cpusMedia": "/subpages/page7.html",
        "hddsMedia": "/subpages/page8.html",
        "bulbsMedia": "/subpages/page9.html",
        "lotsMedia": "/subpages/page10.html",
        "mineralsMedia": "/subpages/page11.html",
        "cardsMedia": "/subpages/page12.html",
        "cupsMedia": "/subpages/page14.html",
        "santanasMedia": "/subpages/page15.html",
        "stampsMedia": "/subpages/page16.html",
        "stickersMedia": "/subpages/page17.html",
        "tdkMedia": "/subpages/page18.html",
        "trainsMedia": "/subpages/page19.html",
        "wantedMedia": "/subpages/page20.html",
        "discs-audio-magneticMedia": "/page2-1subpages/page2-1-1.html",
        "discs-audio-opticalMedia": "/page2-1subpages/page2-1-2.html",
        "discs-audio-otherMedia": "/page2-1subpages/page2-1-3.html",
        "discs-audio-vinylsMedia": "/page2-1subpages/page2-1-4.html",
        "discs-data-opticalMedia": "/page2-2subpages/page2-2-1.html",
        "discs-data-vinylsMedia": "/page2-2subpages/page2-2-2.html",
        "discs-video-magneticMedia": "/page2-3subpages/page2-3-1.html",
        "discs-video-opticalMedia": "/page2-3subpages/page2-3-2.html",
        "discs-video-vinylsMedia": "/page2-3subpages/page2-3-3.html",
        "discs-photoMedia": "/page2subpages/page2-4.html",
        "rdiscs-magneticMedia": "/page3subpages/page3-1.html",
        "rdiscs-opticalMedia": "/page3subpages/page3-2.html",
        "tapescassettes-audio-compactMedia": "/page4-1subpages/page4-1-1.html",
        "tapescassettes-audio-smallMedia": "/page4-1subpages/page4-1-2.html",
        "tapescassettes-dataMedia": "/page4subpages/page4-2.html",
        "tapescassettes-videoMedia": "/page4subpages/page4-3.html",
        "tapescassettes-audio-otherMedia": "/page4-1subpages/page4-1-3.html",
        "discs-data-opticalrecordableMedia": "/page2-2subpages/page2-2-3.html",
        "discs-audio-opticalrecordableMedia": "/page2-1subpages/page2-1-5.html"
    };

    function removeExtension(filename) {
        return filename.replace(/\.[^/.]+$/, "");
    }

    function createSafeClassName(filename) {
        return `photo-of-${removeExtension(filename)
            .replace(/\s+/g, '-') 
            .replace(/[^a-zA-Z0-9-]/g, '') 
            .toLowerCase()}`;
    }

    function getCurrentFolder() {
        const currentPath = window.location.pathname;
        for (const [folder, page] of Object.entries(folderToPageMapping)) {
            if (page === currentPath) {
                return folder;
            }
        }
        return null;
    }

    function getFolderKeyCandidates(folderKey) {
        if (!folderKey || !folderKey.endsWith('Media')) {
            return [];
        }

        const baseName = folderKey.slice(0, -5);
        const candidates = [folderKey];

        const disketteWithSpace = baseName.replace(/^(\d+(?:\.\d+)?)in$/i, '$1 inch');
        if (disketteWithSpace !== baseName) {
            candidates.push(`${disketteWithSpace}Media`);
        }

        if (baseName.startsWith('discs-')) {
            candidates.push(`2 Discs-${baseName.slice('discs-'.length)}Media`);
        }

        if (baseName.startsWith('tapescassettes-audio-')) {
            candidates.push(`tapescassettes-${baseName.slice('tapescassettes-audio-'.length)}Media`);
        }

        return [...new Set(candidates)];
    }

    function resolveFolderKeyForJson(jsonData, folderKey) {
        const candidates = getFolderKeyCandidates(folderKey);
        for (const candidate of candidates) {
            if (Object.prototype.hasOwnProperty.call(jsonData, candidate)) {
                return candidate;
            }
        }
        return null;
    }

    function getMediaFolderPath(folderKey) {
        if (!folderKey || !folderKey.endsWith('Media')) {
            return null;
        }

        const baseName = folderKey.slice(0, -5);
        const disketteMatch = baseName.match(/^(\d+(?:\.\d+)?)\s*(?:in|inch)$/i);
        if (disketteMatch) {
            return `WebMedia/1diskettes/${disketteMatch[1]} inch`;
        }

        if (planeModelFolders.has(folderKey)) {
            return `WebMedia/planes/${baseName}`;
        }

        const normalizedBaseName = baseName
            .replace(/^2\s*discs-/i, 'discs-')
            .replace(/^2discs-/i, 'discs-');

        const parts = normalizedBaseName.split('-');
        const rootRenames = {
            discs: '2 Discs',
            rdiscs: '3rdiscs',
            tapescassettes: '4tapescassettes',
            other: '5other'
        };

        if (
            parts[0] === 'tapescassettes' &&
            parts[1] === 'audio' &&
            ['compact', 'small', 'other'].includes(parts[2])
        ) {
            parts.splice(1, 1);
        }

        if (rootRenames[parts[0]]) {
            parts[0] = rootRenames[parts[0]];
        }

        return `WebMedia/${parts.join('/')}`;
    }

    function encodePathSegments(path) {
        return path.split('/').map(segment => encodeURIComponent(segment)).join('/');
    }

    function normalizeTags(rawTags) {
        if (Array.isArray(rawTags)) {
            return rawTags
                .map(tag => String(tag).trim())
                .filter(Boolean);
        }
        if (typeof rawTags === 'string') {
            return rawTags
                .split(',')
                .map(tag => tag.trim())
                .filter(Boolean);
        }
        return [];
    }

    function getImageTagEntry(imageTags, folderKey, filename) {
        if (!imageTags || typeof imageTags !== 'object') {
            return null;
        }
        const scopedKey = `${folderKey}/${filename}`;
        if (Object.prototype.hasOwnProperty.call(imageTags, scopedKey) && !scopedKey.startsWith('_')) {
            return imageTags[scopedKey];
        }
        if (Object.prototype.hasOwnProperty.call(imageTags, filename) && !filename.startsWith('_')) {
            return imageTags[filename];
        }
        return null;
    }

    function buildImageAlt(filename, tagEntry) {
        const baseFallback = removeExtension(filename);
        if (!tagEntry || typeof tagEntry !== 'object') {
            return baseFallback;
        }

        const customAlt = typeof tagEntry.alt === 'string' ? tagEntry.alt.trim() : '';
        const baseText = customAlt || baseFallback;
        const tags = normalizeTags(tagEntry.tags);

        if (tags.length === 0) {
            return baseText;
        }

        const baseLower = baseText.toLowerCase();
        const extraTags = tags.filter(tag => !baseLower.includes(tag.toLowerCase()));
        if (extraTags.length === 0) {
            return baseText;
        }

        return `${baseText} — ${extraTags.join(', ')}`;
    }

    function generateElementsFromJSON(jsonData, imageTags = {}) {
        const currentFolder = getCurrentFolder();
        if (!currentFolder) {
            console.log('No matching folder found for this page');
            return;
        }

        const resolvedFolderKey = resolveFolderKeyForJson(jsonData, currentFolder);
        if (!resolvedFolderKey) {
            console.log('No matching JSON key found for this page');
            return;
        }

        const mediaFolderPath = getMediaFolderPath(resolvedFolderKey);
        if (!mediaFolderPath) {
            console.error('Could not resolve media folder path for this page');
            return;
        }

        const container = document.querySelector('.container');
        if (!container) {
            console.error('Container element not found');
            return;
        }

        const encodedFolderPath = encodePathSegments(mediaFolderPath);

        jsonData[resolvedFolderKey].forEach(filename => {
            const blockWrapper = document.createElement('div');
            blockWrapper.className = 'block-wrapper';

            const fileNameWithoutExt = removeExtension(filename);
            const className = createSafeClassName(filename);
            const encodedFilename = encodeURIComponent(filename);
            const imageUrl = `../${encodedFolderPath}/${encodedFilename}`;
            const tagEntry = getImageTagEntry(imageTags, resolvedFolderKey, filename);
            const altText = buildImageAlt(filename, tagEntry);
            const tags = tagEntry ? normalizeTags(tagEntry.tags) : [];

            const link = document.createElement('a');
            link.href = imageUrl;
            link.className = `blockZ ${className}`;

            const img = document.createElement('img');
            img.src = imageUrl;
            img.alt = altText;
            img.className = 'blockZ-image';
            img.loading = 'lazy';
            img.decoding = 'async';
            if (tags.length > 0) {
                img.dataset.tags = tags.join(', ');
            }

            link.appendChild(img);

            const caption = document.createElement('span');
            caption.className = 'block-caption';
            caption.textContent = fileNameWithoutExt;

            blockWrapper.appendChild(link);
            blockWrapper.appendChild(caption);
            container.appendChild(blockWrapper);
        });
    }

    const categoryMetadata = {
        "2 inchMedia": { label: "Diskettes › 2 inches", page: "/page1subpages/page1-1.html" },
        "2.5 inchMedia": { label: "Diskettes › 2.5 inches", page: "/page1subpages/page1-2.html" },
        "2.6 inchMedia": { label: "Diskettes › 2.6 inches", page: "/page1subpages/page1-3.html" },
        "2.8 inchMedia": { label: "Diskettes › 2.8 inches", page: "/page1subpages/page1-4.html" },
        "3 inchMedia": { label: "Diskettes › 3 inches", page: "/page1subpages/page1-5.html" },
        "3.5 inchMedia": { label: "Diskettes › 3.5 inches", page: "/page1subpages/page1-6.html" },
        "3.94 inchMedia": { label: "Diskettes › 3.94 inches", page: "/page1subpages/page1-7.html" },
        "5.25 inchMedia": { label: "Diskettes › 5.25 inches", page: "/page1subpages/page1-8.html" },
        "8 inchMedia": { label: "Diskettes › 8 inches", page: "/page1subpages/page1-9.html" },
        "32sMedia": { label: "Airplane Models › 1:32 scale", page: "/page13subpages/page13-1.html" },
        "35sMedia": { label: "Airplane Models › 1:35 scale", page: "/page13subpages/page13-2.html" },
        "48sMedia": { label: "Airplane Models › 1:48 scale", page: "/page13subpages/page13-3.html" },
        "72sMedia": { label: "Airplane Models › 1:72 scale", page: "/page13subpages/page13-4.html" },
        "87sMedia": { label: "Airplane Models › 1:87 scale", page: "/page13subpages/page13-5.html" },
        "otherMedia": { label: "Other Media", page: "/subpages/page5.html" },
        "butterfliesMedia": { label: "Butterflies", page: "/subpages/page6.html" },
        "cpusMedia": { label: "CPUs", page: "/subpages/page7.html" },
        "hddsMedia": { label: "HDDs", page: "/subpages/page8.html" },
        "bulbsMedia": { label: "Light Bulbs", page: "/subpages/page9.html" },
        "lotsMedia": { label: "Lots", page: "/subpages/page10.html" },
        "mineralsMedia": { label: "Minerals", page: "/subpages/page11.html" },
        "cardsMedia": { label: "PC Cards", page: "/subpages/page12.html" },
        "cupsMedia": { label: "Porcelain Cups", page: "/subpages/page14.html" },
        "santanasMedia": { label: "Santana Abraxas CDs", page: "/subpages/page15.html" },
        "stampsMedia": { label: "Stamps", page: "/subpages/page16.html" },
        "stickersMedia": { label: "Stickers", page: "/subpages/page17.html" },
        "tdkMedia": { label: "TDK D", page: "/subpages/page18.html" },
        "trainsMedia": { label: "Train Bahns H0", page: "/subpages/page19.html" },
        "wantedMedia": { label: "Wanted", page: "/subpages/page20.html" },
        "2 Discs-audio-magneticMedia": { label: "Discs › Audio › Magnetic", page: "/page2-1subpages/page2-1-1.html" },
        "2 Discs-audio-opticalMedia": { label: "Discs › Audio › Optical", page: "/page2-1subpages/page2-1-2.html" },
        "2 Discs-audio-otherMedia": { label: "Discs › Audio › Other Audio", page: "/page2-1subpages/page2-1-3.html" },
        "2 Discs-audio-vinylsMedia": { label: "Discs › Audio › Vinyls", page: "/page2-1subpages/page2-1-4.html" },
        "2 Discs-audio-opticalrecordableMedia": { label: "Discs › Audio › Optical Recordable", page: "/page2-1subpages/page2-1-5.html" },
        "2 Discs-data-opticalMedia": { label: "Discs › Data › Optical", page: "/page2-2subpages/page2-2-1.html" },
        "2 Discs-data-vinylsMedia": { label: "Discs › Data › Vinyls", page: "/page2-2subpages/page2-2-2.html" },
        "2 Discs-data-opticalrecordableMedia": { label: "Discs › Data › Optical Recordable", page: "/page2-2subpages/page2-2-3.html" },
        "2 Discs-video-magneticMedia": { label: "Discs › Video › Magnetic", page: "/page2-3subpages/page2-3-1.html" },
        "2 Discs-video-opticalMedia": { label: "Discs › Video › Optical", page: "/page2-3subpages/page2-3-2.html" },
        "2 Discs-video-vinylsMedia": { label: "Discs › Video › Vinyls", page: "/page2-3subpages/page2-3-3.html" },
        "2 Discs-photoMedia": { label: "Discs › Photo", page: "/page2subpages/page2-4.html" },
        "rdiscs-magneticMedia": { label: "Removable Discs › Magnetic", page: "/page3subpages/page3-1.html" },
        "rdiscs-opticalMedia": { label: "Removable Discs › Optical", page: "/page3subpages/page3-2.html" },
        "tapescassettes-compactMedia": { label: "Tapes & Cassettes › Audio › Compact Cassettes", page: "/page4-1subpages/page4-1-1.html" },
        "tapescassettes-smallMedia": { label: "Tapes & Cassettes › Audio › Small Cassettes", page: "/page4-1subpages/page4-1-2.html" },
        "tapescassettes-otherMedia": { label: "Tapes & Cassettes › Audio › Other", page: "/page4-1subpages/page4-1-3.html" },
        "tapescassettes-dataMedia": { label: "Tapes & Cassettes › Data", page: "/page4subpages/page4-2.html" },
        "tapescassettes-videoMedia": { label: "Tapes & Cassettes › Video", page: "/page4subpages/page4-3.html" }
    };

    function normalizeSearchText(text) {
        return String(text || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase();
    }

    function initHomeSearchAndRandom() {
        const searchInput = document.getElementById('search-input');
        const clearBtn = document.getElementById('search-clear');
        const resetBtn = document.getElementById('search-reset-btn');
        const categorySelect = document.getElementById('search-category');
        const statusEl = document.getElementById('search-status');
        const resultsEl = document.getElementById('search-results');
        const resultsSection = document.getElementById('home-search-section');
        const homeCatalog = document.querySelector('.home-container');
        const loadMoreBtn = document.getElementById('search-load-more');
        const randomBtn = document.getElementById('home-random-btn');

        if (!searchInput || !resultsEl || !resultsSection) {
            return;
        }

        const PAGE_SIZE = 60;
        let allItems = null;
        let categoryOptions = [];
        let loadPromise = null;
        let currentMatches = [];
        let renderedCount = 0;

        function buildIndex(jsonData, imageTags = {}) {
            const items = [];
            const cats = [];

            Object.entries(jsonData).forEach(([folderKey, files]) => {
                if (!Array.isArray(files) || files.length === 0) return;
                const mediaFolderPath = getMediaFolderPath(folderKey);
                if (!mediaFolderPath) return;
                const encodedFolderPath = encodePathSegments(mediaFolderPath);
                const meta = categoryMetadata[folderKey] || {
                    label: folderKey.replace(/Media$/, ''),
                    page: ''
                };

                cats.push({ key: folderKey, label: meta.label, count: files.length });

                files.forEach(filename => {
                    const fileNameWithoutExt = removeExtension(filename);
                    const encodedFilename = encodeURIComponent(filename);
                    const imageUrl = `${encodedFolderPath}/${encodedFilename}`;
                    const tagEntry = getImageTagEntry(imageTags, folderKey, filename);
                    const customAlt = tagEntry && typeof tagEntry.alt === 'string' ? tagEntry.alt.trim() : '';
                    const tags = tagEntry ? normalizeTags(tagEntry.tags) : [];
                    const altText = buildImageAlt(filename, tagEntry);

                    const normName = normalizeSearchText(fileNameWithoutExt);
                    const normAlt = normalizeSearchText(customAlt);
                    const normTags = normalizeSearchText(tags.join(' '));
                    const normCategory = normalizeSearchText(meta.label);

                    items.push({
                        folderKey,
                        categoryLabel: meta.label,
                        categoryPageUrl: meta.page,
                        filename,
                        fileNameWithoutExt,
                        className: createSafeClassName(filename),
                        imageUrl,
                        altText,
                        customAlt,
                        tags,
                        normName,
                        normAlt,
                        normTags,
                        normCategory,
                        normAll: `${normName} ${normAlt} ${normTags} ${normCategory}`
                    });
                });
            });

            cats.sort((a, b) => a.label.localeCompare(b.label));
            if (categorySelect && categorySelect.options.length <= 1) {
                cats.forEach(opt => {
                    const optionEl = document.createElement('option');
                    optionEl.value = opt.key;
                    optionEl.textContent = `${opt.label} (${opt.count})`;
                    categorySelect.appendChild(optionEl);
                });
            }

            categoryOptions = cats;
            allItems = items;
            return items;
        }

        function ensureIndexLoaded() {
            if (allItems) {
                return Promise.resolve(allItems);
            }
            if (!loadPromise) {
                loadPromise = Promise.all([
                    fetch('images.json').then(r => {
                        if (!r.ok) throw new Error('Failed to load images.json');
                        return r.json();
                    }),
                    fetch('image_tags.json').then(r => (r.ok ? r.json() : {})).catch(() => ({}))
                ]).then(([data, imageTags]) => buildIndex(data, imageTags));
            }
            return loadPromise;
        }

        function createResultCard(item) {
            const blockWrapper = document.createElement('div');
            blockWrapper.className = 'block-wrapper';

            const link = document.createElement('a');
            link.href = item.imageUrl;
            link.className = `blockZ ${item.className}`;

            const img = document.createElement('img');
            img.src = item.imageUrl;
            img.alt = item.altText;
            img.className = 'blockZ-image';
            img.loading = 'lazy';
            img.decoding = 'async';
            if (item.tags.length > 0) {
                img.dataset.tags = item.tags.join(', ');
            }
            link.appendChild(img);

            const caption = document.createElement('span');
            caption.className = 'block-caption';
            caption.textContent = item.fileNameWithoutExt;

            const metaBox = document.createElement('div');
            metaBox.className = 'search-result-meta';

            if (item.categoryPageUrl) {
                const catLink = document.createElement('a');
                catLink.href = item.categoryPageUrl;
                catLink.className = 'search-result-category';
                catLink.textContent = item.categoryLabel;
                metaBox.appendChild(catLink);
            } else {
                const catSpan = document.createElement('span');
                catSpan.className = 'search-result-category';
                catSpan.textContent = item.categoryLabel;
                metaBox.appendChild(catSpan);
            }

            if (item.tags.length > 0) {
                const tagsWrap = document.createElement('div');
                tagsWrap.className = 'search-result-tags';
                item.tags.slice(0, 4).forEach(tag => {
                    const pill = document.createElement('span');
                    pill.className = 'search-tag-pill';
                    pill.textContent = tag;
                    tagsWrap.appendChild(pill);
                });
                metaBox.appendChild(tagsWrap);
            }

            blockWrapper.appendChild(link);
            blockWrapper.appendChild(caption);
            blockWrapper.appendChild(metaBox);
            return blockWrapper;
        }

        function renderNextBatch() {
            const nextSlice = currentMatches.slice(renderedCount, renderedCount + PAGE_SIZE);
            const fragment = document.createDocumentFragment();
            nextSlice.forEach(item => fragment.appendChild(createResultCard(item)));
            resultsEl.appendChild(fragment);
            renderedCount += nextSlice.length;

            if (loadMoreBtn) {
                const remaining = currentMatches.length - renderedCount;
                if (remaining > 0) {
                    loadMoreBtn.hidden = false;
                    loadMoreBtn.textContent = `Show more results (${remaining} remaining)`;
                } else {
                    loadMoreBtn.hidden = true;
                }
            }
        }

        function syncUrlParams(rawQuery, selectedCategory) {
            try {
                const url = new URL(window.location.href);
                if (rawQuery) {
                    url.searchParams.set('q', rawQuery);
                } else {
                    url.searchParams.delete('q');
                }
                if (selectedCategory) {
                    url.searchParams.set('cat', selectedCategory);
                } else {
                    url.searchParams.delete('cat');
                }
                if (url.hash === '#search' && !rawQuery) {
                    url.hash = '';
                }
                window.history.replaceState(null, '', url.toString());
            } catch (_) {
                // Ignore history errors on file://
            }
        }

        function showCatalog() {
            resultsSection.hidden = true;
            resultsEl.innerHTML = '';
            currentMatches = [];
            renderedCount = 0;
            if (loadMoreBtn) loadMoreBtn.hidden = true;
            if (homeCatalog) homeCatalog.hidden = false;
            if (clearBtn) clearBtn.hidden = true;
            syncUrlParams('', '');
        }

        function runSearch() {
            const rawQuery = searchInput.value.trim();
            const selectedCategory = categorySelect ? categorySelect.value : '';

            if (clearBtn) {
                clearBtn.hidden = rawQuery.length === 0;
            }

            if (!rawQuery && !selectedCategory) {
                showCatalog();
                return;
            }

            if (homeCatalog) homeCatalog.hidden = true;
            resultsSection.hidden = false;
            syncUrlParams(rawQuery, selectedCategory);

            if (!allItems) {
                if (statusEl) statusEl.textContent = 'Searching collection...';
                ensureIndexLoaded()
                    .then(() => runSearch())
                    .catch(err => {
                        console.error('Search index load failed:', err);
                        if (statusEl) statusEl.textContent = 'Could not load image index.';
                    });
                return;
            }

            const normQuery = normalizeSearchText(rawQuery);
            const tokens = normQuery ? normQuery.split(/\s+/).filter(Boolean) : [];
            const scored = [];

            for (const item of allItems) {
                if (selectedCategory && item.folderKey !== selectedCategory) continue;
                if (tokens.length > 0 && !tokens.every(token => item.normAll.includes(token))) continue;

                let score = 0;
                if (normQuery) {
                    if (item.normName.includes(normQuery)) score += 100;
                    if (item.normTags.includes(normQuery)) score += 90;
                    if (item.normAlt.includes(normQuery)) score += 70;
                    for (const token of tokens) {
                        if (item.normName.includes(token)) score += 20;
                        if (item.normTags.includes(token)) score += 18;
                        if (item.normAlt.includes(token)) score += 14;
                        if (item.normCategory.includes(token)) score += 5;
                    }
                }
                if (item.tags.length > 0 || item.customAlt) score += 3;
                scored.push({ item, score });
            }

            scored.sort((a, b) => b.score - a.score || a.item.fileNameWithoutExt.localeCompare(b.item.fileNameWithoutExt));
            currentMatches = scored.map(entry => entry.item);
            resultsEl.innerHTML = '';
            renderedCount = 0;

            if (currentMatches.length === 0) {
                if (loadMoreBtn) loadMoreBtn.hidden = true;
                if (statusEl) statusEl.textContent = `No matches for "${rawQuery}".`;
                const empty = document.createElement('p');
                empty.className = 'search-empty-state';
                empty.textContent = 'Try fewer words, another model number, or switch the category filter to "All categories".';
                resultsEl.appendChild(empty);
                return;
            }

            const labelWord = currentMatches.length === 1 ? 'photo' : 'photos';
            if (statusEl) {
                statusEl.textContent = rawQuery
                    ? `${currentMatches.length.toLocaleString('en-US')} ${labelWord} matching "${rawQuery}"`
                    : `${currentMatches.length.toLocaleString('en-US')} ${labelWord} in selected category`;
            }

            renderNextBatch();
        }

        function resetAll() {
            searchInput.value = '';
            if (categorySelect) categorySelect.value = '';
            showCatalog();
        }

        let debounceTimer = null;
        searchInput.addEventListener('focus', () => {
            ensureIndexLoaded().catch(() => {});
        });
        searchInput.addEventListener('input', () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(runSearch, 140);
        });
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                resetAll();
                searchInput.blur();
            }
        });

        if (categorySelect) {
            categorySelect.addEventListener('change', runSearch);
        }
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                searchInput.value = '';
                searchInput.focus();
                runSearch();
            });
        }
        if (resetBtn) {
            resetBtn.addEventListener('click', resetAll);
        }
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', renderNextBatch);
        }

        if (randomBtn) {
            let openingRandom = false;
            randomBtn.addEventListener('click', () => {
                if (openingRandom) return;
                openingRandom = true;
                randomBtn.classList.add('is-loading');

                ensureIndexLoaded()
                    .then(items => {
                        if (!items || items.length === 0) return;
                        const pick = () => {
                            const selectedCategory = categorySelect && !resultsSection.hidden ? categorySelect.value : '';
                            const pool = selectedCategory ? items.filter(it => it.folderKey === selectedCategory) : items;
                            const chosen = pool[Math.floor(Math.random() * pool.length)];
                            return {
                                src: chosen.imageUrl,
                                alt: chosen.altText,
                                caption: chosen.fileNameWithoutExt,
                                photoKey: chosen.filename,
                                categoryLabel: chosen.categoryLabel,
                                categoryUrl: chosen.categoryPageUrl
                            };
                        };
                        if (typeof window.openGalleryLightbox === 'function') {
                            window.openGalleryLightbox([pick()], 0, {
                                syncPhotoParam: false,
                                onRandom: pick
                            });
                        }
                    })
                    .catch(err => console.error('Random exhibit error:', err))
                    .finally(() => {
                        openingRandom = false;
                        randomBtn.classList.remove('is-loading');
                    });
            });
        }

        const initialParams = new URLSearchParams(window.location.search);
        const initialQuery = initialParams.get('q');
        const initialCat = initialParams.get('cat');
        if (initialQuery || initialCat) {
            if (initialQuery) searchInput.value = initialQuery;
            ensureIndexLoaded().then(() => {
                if (initialCat && categorySelect) categorySelect.value = initialCat;
                runSearch();
            }).catch(() => {});
        } else if (window.location.hash === '#search') {
            ensureIndexLoaded().catch(() => {});
            setTimeout(() => searchInput.focus(), 120);
        }
    }

    initHomeSearchAndRandom();

    // Fallback: ładowanie JSON tylko na stronach galerii, jeśli brak statycznego HTML
    const hasStaticGallery = Boolean(document.querySelector('.container .blockZ'));
    const hasGalleryFolder = Boolean(getCurrentFolder());

    if (hasGalleryFolder && !hasStaticGallery) {
        Promise.all([
            fetch('../images.json').then(response => {
                if (!response.ok) throw new Error('Network response was not ok');
                return response.json();
            }),
            fetch('../image_tags.json').then(response => (response.ok ? response.json() : {})).catch(() => ({}))
        ])
            .then(([data, imageTags]) => {
                generateElementsFromJSON(data, imageTags);
            })
            .catch(error => {
                console.error('Error loading JSON:', error);
            });
    }
});
//Obsluga scroll-down
const scrollDownTrigger = document.querySelector('.scroll-down');
if (scrollDownTrigger) {
    scrollDownTrigger.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: 'smooth'
        });
    });
}
//Obsluga scroll-up
const scrollUpTrigger = document.querySelector('.scroll-up');
if (scrollUpTrigger) {
    scrollUpTrigger.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
    });
}

const scrollUpButton = document.querySelector('.scroll-up');
const scrollDownButton = document.querySelector('.scroll-down');
const headerElement = document.querySelector('.header, header');
const footerElement = document.querySelector('footer.footer, .footer, footer');
const SCROLL_EDGE_GAP_PX = 8;

function keepScrollDownBelowHeader() {
    if (!scrollDownButton || !headerElement) {
        return;
    }

    if (!scrollDownButton.dataset.baseTopPx) {
        const computedTop = parseFloat(window.getComputedStyle(scrollDownButton).top);
        scrollDownButton.dataset.baseTopPx = String(Number.isFinite(computedTop) ? computedTop : 16);
    }

    const baseTopPx = parseFloat(scrollDownButton.dataset.baseTopPx) || 16;
    const headerRect = headerElement.getBoundingClientRect();
    const headerVisibleBottomPx = Math.max(0, headerRect.bottom);
    const requiredTopPx = Math.max(baseTopPx, headerVisibleBottomPx + SCROLL_EDGE_GAP_PX);

    scrollDownButton.style.setProperty('top', `${requiredTopPx}px`, 'important');
}

function keepScrollUpAboveFooter() {
        if (!scrollUpButton || !footerElement) {
                return;
        }

        if (!scrollUpButton.dataset.baseBottomPx) {
                const computedBottom = parseFloat(window.getComputedStyle(scrollUpButton).bottom);
                scrollUpButton.dataset.baseBottomPx = String(Number.isFinite(computedBottom) ? computedBottom : 16);
        }

        const baseBottomPx = parseFloat(scrollUpButton.dataset.baseBottomPx) || 16;
        const footerRect = footerElement.getBoundingClientRect();
        const footerVisibleFromBottomPx = Math.max(0, window.innerHeight - footerRect.top);

        const requiredBottomPx = Math.max(baseBottomPx, footerVisibleFromBottomPx + SCROLL_EDGE_GAP_PX);

        scrollUpButton.style.setProperty('bottom', `${requiredBottomPx}px`, 'important');
}

window.addEventListener('scroll', keepScrollDownBelowHeader, { passive: true });
window.addEventListener('resize', keepScrollDownBelowHeader);
window.addEventListener('load', keepScrollDownBelowHeader);
keepScrollDownBelowHeader();

window.addEventListener('scroll', keepScrollUpAboveFooter, { passive: true });
window.addEventListener('resize', keepScrollUpAboveFooter);
window.addEventListener('load', keepScrollUpAboveFooter);
keepScrollUpAboveFooter();

//Anomacja przyciskow scroll
  document.querySelectorAll('.scroll-up, .scroll-down').forEach(btn => {
    btn.addEventListener('click', function() {
        btn.classList.add('clicked');
        setTimeout(() => btn.classList.remove('clicked'), 300);
    });
});
//hamburger menu
document.addEventListener("DOMContentLoaded", function () {
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    if (!hamburger || !navMenu) {
        return;
    }

    hamburger.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });

    navMenu.addEventListener("click", function (e) {
        if (window.innerWidth >= NAV_MENU_DESKTOP_BREAKPOINT) {
            return;
        }

        const link = e.target.closest(".dropdown > a, .sub-dropdown > a, .sub-sub-dropdown > a");
        if (!link) {
            return;
        }

        const href = (link.getAttribute("href") || "").trim();
        if (href && href !== "#") {
            return;
        }

        e.preventDefault();
        const parent = link.parentElement;
        if (parent) {
            parent.classList.toggle("open");
        }
    });
});
//mobile and desktop header version
document.addEventListener('DOMContentLoaded', function() {
    const desktopVersion = document.querySelector('.desktop-version');
    const mobileVersion = document.querySelector('.mobile-version');
    const breakpoint = 820; 

    function updateHeaderVersion() {
        if (!desktopVersion || !mobileVersion) {
            return;
        }
        if (window.innerWidth > breakpoint) {
            desktopVersion.style.display = 'flex'; 
            mobileVersion.style.display = 'none'; 
        } else {
            desktopVersion.style.display = 'none'; 
            mobileVersion.style.display = 'flex'; 
        }
    }

    updateHeaderVersion();

    window.addEventListener('resize', updateHeaderVersion);
});