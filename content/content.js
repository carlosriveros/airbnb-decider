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
    // First, try to open the reviews modal to get ALL reviews
    console.log('[Airbnb Analyzer] Looking for "Show all reviews" button...');
    const showAllButton = findShowAllReviewsButton();

    let reviews;
    if (showAllButton) {
      console.log('[Airbnb Analyzer] Found button, opening reviews modal...');
      reviews = await loadAllReviewsFromModal(showAllButton);
    } else {
      console.log('[Airbnb Analyzer] Modal button not found, parsing visible reviews...');
      reviews = AirbnbParser.parseReviews();
    }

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
      criteria: ['cleanliness', 'location', 'noise', 'wifi', 'communication', 'blackout curtains']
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
    const result = await chrome.storage.local.get(['claudeApiKey']);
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

/**
 * Find the "Show all reviews" button
 */
function findShowAllReviewsButton() {
  console.log('[Airbnb Analyzer] 🔍 Searching for "Show all reviews" button...');

  // Try multiple selectors to find the button
  const selectors = [
    'button[aria-label*="reviews"]',
    'a[href*="#reviews"]',
    'button:has-text("Show all")',
    '[data-testid="pdp-show-all-reviews-button"]'
  ];

  for (const selector of selectors) {
    const buttons = document.querySelectorAll(selector);
    console.log(`[Airbnb Analyzer] Trying selector "${selector}": found ${buttons.length} elements`);
    for (const button of buttons) {
      const text = button.innerText.toLowerCase();
      console.log(`[Airbnb Analyzer] Button text: "${text}"`);
      if (text.includes('show all') && text.includes('review')) {
        console.log('[Airbnb Analyzer] ✅ Found "Show all reviews" button!');
        return button;
      }
    }
  }

  // Fallback: find any button/link near reviews section with "show all" text
  console.log('[Airbnb Analyzer] Button not found with selectors, trying reviews section...');
  const reviewsSection = AirbnbParser.findReviewsSection();
  if (reviewsSection) {
    console.log('[Airbnb Analyzer] Found reviews section, searching for buttons...');
    const buttons = reviewsSection.querySelectorAll('button, a');
    console.log(`[Airbnb Analyzer] Found ${buttons.length} buttons in reviews section`);
    for (const button of buttons) {
      const text = button.innerText.toLowerCase();
      if (text.includes('show all') || (text.includes('review') && text.match(/\d+/))) {
        console.log(`[Airbnb Analyzer] ✅ Found button with text: "${text}"`);
        return button;
      }
    }
  }

  console.log('[Airbnb Analyzer] ❌ No "Show all reviews" button found anywhere');
  return null;
}

/**
 * Load all reviews from the modal
 */
async function loadAllReviewsFromModal(button) {
  return new Promise(async (resolve) => {
    console.log('[Airbnb Analyzer] 1. Clicking button to open modal...');

    // Click the button to open modal
    button.click();

    // Wait for modal to appear
    console.log('[Airbnb Analyzer] 2. Waiting for modal to appear...');
    await sleep(1500);

    // Find the modal
    console.log('[Airbnb Analyzer] 3. Looking for modal...');
    const modal = findReviewsModal();
    if (!modal) {
      console.warn('[Airbnb Analyzer] ❌ Modal not found, falling back to visible reviews');
      resolve(AirbnbParser.parseReviews());
      return;
    }

    console.log('[Airbnb Analyzer] 4. ✅ Modal found! Starting scroll to load all reviews...');
    const initialReviews = modal.querySelectorAll('[role="listitem"]').length;
    console.log(`[Airbnb Analyzer] Initial review count in modal: ${initialReviews}`);

    // Scroll the modal to load all reviews (Airbnb lazy-loads)
    await scrollModalToLoadAll(modal);

    console.log('[Airbnb Analyzer] 5. Scrolling complete, parsing reviews...');

    // Parse reviews from modal
    const reviews = parseReviewsFromModal(modal);

    console.log('[Airbnb Analyzer] 6. Closing modal...');

    // Close the modal
    closeReviewsModal(modal);

    resolve(reviews);
  });
}

/**
 * Find the reviews modal
 */
function findReviewsModal() {
  // Airbnb modals typically have these attributes
  const selectors = [
    '[role="dialog"]',
    '[aria-modal="true"]',
    '[data-testid="modal-container"]',
    '.modal'
  ];

  for (const selector of selectors) {
    const modals = document.querySelectorAll(selector);
    for (const modal of modals) {
      // Check if it contains reviews
      const hasReviews = modal.querySelector('[role="listitem"]') ||
                        modal.innerText.toLowerCase().includes('review');
      if (hasReviews && modal.offsetParent !== null) { // visible
        return modal;
      }
    }
  }

  return null;
}

/**
 * Scroll modal to load all lazy-loaded reviews
 */
async function scrollModalToLoadAll(modal) {
  console.log('[Airbnb Analyzer] 🔄 SCROLLING FUNCTION STARTED');

  // Find ALL potentially scrollable containers (prioritize Airbnb's specific scrollable panel)
  const scrollCandidates = [
    modal.querySelector('[data-testid="pdp-reviews-modal-scrollable-panel"]'), // Airbnb's specific scrollable container
    modal.querySelector('[role="dialog"] > div'),
    modal.querySelector('[role="dialog"] > div > div'),
    modal.querySelector('div[style*="overflow"]'),
    modal.querySelector('div[style*="max-height"]'),
    ...Array.from(modal.querySelectorAll('div')).filter(el => {
      const style = window.getComputedStyle(el);
      return style.overflowY === 'auto' || style.overflowY === 'scroll';
    }),
    modal
  ];

  // Find the actual scrollable one
  let scrollContainer = null;
  for (const candidate of scrollCandidates) {
    if (candidate && candidate.scrollHeight > candidate.clientHeight) {
      scrollContainer = candidate;
      console.log('[Airbnb Analyzer] Found scrollable container:', candidate.className || 'no class',
                  `scrollHeight: ${candidate.scrollHeight}, clientHeight: ${candidate.clientHeight}`);
      break;
    }
  }

  if (!scrollContainer) {
    console.warn('[Airbnb Analyzer] No scrollable container found, using modal');
    scrollContainer = modal;
  }

  let lastReviewCount = 0;
  let stableCount = 0;
  let attempts = 0;
  const maxAttempts = 100;
  const stableThreshold = 3;
  const maxReviews = 60;

  while (attempts < maxAttempts && stableCount < stableThreshold) {
    // Count reviews using data-review-id (more reliable than role="listitem")
    const currentReviews = modal.querySelectorAll('[data-review-id]').length;

    if (currentReviews >= maxReviews) {
      console.log(`[Airbnb Analyzer] ✅ Reached max review limit: ${currentReviews} reviews (limit: ${maxReviews})`);
      break;
    }

    if (attempts % 3 === 0) {
      console.log(`[Airbnb Analyzer] Scroll ${attempts}: ${currentReviews} reviews loaded`);
    }

    // SUPER AGGRESSIVE SCROLLING
    const scrollAmount = 500; // Scroll 500px at a time

    // Method 1: Multiple small scrolls (simulates user scrolling)
    for (let i = 0; i < 3; i++) {
      scrollContainer.scrollTop += scrollAmount;
      await sleep(50);
    }

    // Method 2: Scroll to absolute bottom
    scrollContainer.scrollTop = scrollContainer.scrollHeight;

    // Method 3: Scroll last review into view
    const allReviews = modal.querySelectorAll('[data-review-id]');
    if (allReviews.length > 0) {
      const lastReview = allReviews[allReviews.length - 1];
      lastReview.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }

    // Method 4: Fire multiple scroll events
    scrollContainer.dispatchEvent(new Event('scroll', { bubbles: true }));
    scrollContainer.dispatchEvent(new Event('scrollend', { bubbles: true }));

    // Method 5: Use wheel event to simulate mouse scrolling
    scrollContainer.dispatchEvent(new WheelEvent('wheel', { deltaY: 100, bubbles: true }));

    // Longer wait for lazy loading
    await sleep(1500);

    // Check if review count changed
    if (currentReviews === lastReviewCount) {
      stableCount++;
      if (stableCount === 1) {
        console.log(`[Airbnb Analyzer] Review count stable at ${currentReviews}, confirming...`);
      }
    } else {
      stableCount = 0;
      console.log(`[Airbnb Analyzer] ⬆️ Loaded more reviews: ${lastReviewCount} → ${currentReviews}`);
    }

    lastReviewCount = currentReviews;
    attempts++;
  }

  console.log(`[Airbnb Analyzer] ✅ Finished: ${lastReviewCount} reviews loaded in ${attempts} attempts`);

  // Scroll back to top
  scrollContainer.scrollTop = 0;
  await sleep(500);
}

/**
 * Parse reviews from the modal
 */
function parseReviewsFromModal(modal) {
  console.log('[Airbnb Analyzer] Parsing reviews from modal...');

  // Use the same parser but scope it to the modal
  const originalQuerySelector = document.querySelectorAll.bind(document);

  // Temporarily override to search within modal
  document.querySelectorAll = modal.querySelectorAll.bind(modal);
  const reviews = AirbnbParser.parseReviews();

  // Restore original
  document.querySelectorAll = originalQuerySelector;

  // Limit to first 60 reviews
  const limitedReviews = reviews.slice(0, 60);
  console.log(`[Airbnb Analyzer] Returning ${limitedReviews.length} reviews (max 60)`);

  return limitedReviews;
}

/**
 * Close the reviews modal
 */
function closeReviewsModal(modal) {
  // Look for close button
  const closeButton = modal.querySelector('button[aria-label*="Close"]') ||
                     modal.querySelector('button[aria-label*="close"]') ||
                     modal.querySelector('[data-testid="modal-close-button"]') ||
                     modal.querySelector('button[type="button"]:first-child');

  if (closeButton) {
    closeButton.click();
  } else {
    // Try pressing Escape key
    modal.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27 }));
  }
}

/**
 * Sleep helper
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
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
