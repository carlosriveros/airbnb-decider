/**
 * Content Script for Airbnb Review Analyzer
 * Injects UI and handles user interactions on Airbnb listing pages
 */

console.log('[Airbnb Analyzer] Content script loaded');

// State
let isAnalyzing = false;
let currentOverlay = null;

/**
 * Initialize the extension on the page
 */
function init() {
  console.log('[Airbnb Analyzer] Initializing...');

  // Check if we're on a listing page
  if (!AirbnbParser.isListingPage()) {
    console.log('[Airbnb Analyzer] Not a listing page, skipping');
    return;
  }

  // Wait for page to fully load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      setTimeout(injectButton, 1000);
    });
  } else {
    setTimeout(injectButton, 1000);
  }
}

/**
 * Inject the "Analyze Reviews" button on the page
 */
function injectButton() {
  console.log('[Airbnb Analyzer] Attempting to inject button...');

  // Check if button already exists
  if (document.getElementById('airbnb-analyzer-button')) {
    console.log('[Airbnb Analyzer] Button already exists');
    return;
  }

  // Find the reviews section
  const reviewsSection = AirbnbParser.findReviewsSection();
  if (!reviewsSection) {
    console.warn('[Airbnb Analyzer] Reviews section not found, will retry...');
    // Retry after 2 seconds (page might still be loading)
    setTimeout(injectButton, 2000);
    return;
  }

  // Create button
  const button = document.createElement('button');
  button.id = 'airbnb-analyzer-button';
  button.className = 'airbnb-analyzer-btn';
  button.innerHTML = '🤖 Analyze Reviews with AI';

  // Add click handler
  button.addEventListener('click', handleAnalyzeClick);

  // Insert button before reviews
  reviewsSection.parentNode.insertBefore(button, reviewsSection);

  console.log('[Airbnb Analyzer] Button injected successfully');
}

/**
 * Handle click on Analyze button
 */
async function handleAnalyzeClick(event) {
  event.preventDefault();
  event.stopPropagation();

  if (isAnalyzing) {
    console.log('[Airbnb Analyzer] Already analyzing...');
    return;
  }

  console.log('[Airbnb Analyzer] Analyze button clicked');

  // Check if API key is set
  const hasApiKey = await checkApiKey();
  if (!hasApiKey) {
    showError(
      'No API Key Found',
      'Please add your Claude API key in the extension settings (click the extension icon).',
      'Open Settings'
    );
    return;
  }

  // Update button state
  const button = document.getElementById('airbnb-analyzer-button');
  const originalText = button.innerHTML;
  button.innerHTML = '⏳ Analyzing...';
  button.disabled = true;
  isAnalyzing = true;

  try {
    // Parse reviews from page
    const reviews = AirbnbParser.parseReviews();

    if (reviews.length === 0) {
      showError(
        'No Reviews Found',
        'Could not find reviews on this page. Make sure you\'re on an Airbnb listing page with reviews.',
        null
      );
      return;
    }

    console.log(`[Airbnb Analyzer] Found ${reviews.length} reviews, sending for analysis...`);

    // Send to background script for AI analysis
    const response = await chrome.runtime.sendMessage({
      action: 'analyzeReviews',
      reviews: reviews,
      criteria: ['cleanliness', 'location', 'noise', 'wifi', 'communication']
    });

    if (response.success) {
      console.log('[Airbnb Analyzer] Analysis successful');
      showResults(response.summary, reviews.length);
    } else {
      console.error('[Airbnb Analyzer] Analysis failed:', response.error);
      showError(
        'Analysis Failed',
        response.error || 'Something went wrong. Please try again.',
        'Retry'
      );
    }

  } catch (error) {
    console.error('[Airbnb Analyzer] Error during analysis:', error);
    showError(
      'Error',
      'An unexpected error occurred. Please try again.',
      'Retry'
    );
  } finally {
    // Reset button state
    button.innerHTML = originalText;
    button.disabled = false;
    isAnalyzing = false;
  }
}

/**
 * Check if API key is configured
 */
async function checkApiKey() {
  try {
    const result = await chrome.storage.sync.get(['claudeApiKey']);
    return !!result.claudeApiKey;
  } catch (error) {
    console.error('[Airbnb Analyzer] Error checking API key:', error);
    return false;
  }
}

/**
 * Show results overlay
 */
function showResults(summary, reviewCount) {
  // Remove existing overlay if any
  if (currentOverlay) {
    currentOverlay.remove();
  }

  // Create overlay
  const overlay = document.createElement('div');
  overlay.className = 'airbnb-analyzer-overlay';
  overlay.innerHTML = `
    <div class="airbnb-analyzer-content">
      <div class="airbnb-analyzer-header">
        <h3>🤖 Review Analysis (${reviewCount} reviews)</h3>
        <button class="airbnb-analyzer-close" id="close-overlay">×</button>
      </div>
      <div class="airbnb-analyzer-body">
        ${formatSummary(summary)}
      </div>
      <div class="airbnb-analyzer-footer">
        <button class="airbnb-analyzer-btn-secondary" id="close-overlay-btn">Close</button>
      </div>
    </div>
  `;

  // Add to page
  document.body.appendChild(overlay);
  currentOverlay = overlay;

  // Add close handlers
  document.getElementById('close-overlay').addEventListener('click', closeOverlay);
  document.getElementById('close-overlay-btn').addEventListener('click', closeOverlay);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeOverlay();
    }
  });

  console.log('[Airbnb Analyzer] Results displayed');
}

/**
 * Format AI summary for display
 */
function formatSummary(summary) {
  // If summary is already HTML, return it
  if (typeof summary === 'string' && summary.includes('<')) {
    return summary;
  }

  // Parse text summary and format it
  // This is a simple formatter - can be improved based on actual AI response format
  if (typeof summary === 'string') {
    return `<div class="summary-text">${summary.replace(/\n/g, '<br>')}</div>`;
  }

  // If it's an object with structured data
  if (typeof summary === 'object') {
    return `<pre>${JSON.stringify(summary, null, 2)}</pre>`;
  }

  return '<div class="summary-text">Analysis complete!</div>';
}

/**
 * Show error overlay
 */
function showError(title, message, actionText) {
  // Remove existing overlay if any
  if (currentOverlay) {
    currentOverlay.remove();
  }

  // Create overlay
  const overlay = document.createElement('div');
  overlay.className = 'airbnb-analyzer-overlay';
  overlay.innerHTML = `
    <div class="airbnb-analyzer-content">
      <div class="airbnb-analyzer-header">
        <h3>⚠️ ${title}</h3>
        <button class="airbnb-analyzer-close" id="close-overlay">×</button>
      </div>
      <div class="airbnb-analyzer-body">
        <p>${message}</p>
      </div>
      <div class="airbnb-analyzer-footer">
        ${actionText ? `<button class="airbnb-analyzer-btn-primary" id="error-action">${actionText}</button>` : ''}
        <button class="airbnb-analyzer-btn-secondary" id="close-overlay-btn">Close</button>
      </div>
    </div>
  `;

  // Add to page
  document.body.appendChild(overlay);
  currentOverlay = overlay;

  // Add close handlers
  document.getElementById('close-overlay').addEventListener('click', closeOverlay);
  document.getElementById('close-overlay-btn').addEventListener('click', closeOverlay);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeOverlay();
    }
  });

  // Add action handler
  if (actionText) {
    document.getElementById('error-action').addEventListener('click', () => {
      if (actionText === 'Open Settings') {
        chrome.runtime.sendMessage({ action: 'openSettings' });
      } else if (actionText === 'Retry') {
        closeOverlay();
        handleAnalyzeClick(new Event('click'));
      }
    });
  }
}

/**
 * Close overlay
 */
function closeOverlay() {
  if (currentOverlay) {
    currentOverlay.remove();
    currentOverlay = null;
  }
}

// Initialize when script loads
init();

// Handle dynamic navigation (Airbnb is a SPA)
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    console.log('[Airbnb Analyzer] URL changed, re-initializing...');
    init();
  }
}).observe(document, { subtree: true, childList: true });
