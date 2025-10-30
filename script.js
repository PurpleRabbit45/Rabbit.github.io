// JS test button functionality
const jsTestBtn = document.getElementById('js-test-btn');
const jsTestResult = document.getElementById('js-test-result');

if (jsTestBtn && jsTestResult) {
    jsTestBtn.addEventListener('click', () => {
        jsTestResult.textContent = "JS is working!";
    });
}

// D&D stat roller functionality
const rollBtn = document.getElementById('roll-stats-btn');
const statsResult = document.getElementById('stats-result');

function rollStat() {
    // Roll 4d6
    const rolls = [];
    for (let i = 0; i < 4; i++) {
        rolls.push(Math.floor(Math.random() * 6) + 1);
    }
    // Drop the lowest
    rolls.sort((a, b) => a - b);
    rolls.shift(); // Remove lowest
    // Sum the rest
    return rolls.reduce((a, b) => a + b, 0);
}

if (rollBtn && statsResult) {
    rollBtn.addEventListener('click', () => {
        const stats = [];
        for (let i = 0; i < 6; i++) {
            stats.push(rollStat());
        }
        statsResult.innerHTML = `<strong>Your stats:</strong> ${stats.join(', ')}`;
    });
}

// Random list item picker functionality
const randomizeBtn = document.getElementById('randomize-btn');
const randomList = document.getElementById('random-list');
const randomResult = document.getElementById('random-result');

if (randomizeBtn && randomList && randomResult) {
    randomizeBtn.addEventListener('click', () => {
        const items = Array.from(randomList.getElementsByTagName('li'));
        if (items.length === 0) {
            randomResult.textContent = "No items in the list!";
            return;
        }
        const randomItem = items[Math.floor(Math.random() * items.length)].textContent;
        randomResult.textContent = "Random pick: " + randomItem;
    });
}

   const audio = document.getElementById('audio');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const seekSlider = document.getElementById('seekSlider');
  const currentTimeEl = document.getElementById('currentTime');
  const durationEl = document.getElementById('duration');

  // Play/Pause Toggle
  playPauseBtn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play();
      playPauseBtn.textContent = '⏸️';
    } else {
      audio.pause();
      playPauseBtn.textContent = '▶️';
    }
  });

  // Update slider as audio plays
  audio.addEventListener('timeupdate', () => {
    seekSlider.value = Math.floor(audio.currentTime);
    currentTimeEl.textContent = formatTime(audio.currentTime);
  });

  // Update duration when metadata is loaded
  audio.addEventListener('loadedmetadata', () => {
    seekSlider.max = Math.floor(audio.duration);
    durationEl.textContent = formatTime(audio.duration);
  });

  // Seek when slider is changed
  seekSlider.addEventListener('input', () => {
    audio.currentTime = seekSlider.value;
  });

  // Format seconds as M:SS
  function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${min}:${sec}`;
  }