// YouTube Sign Language Translator - Content Script v2.0
// FIXED: Queues ALL words and auto-adjusts speed so no words are skipped
(function() {
  'use strict';

  let settings = { 
    enabled: false, 
    selectedLanguage: null, 
    panelPosition: 'right', 
    signSpeed: 1000,
    panelSize: 'medium', 
    showLabels: true 
  };
  
  let panel = null;
  let masterWordQueue = [];
  let currentWordIndex = 0;
  let isPlaying = false;
  let signTimeout = null;
  let lastCaption = '';
  let processedCaptions = new Set();
  let isPaused = false;
  let autoSpeedMode = true;

  function init() {
    loadSettings();
    chrome.runtime.onMessage.addListener((msg) => {
      if (msg.action === 'updateSettings') {
        settings = { ...settings, ...msg.settings };
        saveSettings();
        if (settings.enabled && settings.selectedLanguage) {
          if (!panel) createPanel();
          updatePanel();
          startObserver();
        } else {
          stopAll();
        }
      }
    });
  }

  async function loadSettings() {
    try {
      const result = await chrome.storage.local.get(['signTranslatorSettings']);
      if (result.signTranslatorSettings) {
        settings = { ...settings, ...result.signTranslatorSettings };
      }
      if (settings.enabled && settings.selectedLanguage && isVideoPage()) {
        setTimeout(() => { createPanel(); startObserver(); }, 2000);
      }
    } catch (e) { console.log('Load error'); }
  }

  async function saveSettings() {
    try { await chrome.storage.local.set({ signTranslatorSettings: settings }); } catch (e) {}
  }

  function isVideoPage() { return location.href.includes('youtube.com/watch'); }

  function createPanel() {
    if (panel) panel.remove();
    
    const langInfo = {
      ASL: '🇺🇸 ASL', BSL: '🇬🇧 BSL', ISL: '🇮🇳 ISL', Auslan: '🇦🇺 Auslan',
      NZSL: '🇳🇿 NZSL', LSF: '🇫🇷 LSF', DGS: '🇩🇪 DGS', JSL: '🇯🇵 JSL',
      CSL: '🇨🇳 CSL', LSE: '🇪🇸 LSE', Libras: '🇧🇷 Libras', RSL: '🇷🇺 RSL',
      KSL: '🇰🇷 KSL', IPSL: '🇵🇰 IPSL', ArSL: '🇸🇦 ArSL'
    };
    
    panel = document.createElement('div');
    panel.className = `sign-panel position-${settings.panelPosition} size-${settings.panelSize}`;
    panel.innerHTML = `
      <div class="sign-panel-header">
        <div class="sign-panel-title">
          <span class="sign-panel-title-icon">🤟</span>
          <span>${langInfo[settings.selectedLanguage] || 'Sign'}</span>
        </div>
        <div class="sign-panel-controls">
          <button class="sign-panel-btn" id="sign-pause" title="Pause/Resume">⏸️</button>
          <button class="sign-panel-btn" id="sign-speed" title="Speed Mode">⚡</button>
          <button class="sign-panel-btn" id="sign-min" title="Minimize">−</button>
          <button class="sign-panel-btn" id="sign-close" title="Close">×</button>
        </div>
      </div>
      <div class="queue-status">
        <div class="queue-info">
          <span class="queue-label">Queue:</span>
          <span class="queue-count" id="queue-count">0</span>
          <span class="queue-mode" id="queue-mode">⚡AUTO</span>
        </div>
        <div class="queue-bar"><div class="queue-fill" id="queue-fill"></div></div>
      </div>
      <div class="sign-display" id="sign-display">
        <div class="sign-status">
          <div class="sign-status-icon">🎬</div>
          <div class="sign-status-text">Waiting for captions...</div>
        </div>
      </div>
      <div class="caption-display">
        <div class="caption-header">
          <span class="caption-label">CURRENT SENTENCE</span>
          <span class="caption-progress" id="caption-progress">0/0</span>
        </div>
        <div class="caption-text" id="caption-text">Enable captions (CC) on video</div>
      </div>
      <div class="upcoming-section">
        <span class="upcoming-label">Next:</span>
        <span class="upcoming-list" id="upcoming-list">-</span>
      </div>
    `;
    document.body.appendChild(panel);

    document.getElementById('sign-min').addEventListener('click', () => panel.classList.toggle('minimized'));
    document.getElementById('sign-close').addEventListener('click', () => { settings.enabled = false; saveSettings(); stopAll(); });
    document.getElementById('sign-pause').addEventListener('click', togglePause);
    document.getElementById('sign-speed').addEventListener('click', toggleSpeedMode);
    
    makeDraggable(panel);
    showToast(`🤟 ${langInfo[settings.selectedLanguage]} - Auto-speed enabled!`);
  }

  function togglePause() {
    isPaused = !isPaused;
    document.getElementById('sign-pause').textContent = isPaused ? '▶️' : '⏸️';
    if (!isPaused && masterWordQueue.length > currentWordIndex) startSigning();
  }

  function toggleSpeedMode() {
    autoSpeedMode = !autoSpeedMode;
    const el = document.getElementById('queue-mode');
    el.textContent = autoSpeedMode ? '⚡AUTO' : '🔧MANUAL';
    el.style.background = autoSpeedMode ? '#2ECC71' : '#F39C12';
    showToast(autoSpeedMode ? '⚡ Auto-speed ON - adjusts to keep up!' : '🔧 Manual speed - using your setting');
  }

  function updatePanel() {
    if (!panel) return;
    panel.className = `sign-panel position-${settings.panelPosition} size-${settings.panelSize}`;
  }

  function makeDraggable(el) {
    const header = el.querySelector('.sign-panel-header');
    let dragging = false, startX, startY, startL, startT;
    
    header.addEventListener('mousedown', (e) => {
      if (e.target.classList.contains('sign-panel-btn')) return;
      dragging = true;
      startX = e.clientX; startY = e.clientY;
      const rect = el.getBoundingClientRect();
      startL = rect.left; startT = rect.top;
      el.style.position = 'fixed';
      el.style.left = startL + 'px';
      el.style.top = startT + 'px';
      el.style.right = 'auto';
      el.style.transform = 'none';
    });
    document.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      el.style.left = (startL + e.clientX - startX) + 'px';
      el.style.top = (startT + e.clientY - startY) + 'px';
    });
    document.addEventListener('mouseup', () => { dragging = false; });
  }

  function startObserver() {
    setInterval(checkCaptions, 150);  // Check frequently
  }

  function checkCaptions() {
    if (!settings.enabled || !panel || isPaused) return;
    
    const captionEl = document.querySelector('.ytp-caption-window-container');
    if (captionEl) {
      const segments = captionEl.querySelectorAll('.ytp-caption-segment');
      let text = '';
      segments.forEach(s => text += s.textContent + ' ');
      text = text.trim();
      
      if (text && text !== lastCaption && !processedCaptions.has(text)) {
        processedCaptions.add(text);
        lastCaption = text;
        addWordsToQueue(text);
      }
    }
  }

  function addWordsToQueue(text) {
    if (!panel) return;
    
    const words = text.replace(/[^\w\s'-]/g, '').trim().split(/\s+/).filter(w => w && w.length > 0);
    if (!words.length) return;

    const sentenceStartIdx = masterWordQueue.length;
    
    words.forEach((word, i) => {
      masterWordQueue.push({
        word: word,
        sentence: text,
        sentenceIdx: i,
        sentenceLen: words.length,
        sentenceStart: sentenceStartIdx
      });
    });

    updateCaptionDisplay();
    updateQueueStatus();
    
    if (!isPlaying) startSigning();
  }

  function updateCaptionDisplay() {
    const captionEl = document.getElementById('caption-text');
    if (!captionEl || currentWordIndex >= masterWordQueue.length) return;
    
    const currentItem = masterWordQueue[currentWordIndex];
    if (!currentItem) return;
    
    // Get all words from current sentence
    const sentenceWords = [];
    for (let i = currentItem.sentenceStart; i < currentItem.sentenceStart + currentItem.sentenceLen && i < masterWordQueue.length; i++) {
      sentenceWords.push({
        word: masterWordQueue[i].word,
        idx: i
      });
    }
    
    captionEl.innerHTML = sentenceWords.map(item => {
      let cls = 'caption-word';
      if (item.idx < currentWordIndex) cls += ' done';
      else if (item.idx === currentWordIndex) cls += ' active';
      return `<span class="${cls}">${item.word}</span>`;
    }).join(' ');
  }

  function updateQueueStatus() {
    const remaining = masterWordQueue.length - currentWordIndex;
    const countEl = document.getElementById('queue-count');
    const fillEl = document.getElementById('queue-fill');
    const progressEl = document.getElementById('caption-progress');
    const upcomingEl = document.getElementById('upcoming-list');
    
    if (countEl) {
      countEl.textContent = remaining;
      countEl.style.color = remaining > 10 ? '#FF6B6B' : remaining > 5 ? '#F39C12' : '#2ECC71';
    }
    
    if (fillEl) {
      const pct = Math.min(100, (remaining / 20) * 100);
      fillEl.style.width = pct + '%';
      fillEl.style.background = remaining > 10 ? '#FF6B6B' : remaining > 5 ? '#F39C12' : '#2ECC71';
    }
    
    if (progressEl) {
      progressEl.textContent = `${currentWordIndex}/${masterWordQueue.length}`;
    }
    
    if (upcomingEl) {
      const next = masterWordQueue.slice(currentWordIndex + 1, currentWordIndex + 5).map(w => w.word);
      upcomingEl.textContent = next.length ? next.join(' → ') : '-';
    }
  }

  function getDynamicSpeed() {
    if (!autoSpeedMode) return settings.signSpeed;
    
    const remaining = masterWordQueue.length - currentWordIndex;
    
    if (remaining > 20) return 250;   // Very fast - catching up
    if (remaining > 15) return 350;   // Fast
    if (remaining > 10) return 500;   // Medium-fast  
    if (remaining > 5) return 700;    // Normal
    if (remaining > 2) return 900;    // Comfortable
    return 1100;                       // Relaxed
  }

  function startSigning() {
    if (signTimeout) clearTimeout(signTimeout);
    if (isPaused) return;
    isPlaying = true;
    signNext();
  }

  function signNext() {
    if (isPaused || currentWordIndex >= masterWordQueue.length) {
      isPlaying = false;
      return;
    }

    const item = masterWordQueue[currentWordIndex];
    displaySign(item.word);
    updateCaptionDisplay();
    updateQueueStatus();
    currentWordIndex++;

    const speed = getDynamicSpeed();
    signTimeout = setTimeout(signNext, speed);
  }

  function displaySign(word) {
    const display = document.getElementById('sign-display');
    if (!display || !window.SignLanguage) return;

    const sign = window.SignLanguage.getSign(word, settings.selectedLanguage);
    const speed = getDynamicSpeed();
    const remaining = masterWordQueue.length - currentWordIndex;
    
    // Speed indicator
    let speedIcon = '🐢';
    if (speed < 400) speedIcon = '🚀';
    else if (speed < 600) speedIcon = '🏃';
    else if (speed < 900) speedIcon = '🚶';
    
    if (sign) {
      display.innerHTML = `
        <div class="sign-main">
          <div class="current-sign">${sign.sign}</div>
          <div class="current-word">${word}</div>
          <div class="sign-info">
            <span class="cat-badge">${sign.category}</span>
            <span class="speed-badge">${speedIcon} ${speed}ms</span>
          </div>
        </div>
      `;
    } else {
      const fs = window.SignLanguage.fingerspell(word, settings.selectedLanguage);
      if (fs && fs.letters && fs.letters.length) {
        display.innerHTML = `
          <div class="sign-main">
            <div class="fingerspell-row">
              ${fs.letters.slice(0, 8).map(l => `<div class="fs-letter"><span class="fs-sign">${l.sign}</span><span class="fs-char">${l.letter}</span></div>`).join('')}
            </div>
            <div class="current-word">${word}</div>
            <div class="sign-info">
              <span class="cat-badge">spell</span>
              <span class="speed-badge">${speedIcon} ${speed}ms</span>
            </div>
          </div>
        `;
      } else {
        display.innerHTML = `
          <div class="sign-main">
            <div class="current-sign">📝</div>
            <div class="current-word">${word}</div>
          </div>
        `;
      }
    }
  }

  function stopAll() {
    if (signTimeout) { clearTimeout(signTimeout); signTimeout = null; }
    isPlaying = false;
    masterWordQueue = [];
    currentWordIndex = 0;
    lastCaption = '';
    processedCaptions.clear();
    if (panel) { panel.remove(); panel = null; }
  }

  function showToast(msg) {
    const existing = document.querySelector('.sign-toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'sign-toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
  }

  let lastUrl = location.href;
  new MutationObserver(() => {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      stopAll();
      processedCaptions.clear();
      if (isVideoPage() && settings.enabled && settings.selectedLanguage) {
        setTimeout(() => { createPanel(); startObserver(); }, 2000);
      }
    }
  }).observe(document.body, { subtree: true, childList: true });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
