// Sign Languages Configuration
const SIGN_LANGUAGES = [
  { code: 'ASL', name: 'American', flag: '🇺🇸', full: 'American Sign Language' },
  { code: 'BSL', name: 'British', flag: '🇬🇧', full: 'British Sign Language' },
  { code: 'ISL', name: 'Indian', flag: '🇮🇳', full: 'Indian Sign Language' },
  { code: 'Auslan', name: 'Australian', flag: '🇦🇺', full: 'Australian Sign Language' },
  { code: 'NZSL', name: 'NZ', flag: '🇳🇿', full: 'New Zealand Sign Language' },
  { code: 'LSF', name: 'French', flag: '🇫🇷', full: 'French Sign Language' },
  { code: 'DGS', name: 'German', flag: '🇩🇪', full: 'German Sign Language' },
  { code: 'JSL', name: 'Japanese', flag: '🇯🇵', full: 'Japanese Sign Language' },
  { code: 'CSL', name: 'Chinese', flag: '🇨🇳', full: 'Chinese Sign Language' },
  { code: 'LSE', name: 'Spanish', flag: '🇪🇸', full: 'Spanish Sign Language' },
  { code: 'Libras', name: 'Brazilian', flag: '🇧🇷', full: 'Brazilian Sign Language' },
  { code: 'RSL', name: 'Russian', flag: '🇷🇺', full: 'Russian Sign Language' },
  { code: 'KSL', name: 'Korean', flag: '🇰🇷', full: 'Korean Sign Language' },
  { code: 'IPSL', name: 'Indo-Pak', flag: '🇵🇰', full: 'Indo-Pakistani Sign Language' },
  { code: 'ArSL', name: 'Arabic', flag: '🇸🇦', full: 'Arabic Sign Language' }
];

const defaultSettings = {
  enabled: false,
  selectedLanguage: null,
  panelPosition: 'right',
  signSpeed: 1500,
  panelSize: 'medium',
  showLabels: true
};

let settings = { ...defaultSettings };

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initLanguageGrid();
  loadSettings();
  checkYouTubePage();
  setupEventListeners();
});

function initLanguageGrid() {
  const grid = document.getElementById('languageGrid');
  grid.innerHTML = SIGN_LANGUAGES.map(lang => `
    <button class="language-btn" data-code="${lang.code}" title="${lang.full}">
      <span class="lang-flag">${lang.flag}</span>
      <span class="lang-code">${lang.code}</span>
      <span class="lang-name">${lang.name}</span>
    </button>
  `).join('');
  
  grid.querySelectorAll('.language-btn').forEach(btn => {
    btn.addEventListener('click', () => selectLanguage(btn.dataset.code));
  });
}

function selectLanguage(code) {
  settings.selectedLanguage = code;
  document.querySelectorAll('.language-btn').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.code === code);
  });
  const lang = SIGN_LANGUAGES.find(l => l.code === code);
  document.getElementById('statusLanguage').textContent = lang ? `${lang.flag} ${lang.full}` : '';
  saveSettings();
}

async function loadSettings() {
  try {
    const result = await chrome.storage.local.get(['signTranslatorSettings']);
    if (result.signTranslatorSettings) {
      settings = { ...defaultSettings, ...result.signTranslatorSettings };
    }
    
    document.getElementById('mainToggle').checked = settings.enabled;
    document.getElementById('panelPosition').value = settings.panelPosition;
    document.getElementById('signSpeed').value = settings.signSpeed;
    document.getElementById('speedValue').textContent = (settings.signSpeed / 1000).toFixed(1) + 's';
    document.getElementById('panelSize').value = settings.panelSize;
    document.getElementById('showLabels').checked = settings.showLabels;
    
    if (settings.selectedLanguage) selectLanguage(settings.selectedLanguage);
    updateStatus();
  } catch (e) { console.log('Load error:', e); }
}

async function saveSettings() {
  try {
    await chrome.storage.local.set({ signTranslatorSettings: settings });
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab?.url?.includes('youtube.com')) {
      chrome.tabs.sendMessage(tab.id, { action: 'updateSettings', settings }).catch(() => {});
    }
  } catch (e) { console.log('Save error:', e); }
}

function updateStatus() {
  const active = settings.enabled && settings.selectedLanguage;
  const card = document.getElementById('statusCard');
  card.classList.toggle('active', active);
  document.getElementById('statusIcon').textContent = active ? '✅' : '⏸️';
  document.getElementById('statusValue').textContent = active ? 'Active' : (settings.selectedLanguage ? 'Inactive' : 'Select language');
}

function setupEventListeners() {
  document.getElementById('mainToggle').addEventListener('change', (e) => {
    if (!settings.selectedLanguage && e.target.checked) {
      e.target.checked = false;
      document.getElementById('statusValue').textContent = 'Select language first!';
      setTimeout(updateStatus, 2000);
      return;
    }
    settings.enabled = e.target.checked;
    updateStatus();
    saveSettings();
  });
  
  document.getElementById('panelPosition').addEventListener('change', (e) => {
    settings.panelPosition = e.target.value;
    saveSettings();
  });
  
  document.getElementById('signSpeed').addEventListener('input', (e) => {
    document.getElementById('speedValue').textContent = (e.target.value / 1000).toFixed(1) + 's';
  });
  
  document.getElementById('signSpeed').addEventListener('change', (e) => {
    settings.signSpeed = parseInt(e.target.value);
    saveSettings();
  });
  
  document.getElementById('panelSize').addEventListener('change', (e) => {
    settings.panelSize = e.target.value;
    saveSettings();
  });
  
  document.getElementById('showLabels').addEventListener('change', (e) => {
    settings.showLabels = e.target.checked;
    saveSettings();
  });
  
  document.getElementById('settingsToggle').addEventListener('click', () => {
    document.getElementById('settingsToggle').classList.toggle('active');
    document.getElementById('settingsContent').classList.toggle('show');
  });
}

async function checkYouTubePage() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.url?.includes('youtube.com')) {
      const notice = document.createElement('div');
      notice.className = 'notice';
      notice.textContent = '⚠️ Navigate to YouTube to use this extension';
      document.querySelector('.language-section').before(notice);
    }
  } catch (e) {}
}
