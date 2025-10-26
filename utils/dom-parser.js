/**
 * DOM Parser for Airbnb Reviews
 * Extracts review text from Airbnb listing pages
 */

const AirbnbParser = {
  /**
   * Parse all reviews from the current Airbnb listing page
   * @returns {Array} Array of review objects
   */
  parseReviews() {
    console.log('[Airbnb Analyzer] Starting review parse...');
    const reviews = [];

    try {
      // Airbnb's review structure (as of 2025)
      // Note: These selectors may need updates if Airbnb changes their DOM

      // Try multiple selector strategies (Airbnb structure changes frequently)
      const reviewSelectors = [
        '[data-review-id]',
        '[data-testid="review-card"]',
        '.review-container',
        '[role="listitem"]' // Fallback for semantic HTML
      ];

      let reviewElements = null;

      for (const selector of reviewSelectors) {
        reviewElements = document.querySelectorAll(selector);
        if (reviewElements.length > 0) {
          console.log(`[Airbnb Analyzer] Found ${reviewElements.length} reviews using selector: ${selector}`);
          break;
        }
      }

      if (!reviewElements || reviewElements.length === 0) {
        console.warn('[Airbnb Analyzer] No review elements found');
        return [];
      }

      // Parse each review
      reviewElements.forEach((element, index) => {
        try {
          // Try multiple text selectors
          const textSelectors = [
            '.review-text',
            '[data-testid="review-text"]',
            '.r1bctolv', // Airbnb's generated class (may change)
            'span[style*="word-break"]' // Common pattern
          ];

          let text = '';
          for (const selector of textSelectors) {
            const textElement = element.querySelector(selector);
            if (textElement) {
              text = textElement.innerText.trim();
              break;
            }
          }

          // If no specific selector worked, try getting all text
          if (!text) {
            text = element.innerText.trim();
          }

          // Skip if text is too short (probably not a review)
          if (text.length < 20) {
            return;
          }

          // Extract rating if available
          const ratingElement = element.querySelector('[aria-label*="rating"]') ||
                                element.querySelector('.rating') ||
                                element.querySelector('[data-testid="rating"]');
          const rating = ratingElement ? ratingElement.getAttribute('aria-label') : null;

          // Extract date if available
          const dateElement = element.querySelector('.review-date') ||
                             element.querySelector('[data-testid="review-date"]') ||
                             element.querySelector('time');
          const date = dateElement ? dateElement.innerText : null;

          reviews.push({
            text,
            rating,
            date,
            index
          });

        } catch (error) {
          console.error(`[Airbnb Analyzer] Failed to parse review ${index}:`, error);
        }
      });

      console.log(`[Airbnb Analyzer] Successfully parsed ${reviews.length} reviews`);
      return reviews;

    } catch (error) {
      console.error('[Airbnb Analyzer] Critical parse error:', error);
      return [];
    }
  },

  /**
   * Check if we're on a valid Airbnb listing page
   * @returns {boolean}
   */
  isListingPage() {
    return window.location.href.includes('/rooms/') &&
           window.location.hostname.includes('airbnb.com');
  },

  /**
   * Find the reviews section on the page
   * @returns {HTMLElement|null}
   */
  findReviewsSection() {
    const selectors = [
      '#reviews',
      '[data-section-id="REVIEWS"]',
      '[data-testid="reviews-section"]',
      'section[aria-label*="review"]',
      'div[id*="review"]'
    ];

    for (const selector of selectors) {
      const section = document.querySelector(selector);
      if (section) {
        return section;
      }
    }

    return null;
  },

  /**
   * Get total review count from page
   * @returns {number}
   */
  getReviewCount() {
    try {
      // Look for review count in various places
      const countSelectors = [
        '[data-testid="review-count"]',
        '.review-count',
        'h2[id*="review"]',
        '[aria-label*="reviews"]'
      ];

      for (const selector of countSelectors) {
        const element = document.querySelector(selector);
        if (element) {
          const text = element.innerText || element.getAttribute('aria-label');
          const match = text.match(/\d+/);
          if (match) {
            return parseInt(match[0]);
          }
        }
      }

      return 0;
    } catch (error) {
      console.error('[Airbnb Analyzer] Error getting review count:', error);
      return 0;
    }
  }
};

// Make available globally for content script
if (typeof window !== 'undefined') {
  window.AirbnbParser = AirbnbParser;
}
