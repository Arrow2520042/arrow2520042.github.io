const THEME_STORAGE_KEY = 'tapesandcassettes-theme';

(function applySavedThemeEarly() {
    try {
        if (localStorage.getItem(THEME_STORAGE_KEY) === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
        }
    } catch (_) {
        // Ignore storage access errors in restricted modes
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
<li class="search-nav-item"><a href="/subpages/search.html" class="header-shortcut nav-icon-btn search-shortcut" aria-label="Search collection" title="Search collection"><svg class="nav-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg><span class="nav-icon-label">Search</span></a></li>
<li class="theme-toggle-item"><button type="button" id="theme-toggle" class="header-shortcut nav-icon-btn theme-toggle-btn" aria-label="Switch to dark mode" title="Switch to dark mode" aria-pressed="false"></button></li>
`;

const NAV_MENU_DESKTOP_BREAKPOINT = 1080;

const MOON_ICON_SVG = '<svg class="nav-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
const SUN_ICON_SVG = '<svg class="nav-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';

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
        if (event.newValue === "dark") {
            document.documentElement.setAttribute("data-theme", "dark");
        } else {
            document.documentElement.removeAttribute("data-theme");
        }
        syncThemeToggleButton(document.getElementById("theme-toggle"));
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

            if (link.href && link.href.startsWith(window.location.origin) && !link.closest('.dropdown-content') && !link.closest('.dropdown')) {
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
//Obsluga powieszkania zdjec
document.addEventListener('DOMContentLoaded', function() {
    let currentIndex = -1;
    let blockZElements = [];

    function openOverlay(index) {
        const clickedElement = blockZElements[index];
        if (!clickedElement) return;

        const overlay = document.createElement('div');
        overlay.className = 'image-overlay';

        const img = document.createElement('img');
        const clickedThumb = clickedElement.querySelector('img');
        img.src = clickedElement.href;
        img.alt = clickedThumb ? clickedThumb.alt : '';

        overlay.appendChild(img);
        document.body.appendChild(overlay);

        let scale = 1;
        let translateX = 0;
        let translateY = 0; 

        requestAnimationFrame(() => {
        overlay.style.opacity = 1;
        img.style.transform = `scale(${scale}) translate(${translateX}px, ${translateY}px)`;
        });

        function closeOverlay() {
        overlay.style.opacity = 0;
        img.style.transform = `scale(0.8) translate(0, 0)`;
        setTimeout(() => {
            document.body.removeChild(overlay);
            document.removeEventListener('keydown', keyHandler);
            overlay.removeEventListener('wheel', zoomHandler);
        }, 300);
        }

        function keyHandler(e) {
            if (e.key === 'Escape') {
                closeOverlay();
            } else if (e.key === 'ArrowRight') {
                currentIndex = (currentIndex + 1) % blockZElements.length;
                const nextThumb = blockZElements[currentIndex].querySelector('img');
                img.src = blockZElements[currentIndex].href;
                img.alt = nextThumb ? nextThumb.alt : '';
            } else if (e.key === 'ArrowLeft') {
                currentIndex = (currentIndex - 1 + blockZElements.length) % blockZElements.length;
                const prevThumb = blockZElements[currentIndex].querySelector('img');
                img.src = blockZElements[currentIndex].href;
                img.alt = prevThumb ? prevThumb.alt : '';
            }
        }

        function zoomHandler(e) {
        e.preventDefault();
        const rect = img.getBoundingClientRect();
        const cursorX = e.clientX - rect.left; 
        const cursorY = e.clientY - rect.top;  
        const offsetX = (cursorX / rect.width - 0.5) * 1.5; 
        const offsetY = (cursorY / rect.height - 0.5) * 1.5; 

        if (e.deltaY < 0) {
            scale = Math.min(scale + 0.1, 3); 
            translateX -= offsetX * 15 * (scale - 1); 
            translateY -= offsetY * 15 * (scale - 1); 
        } else {
            scale = Math.max(scale - 0.1, 0.9); 
            if (scale === 0.9) {
                translateX = 0;
                translateY = 0;
            }
        }

    img.style.transform = `scale(${scale}) translate(${translateX}px, ${translateY}px)`;
}
    

        document.addEventListener('keydown', keyHandler);
        overlay.addEventListener('wheel', zoomHandler);

        overlay.addEventListener('click', function() {
            closeOverlay();
        });
    }

    document.body.addEventListener('click', function(event) {
        const clickedElement = event.target.closest('.blockZ');
        if (!clickedElement) return;

        event.preventDefault();

        blockZElements = Array.from(document.querySelectorAll('.container .blockZ'));
        currentIndex = blockZElements.indexOf(clickedElement);

        openOverlay(currentIndex);
    });
});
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

    function initSearchPage(jsonData, imageTags = {}) {
        const searchInput = document.getElementById('search-input');
        const clearBtn = document.getElementById('search-clear');
        const categorySelect = document.getElementById('search-category');
        const statusEl = document.getElementById('search-status');
        const resultsEl = document.getElementById('search-results');
        const loadMoreBtn = document.getElementById('search-load-more');

        if (!searchInput || !resultsEl || !statusEl) {
            return false;
        }

        const PAGE_SIZE = 60;
        const allItems = [];
        const categoryOptions = [];

        Object.entries(jsonData).forEach(([folderKey, files]) => {
            if (!Array.isArray(files) || files.length === 0) {
                return;
            }
            const mediaFolderPath = getMediaFolderPath(folderKey);
            if (!mediaFolderPath) {
                return;
            }
            const encodedFolderPath = encodePathSegments(mediaFolderPath);
            const meta = categoryMetadata[folderKey] || {
                label: folderKey.replace(/Media$/, ''),
                page: ''
            };

            categoryOptions.push({ key: folderKey, label: meta.label, count: files.length });

            files.forEach(filename => {
                const fileNameWithoutExt = removeExtension(filename);
                const encodedFilename = encodeURIComponent(filename);
                const imageUrl = `../${encodedFolderPath}/${encodedFilename}`;
                const tagEntry = getImageTagEntry(imageTags, folderKey, filename);
                const customAlt = tagEntry && typeof tagEntry.alt === 'string' ? tagEntry.alt.trim() : '';
                const tags = tagEntry ? normalizeTags(tagEntry.tags) : [];
                const altText = buildImageAlt(filename, tagEntry);

                const normName = normalizeSearchText(fileNameWithoutExt);
                const normAlt = normalizeSearchText(customAlt);
                const normTags = normalizeSearchText(tags.join(' '));
                const normCategory = normalizeSearchText(meta.label);

                allItems.push({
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

        categoryOptions.sort((a, b) => a.label.localeCompare(b.label));
        if (categorySelect) {
            categoryOptions.forEach(opt => {
                const optionEl = document.createElement('option');
                optionEl.value = opt.key;
                optionEl.textContent = `${opt.label} (${opt.count})`;
                categorySelect.appendChild(optionEl);
            });
        }

        let currentMatches = [];
        let renderedCount = 0;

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
            nextSlice.forEach(item => {
                fragment.appendChild(createResultCard(item));
            });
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
            window.history.replaceState(null, '', url.toString());
        }

        function runSearch() {
            const rawQuery = searchInput.value.trim();
            const selectedCategory = categorySelect ? categorySelect.value : '';

            if (clearBtn) {
                clearBtn.hidden = rawQuery.length === 0;
            }

            syncUrlParams(rawQuery, selectedCategory);
            resultsEl.innerHTML = '';
            renderedCount = 0;

            if (!rawQuery && !selectedCategory) {
                currentMatches = [];
                if (loadMoreBtn) loadMoreBtn.hidden = true;
                statusEl.textContent = `Ready to search ${allItems.length.toLocaleString('en-US')} photos across ${categoryOptions.length} categories.`;
                const empty = document.createElement('p');
                empty.className = 'search-empty-state';
                empty.textContent = 'Type a name, model, alt keyword, or tag above — or choose a category.';
                resultsEl.appendChild(empty);
                return;
            }

            const normQuery = normalizeSearchText(rawQuery);
            const tokens = normQuery ? normQuery.split(/\s+/).filter(Boolean) : [];

            const scored = [];
            for (const item of allItems) {
                if (selectedCategory && item.folderKey !== selectedCategory) {
                    continue;
                }
                if (tokens.length > 0 && !tokens.every(token => item.normAll.includes(token))) {
                    continue;
                }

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
                if (item.tags.length > 0 || item.customAlt) {
                    score += 3;
                }

                scored.push({ item, score });
            }

            scored.sort((a, b) => b.score - a.score || a.item.fileNameWithoutExt.localeCompare(b.item.fileNameWithoutExt));
            currentMatches = scored.map(entry => entry.item);

            if (currentMatches.length === 0) {
                if (loadMoreBtn) loadMoreBtn.hidden = true;
                statusEl.textContent = `No matching photos found for "${rawQuery}".`;
                const empty = document.createElement('p');
                empty.className = 'search-empty-state';
                empty.textContent = 'Try fewer words, another model number, or switch the category filter to "All categories".';
                resultsEl.appendChild(empty);
                return;
            }

            const labelWord = currentMatches.length === 1 ? 'photo' : 'photos';
            statusEl.textContent = rawQuery
                ? `Found ${currentMatches.length.toLocaleString('en-US')} ${labelWord} matching "${rawQuery}".`
                : `Showing ${currentMatches.length.toLocaleString('en-US')} ${labelWord} in selected category.`;

            renderNextBatch();
        }

        let debounceTimer = null;
        searchInput.addEventListener('input', () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(runSearch, 140);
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

        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', renderNextBatch);
        }

        const initialParams = new URLSearchParams(window.location.search);
        const initialQuery = initialParams.get('q');
        const initialCat = initialParams.get('cat');
        if (initialQuery) {
            searchInput.value = initialQuery;
        }
        if (initialCat && categorySelect) {
            categorySelect.value = initialCat;
        }

        runSearch();
        return true;
    }

    // Ładowanie plików JSON (wyszukiwarka zawsze; galeria tylko jako fallback, gdy brak statycznego HTML)
    const isSearchPage = Boolean(document.getElementById('search-input'));
    const hasStaticGallery = Boolean(document.querySelector('.container .blockZ'));
    const hasGalleryFolder = Boolean(getCurrentFolder());

    if (isSearchPage || (hasGalleryFolder && !hasStaticGallery)) {
        const loadImages = fetch('../images.json').then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        });

        const loadImageTags = fetch('../image_tags.json')
            .then(response => (response.ok ? response.json() : {}))
            .catch(() => ({}));

        Promise.all([loadImages, loadImageTags])
            .then(([data, imageTags]) => {
                if (isSearchPage) {
                    initSearchPage(data, imageTags);
                } else {
                    generateElementsFromJSON(data, imageTags);
                }
            })
            .catch(error => {
                console.error('Error loading JSON:', error);
                const statusEl = document.getElementById('search-status');
                if (statusEl) {
                    statusEl.textContent = 'Could not load image index.';
                }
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