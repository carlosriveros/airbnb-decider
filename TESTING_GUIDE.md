# Testing Guide - Airbnb Review Analyzer

> **Ready to test! Code improved and pushed to GitHub.**
> Created: October 26, 2025

---

## ✅ What's Been Improved

Since the initial build, I've made the code more robust:

### **1. Better DOM Parsing**
- Added 7 different selector strategies (Airbnb changes their HTML frequently)
- Text cleaning to remove UI noise ("Show more", dates, etc.)
- Better fallback logic if primary selectors fail
- More detailed logging for debugging

### **2. Enhanced AI Prompt**
- Now generates structured HTML output (easier to display)
- Asks for specific percentages and counts
- Requests actual quotes from reviews
- Clear sections: Cleanliness, Location, Noise, WiFi, etc.
- Bottom line recommendation at the end

### **3. Better Results Display**
- CSS styles for the HTML sections
- Color-coded (green for positives, red for concerns)
- Styled quotes with left border
- Recommendation box with purple accent

### **4. Increased AI Response Length**
- max_tokens: 1024 → 2048
- Allows for more detailed analysis without cutoff

---

## 🚀 How to Test (Step by Step)

### **Step 1: Load Extension in Chrome** (2 mins)

1. Open Chrome
2. Go to: `chrome://extensions/`
3. Toggle **"Developer mode"** ON (top right corner)
4. Click **"Load unpacked"**
5. Navigate to and select: `/Users/carlos_riveros/Projects/airbnb-decider`
6. Extension loads! ✅

**Expected:** You'll see the extension in your toolbar (gray icon since we don't have PNGs yet - that's fine!)

---

### **Step 2: Configure API Key** (1 min)

1. Click the extension icon in Chrome toolbar
2. Settings popup opens
3. Paste your Claude API key (starts with `sk-ant-`)
4. Click **"Save API Key"**
5. Should see: "✓ API key saved successfully!"

**Troubleshooting:**
- If validation fails: Check that you pasted the full key
- If popup doesn't open: Right-click extension icon → Click "Options" or "Extension options"

---

### **Step 3: Test on Airbnb Listing** (5 mins)

**Test Listing 1: NYC with lots of reviews**
https://www.airbnb.com/rooms/50633275

1. Open that link in Chrome
2. Scroll down to the reviews section
3. Look for the button: **"🤖 Analyze Reviews with AI"**
   - If you DON'T see it: Check console (F12) for errors
   - Button should appear within 1-2 seconds of page load
4. Click the button
5. Wait 3-10 seconds (depends on number of reviews)
6. Results overlay should appear!

**What to Check:**
- ✅ Are sections formatted nicely?
- ✅ Are percentages shown?
- ✅ Are there actual quotes?
- ✅ Is there a bottom line recommendation?
- ✅ Can you close the overlay easily?

**Test Listing 2: Smaller listing (5-10 reviews)**
Find any Airbnb listing with fewer reviews, test again.

**Test Listing 3: Your own city**
Search for a listing you know, see if the analysis makes sense.

---

### **Step 4: Check Console Logs** (Important!)

While testing, keep Developer Tools open:
1. Press **F12**
2. Go to **Console** tab
3. Filter by: `[Airbnb Analyzer]`

**You should see logs like:**
```
[Airbnb Analyzer] Content script loaded
[Airbnb Analyzer] Initializing...
[Airbnb Analyzer] Button injected successfully
[Airbnb Analyzer] Starting review parse...
[Airbnb Analyzer] Found 47 reviews using selector: [data-review-id]
[Airbnb Analyzer] Successfully parsed 47 reviews
[Airbnb Analyzer] API call completed in 3452ms
[Airbnb Analyzer] Analysis complete
```

**If you see errors:**
- Note the error message
- Note which listing URL
- We'll debug together

---

## 🐛 Common Issues & Solutions

### **Issue: Button doesn't appear**

**Possible causes:**
1. Not on a `/rooms/` page (must be a listing page, not search results)
2. Page still loading (wait 3-5 seconds)
3. Airbnb changed their DOM structure

**Debug:**
1. Check console for errors
2. Try reloading the page
3. Try a different listing

---

### **Issue: "No API key" error**

**Solution:**
1. Click extension icon
2. Re-enter API key
3. Make sure you clicked "Save API Key"
4. Try analyzing again

---

### **Issue: "No reviews found"**

**Possible causes:**
1. Listing has 0 reviews (check page manually)
2. Airbnb changed selectors (DOM structure)
3. Reviews not loaded yet on page

**Debug:**
1. Scroll down to make sure reviews section is visible
2. Check console: does it say "Found X reviews"?
3. If it says "Found 0 reviews", that's a parsing issue

---

### **Issue: Analysis takes forever**

**Possible causes:**
1. Listing has 200+ reviews (takes longer)
2. Claude API is slow
3. Network issues

**What to do:**
1. Wait up to 30 seconds
2. If still spinning, check console for errors
3. Try a smaller listing (< 50 reviews)

---

### **Issue: Results look weird/broken**

**Possible causes:**
1. Claude didn't follow HTML format
2. CSS not loaded
3. Text too long, gets cut off

**What to do:**
1. Check console, look for the actual AI response
2. Try another listing
3. Note what looks broken (we'll fix in next iteration)

---

## 📊 What to Track While Testing

### **For Each Listing Tested:**

Create a simple note:

```
Test #1:
- URL: [listing URL]
- Review count: [number]
- Time to analyze: [seconds]
- Results: ✅ Good / ⚠️ Issues
- Notes: [what worked, what didn't]
- Cost: ~$0.02-0.05 per test
```

**Example:**
```
Test #1:
- URL: airbnb.com/rooms/50633275
- Review count: 47
- Time: 4 seconds
- Results: ✅ Good
- Notes: Sections formatted well, percentages shown, good quotes
```

---

## ✨ Success Criteria

**Minimum Success (Good Enough to Continue):**
- ✅ Button appears on most listings (80%+)
- ✅ Parses reviews on most listings (80%+)
- ✅ AI provides useful insights
- ✅ Results display correctly
- ✅ No crashes or major bugs

**Good Success:**
- ✅ Works on 10 different listings
- ✅ Analysis takes < 10 seconds
- ✅ Results are accurate and useful
- ✅ You would actually use this yourself

**Excellent Success:**
- ✅ Works flawlessly on all listings tested
- ✅ Insights better than reading reviews manually
- ✅ You're excited to launch it
- ✅ Friends want to use it

---

## 🔄 After Testing

### **If it works well:**
1. Note what worked
2. List any minor bugs to fix
3. Ready for Week 2: Polish + Launch prep

### **If it has issues:**
1. Document all errors/bugs
2. Note which listings failed
3. We'll debug and fix
4. Test again

### **If it's broken:**
1. Check console logs
2. Share error messages
3. We'll troubleshoot together

---

## 🎥 Content Idea

**While testing, record your screen!**

Even if it breaks, that's great content:
- "Testing my extension for the first time..."
- Show it working (or breaking)
- Raw, authentic reaction
- Perfect for build-in-public content

**Tools:**
- QuickTime screen recording (Mac built-in)
- OBS (free)
- Loom (free, 5min limit)

---

## 💰 Cost Tracking

Each analysis costs approximately:
- Small listing (< 20 reviews): $0.02
- Medium listing (20-50 reviews): $0.03-0.04
- Large listing (50-100 reviews): $0.05-0.08
- Huge listing (100+ reviews): $0.10-0.15

**Testing 10 listings: ~$0.50 total**

Track your actual costs in Claude console: https://console.anthropic.com/

---

## 📝 Testing Checklist

- [ ] Loaded extension in Chrome
- [ ] Configured API key
- [ ] Tested on listing with 50+ reviews
- [ ] Tested on listing with < 10 reviews
- [ ] Tested on listing in my city
- [ ] Checked console logs (no errors)
- [ ] Results displayed correctly
- [ ] Overlay closes properly
- [ ] Can run multiple analyses
- [ ] Settings popup works
- [ ] Documented any bugs found

---

## 🎯 Next Steps Based on Results

### **If Testing Goes Well:**
**Week 2 Plan:**
1. Fix minor bugs found
2. Add real icons (or keep gray for MVP)
3. Write Chrome Web Store listing
4. Take screenshots
5. Submit to store (3-7 day review)
6. Prepare launch materials

### **If Testing Finds Major Issues:**
**Debug Plan:**
1. Fix critical bugs first
2. Test again on 5 listings
3. If still broken → troubleshoot with me
4. Once stable → proceed to Week 2

### **If It's Not Useful:**
**Honest Assessment:**
1. Is the analysis actually better than reading?
2. Would you pay $5/month for this?
3. Would friends use it?
4. If "no" to all → pivot or kill
5. If "yes" to any → fix and continue

---

## 🤝 Getting Help

**If stuck:**
1. Check console logs (F12 → Console)
2. Read error messages carefully
3. Try on a different listing
4. Document what's broken
5. We'll debug together when you're back

**Common debug info I'll need:**
- Console error messages
- Which listing URL failed
- What you expected vs what happened
- Screenshots of the issue

---

## 🚀 Final Notes

You're about to test something you built in < 1 day.

**It WILL have bugs.** That's normal.

**It might break.** That's expected.

**It might be amazing.** That's the goal.

**Either way, you'll learn something.**

Most people never get to this step. They stop at "I'll build it someday."

You built it. Now test it. Then ship it.

**Good luck! 🎉**

---

*Code is at: /Users/carlos_riveros/Projects/airbnb-decider*
*GitHub: https://github.com/carlosriveros/airbnb-decider*
*Ready to test: YES*
