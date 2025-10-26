/**
 * Service Worker for Airbnb Review Analyzer
 * Handles Claude API calls and background processing
 */

console.log('[Airbnb Analyzer] Service worker loaded');

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('[Airbnb Analyzer] Received message:', request.action);

  if (request.action === 'analyzeReviews') {
    // Handle async with proper response
    analyzeReviews(request.reviews, request.criteria)
      .then(summary => {
        sendResponse({ success: true, summary });
      })
      .catch(error => {
        console.error('[Airbnb Analyzer] Analysis error:', error);
        sendResponse({ success: false, error: error.message });
      });

    // Return true to indicate async response
    return true;
  }

  if (request.action === 'openSettings') {
    chrome.runtime.openOptionsPage();
    sendResponse({ success: true });
  }
});

/**
 * Analyze reviews using Claude API
 */
async function analyzeReviews(reviews, criteria) {
  console.log(`[Airbnb Analyzer] Analyzing ${reviews.length} reviews...`);

  // Get API key from storage
  const apiKey = await getApiKey();
  if (!apiKey) {
    throw new Error('No API key configured. Please add your Claude API key in settings.');
  }

  // Build prompt
  const prompt = buildPrompt(reviews, criteria);

  // Call Claude API
  try {
    const startTime = Date.now();

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 2048, // Increased for more detailed HTML output
        messages: [{
          role: 'user',
          content: prompt
        }]
      })
    });

    const duration = Date.now() - startTime;
    console.log(`[Airbnb Analyzer] API call completed in ${duration}ms`);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('[Airbnb Analyzer] API error:', errorData);

      if (response.status === 401) {
        throw new Error('Invalid API key. Please check your Claude API key in settings.');
      } else if (response.status === 429) {
        throw new Error('Rate limit exceeded. Please try again in a few moments.');
      } else {
        throw new Error(`API error: ${errorData.error?.message || response.statusText}`);
      }
    }

    const data = await response.json();

    // Extract text from Claude's response
    const summary = data.content[0].text;

    // Track usage (for analytics)
    await trackUsage({
      reviewCount: reviews.length,
      duration,
      tokensUsed: data.usage.input_tokens + data.usage.output_tokens,
      success: true
    });

    console.log('[Airbnb Analyzer] Analysis complete');
    return summary;

  } catch (error) {
    console.error('[Airbnb Analyzer] API call failed:', error);

    // Track failure
    await trackUsage({
      reviewCount: reviews.length,
      success: false,
      error: error.message
    });

    throw error;
  }
}

/**
 * Build prompt for Claude API
 */
function buildPrompt(reviews, criteria) {
  const reviewTexts = reviews.map(r => r.text).join('\n\n---\n\n');
  const criteriaList = criteria.join(', ');

  return `You are an expert at analyzing Airbnb reviews and extracting actionable insights for travelers.

Analyze these ${reviews.length} reviews from an Airbnb listing. Focus on: ${criteriaList}

REVIEWS:
${reviewTexts}

INSTRUCTIONS:
1. Analyze patterns across ALL reviews
2. Count mentions and calculate percentages
3. Extract specific quotes to support claims
4. Identify both positives AND concerns for each aspect
5. Be concise but specific

OUTPUT FORMAT (use exactly this HTML structure):

<div class="analysis-section">
  <h3>🏠 CLEANLINESS</h3>
  <p class="positive">✅ <strong>Excellent</strong> - Praised by X out of ${reviews.length} guests (Y%)</p>
  <p class="quote">"[Most relevant quote]"</p>
  <p class="concern">⚠️ [Any concerns, or "No concerns mentioned"]</p>
</div>

<div class="analysis-section">
  <h3>📍 LOCATION</h3>
  <p class="positive">✅ <strong>[Rating]</strong> - [Specific details with counts]</p>
  <p class="quote">"[Quote]"</p>
  <p class="concern">⚠️ [Concerns or "No concerns"]</p>
</div>

[Continue for: noise, wifi, communication, and any other mentioned aspects]

<div class="analysis-section">
  <h3>💡 BOTTOM LINE</h3>
  <p class="recommendation"><strong>[One sentence: Who should stay here and who shouldn't]</strong></p>
</div>

IMPORTANT:
- Use actual HTML tags (h3, p, strong)
- Include real percentages and counts
- Use short, impactful quotes
- If < 3 guests mention something, say "Rarely mentioned"
- If not mentioned at all, skip that section
- Keep each section under 100 words
- Be honest about concerns - travelers need to know`;
}

/**
 * Get API key from storage
 */
async function getApiKey() {
  try {
    const result = await chrome.storage.sync.get(['claudeApiKey']);
    return result.claudeApiKey || null;
  } catch (error) {
    console.error('[Airbnb Analyzer] Error getting API key:', error);
    return null;
  }
}

/**
 * Track usage statistics
 */
async function trackUsage(data) {
  try {
    const stats = await chrome.storage.local.get(['usageStats']) || { usageStats: {} };
    const usage = stats.usageStats || {
      totalAnalyses: 0,
      successCount: 0,
      totalDuration: 0,
      totalTokens: 0,
      totalReviews: 0,
      errors: []
    };

    // Update stats
    usage.totalAnalyses++;
    if (data.success) {
      usage.successCount++;
    }
    if (data.duration) {
      usage.totalDuration += data.duration;
    }
    if (data.tokensUsed) {
      usage.totalTokens += data.tokensUsed;
    }
    if (data.reviewCount) {
      usage.totalReviews += data.reviewCount;
    }
    if (data.error) {
      usage.errors.push({
        error: data.error,
        timestamp: Date.now()
      });
      // Keep only last 10 errors
      if (usage.errors.length > 10) {
        usage.errors = usage.errors.slice(-10);
      }
    }

    await chrome.storage.local.set({ usageStats: usage });
    console.log('[Airbnb Analyzer] Usage tracked:', usage);

  } catch (error) {
    console.error('[Airbnb Analyzer] Error tracking usage:', error);
  }
}
