/**
 * Popup Script for Airbnb Review Analyzer
 * Handles settings and preferences
 */

console.log('[Airbnb Analyzer] Popup loaded');

// Load saved settings on popup open
document.addEventListener('DOMContentLoaded', async () => {
  await loadSettings();
  await loadStats();
  attachEventListeners();
});

/**
 * Load saved settings from storage
 */
async function loadSettings() {
  try {
    // Load API key
    const { claudeApiKey } = await chrome.storage.sync.get(['claudeApiKey']);
    if (claudeApiKey) {
      document.getElementById('apiKey').value = claudeApiKey;
    }

    // Load criteria preferences
    const { analysisCriteria } = await chrome.storage.sync.get(['analysisCriteria']);
    if (analysisCriteria && Array.isArray(analysisCriteria)) {
      // Uncheck all first
      document.querySelectorAll('.checkbox-group input[type="checkbox"]').forEach(cb => {
        cb.checked = false;
      });
      // Check saved criteria
      analysisCriteria.forEach(criterion => {
        const checkbox = document.querySelector(`input[value="${criterion}"]`);
        if (checkbox) {
          checkbox.checked = true;
        }
      });
    }

    console.log('[Airbnb Analyzer] Settings loaded');
  } catch (error) {
    console.error('[Airbnb Analyzer] Error loading settings:', error);
  }
}

/**
 * Load usage statistics
 */
async function loadStats() {
  try {
    const { usageStats } = await chrome.storage.local.get(['usageStats']);

    if (usageStats) {
      // Total analyses
      document.getElementById('totalAnalyses').textContent = usageStats.totalAnalyses || 0;

      // Average duration
      const avgDuration = usageStats.totalDuration && usageStats.successCount
        ? Math.round(usageStats.totalDuration / usageStats.successCount / 1000)
        : 0;
      document.getElementById('avgDuration').textContent = `${avgDuration}s`;

      // Total reviews
      document.getElementById('totalReviews').textContent = usageStats.totalReviews || 0;

      // Cost estimate (rough calculation)
      const costEstimate = usageStats.totalTokens
        ? ((usageStats.totalTokens * 0.000003) + (usageStats.totalTokens * 0.000015) / 5).toFixed(2)
        : '0.00';
      document.getElementById('costEstimate').textContent = `$${costEstimate}`;
    }

    console.log('[Airbnb Analyzer] Stats loaded');
  } catch (error) {
    console.error('[Airbnb Analyzer] Error loading stats:', error);
  }
}

/**
 * Attach event listeners
 */
function attachEventListeners() {
  // Save API key
  document.getElementById('saveApiKey').addEventListener('click', saveApiKey);

  // Save criteria
  document.getElementById('saveCriteria').addEventListener('click', saveCriteria);

  // Report issue
  document.getElementById('reportIssue').addEventListener('click', (e) => {
    e.preventDefault();
    chrome.tabs.create({ url: 'https://github.com/yourusername/airbnb-analyzer/issues' });
  });

  // Allow Enter key to save API key
  document.getElementById('apiKey').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      saveApiKey();
    }
  });
}

/**
 * Save API key
 */
async function saveApiKey() {
  const apiKey = document.getElementById('apiKey').value.trim();
  const statusEl = document.getElementById('apiKeyStatus');
  const button = document.getElementById('saveApiKey');

  if (!apiKey) {
    showStatus(statusEl, 'Please enter an API key', 'error');
    return;
  }

  if (!apiKey.startsWith('sk-ant-')) {
    showStatus(statusEl, 'Invalid API key format. Should start with sk-ant-', 'error');
    return;
  }

  // Disable button while saving
  button.disabled = true;
  button.textContent = 'Validating...';

  try {
    // Validate API key by making a test call
    const isValid = await validateApiKey(apiKey);

    if (isValid) {
      // Save to storage
      await chrome.storage.sync.set({ claudeApiKey: apiKey });
      showStatus(statusEl, '✓ API key saved successfully!', 'success');
      console.log('[Airbnb Analyzer] API key saved');
    } else {
      showStatus(statusEl, 'Invalid API key. Please check and try again.', 'error');
    }
  } catch (error) {
    console.error('[Airbnb Analyzer] Error saving API key:', error);
    showStatus(statusEl, `Error: ${error.message}`, 'error');
  } finally {
    button.disabled = false;
    button.textContent = 'Save API Key';
  }
}

/**
 * Validate API key by making a test call to Claude
 */
async function validateApiKey(apiKey) {
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 10,
        messages: [{
          role: 'user',
          content: 'test'
        }]
      })
    });

    return response.ok;
  } catch (error) {
    console.error('[Airbnb Analyzer] API key validation error:', error);
    return false;
  }
}

/**
 * Save criteria preferences
 */
async function saveCriteria() {
  const statusEl = document.getElementById('criteriaStatus');
  const button = document.getElementById('saveCriteria');

  try {
    // Get checked criteria
    const criteria = Array.from(
      document.querySelectorAll('.checkbox-group input[type="checkbox"]:checked')
    ).map(cb => cb.value);

    if (criteria.length === 0) {
      showStatus(statusEl, 'Please select at least one criterion', 'error');
      return;
    }

    // Save to storage
    await chrome.storage.sync.set({ analysisCriteria: criteria });
    showStatus(statusEl, '✓ Preferences saved!', 'success');
    console.log('[Airbnb Analyzer] Criteria saved:', criteria);

  } catch (error) {
    console.error('[Airbnb Analyzer] Error saving criteria:', error);
    showStatus(statusEl, `Error: ${error.message}`, 'error');
  }
}

/**
 * Show status message
 */
function showStatus(element, message, type) {
  element.textContent = message;
  element.className = `status ${type}`;
  element.classList.remove('hidden');

  // Hide after 3 seconds for success messages
  if (type === 'success') {
    setTimeout(() => {
      element.classList.add('hidden');
    }, 3000);
  }
}
