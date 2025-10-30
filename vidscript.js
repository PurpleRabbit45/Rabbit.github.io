// Video search/filter functionality

const videoSearch = document.getElementById('video-search');
let videoSearchBtn = document.getElementById('video-search-btn');

// Add a search button if it doesn't exist
if (!videoSearchBtn && videoSearch) {
    videoSearchBtn = document.createElement('button');
    videoSearchBtn.id = 'video-search-btn';
    videoSearchBtn.textContent = 'Search';
    videoSearch.parentNode.insertBefore(videoSearchBtn, videoSearch.nextSibling);
}

// Debounce helper (used for input events)
function debounce(fn, wait = 160) {
    let t;
    return function(...args) {
        clearTimeout(t);
        t = setTimeout(() => fn.apply(this, args), wait);
    };
}

// Filter and hide whole .video-item elements based on title + data-tags
function filterVideos() {
    const videoList = document.getElementById('video-list');
    if (!videoList) return;
    const items = Array.from(videoList.querySelectorAll('.video-item'));
    const query = (document.getElementById('video-search')?.value || '').trim().toLowerCase();
    const tagDropdown = document.getElementById('tag-dropdown');
    const selectedTag = tagDropdown?.value.toLowerCase() || '';
    let visible = 0;
    items.forEach(item => {
        const title = (item.getAttribute('data-title') || '').toLowerCase();
        const tags = (item.querySelector('video')?.getAttribute('data-tags') || '').toLowerCase();
        let matchesQuery = query === '' || (title + ' ' + tags).includes(query);
        let matchesTag = selectedTag === '' || tags.includes(selectedTag);
        if (matchesQuery && matchesTag) {
            item.style.display = '';
            visible++;
        } else {
            item.style.display = 'none';
        }
    });
    const noResults = document.getElementById('no-results');
    if (noResults) noResults.style.display = visible === 0 ? '' : 'none';
}

if (videoSearch) {
    videoSearch.addEventListener('input', debounce(filterVideos, 160));
}
if (videoSearchBtn) {
    videoSearchBtn.addEventListener('click', filterVideos);
}

// Attach change event for the tag dropdown
const tagDropdown = document.getElementById('tag-dropdown');
if(tagDropdown) {
    tagDropdown.addEventListener('change', filterVideos);
}

// ...existing code...
// Add behavior: when a video plays, mark its parent .video-item as playing and pause others.
// The playing class is NOT removed on pause/ended so the enlarged state persists until another video is played.
(function () {
    function onPlay(e) {
        const v = e.target;
        // remove playing from any other items
        document.querySelectorAll('.video-item.playing').forEach(it => it.classList.remove('playing'));
        // pause other videos
        document.querySelectorAll('video').forEach(other => { if (other !== v) try { other.pause(); } catch (err) {} });
        const item = v.closest('.video-item');
        if (item) item.classList.add('playing');
        // force scroll into view for better UX
        if (item) item.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function attachHandlers() {
        const videos = document.querySelectorAll('#video-list video');
        videos.forEach(v => {
            v.removeEventListener('play', onPlay);
            v.addEventListener('play', onPlay);
            // no pause/ended handlers that remove the .playing class — state persists until another play()
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', attachHandlers);
    } else {
        attachHandlers();
    }

    // If your app dynamically updates #video-list, you can re-run attachHandlers()
    // e.g. window.attachVideoHandlers = attachHandlers;
})();
 // ...existing code...