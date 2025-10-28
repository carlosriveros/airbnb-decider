# 🤖 Airbnb Review Analyzer

AI-powered Chrome extension that instantly analyzes Airbnb reviews and provides key insights.

**Status:** ✅ Working Firefox extension (Chrome blocked by work IT)
**Last Updated:** October 28, 2025

---

## What It Does

Tired of reading 200+ Airbnb reviews? Let AI do it for you.

- ✅ Analyzes cleanliness, location, noise, WiFi, and more
- ⚡ Get insights in seconds, not hours
- 🎯 Focus on what matters to YOU
- 🔒 Privacy-first (no data stored)

---

## Quick Start

### 1. Installation

**For Development:**
```bash
# Clone the repo
git clone https://github.com/yourusername/airbnb-analyzer.git
cd airbnb-analyzer

# Load in Chrome
1. Open Chrome and go to chrome://extensions/
2. Enable "Developer mode" (top right)
3. Click "Load unpacked"
4. Select the airbnb-analyzer folder
```

**From Chrome Web Store:**
Coming soon! (after launch)

---

### 2. Get Claude API Key

1. Go to [console.anthropic.com](https://console.anthropic.com/)
2. Sign up or log in
3. Create a new API key
4. Copy the key (starts with `sk-ant-`)

**Cost:** ~$0.005 per analysis (half a cent - very affordable!)

---

### 3. Setup

1. Click the extension icon
2. Paste your Claude API key
3. Click "Save API Key"
4. Done! 🎉

**⚠️ Firefox Temporary Extension Note:**
- Storage doesn't persist across browser restarts in temporary extensions
- You'll need to re-enter your API key after each restart
- **Solution:** Install permanently via `.xpi` package (TODO) or keep your key handy

---

## How to Use

1. Go to any Airbnb listing page
2. Click the **"🤖 Analyze Reviews with AI"** button
3. Wait 3-5 seconds
4. Get instant insights!

**Example Output:**
```
✅ CLEANLINESS
Great! Mentioned by 82% of guests
→ "spotless", "very clean", "pristine"

⚠️ NOISE
Some concerns (mentioned by 15%)
→ Street noise, thin walls

✅ LOCATION
Excellent! Mentioned by 91% of guests
→ "perfect location", "central", "walkable"

💡 KEY INSIGHT
Perfect for light sleepers who value location.
Bring earplugs for street noise.
```

---

## Features

### Current (MVP)
- ✅ One-click analysis
- ✅ Customizable criteria
- ✅ Beautiful overlay UI
- ✅ Usage statistics
- ✅ Privacy-first (no tracking)

### Coming Soon
- [ ] Multi-listing comparison
- [ ] Export to PDF
- [ ] Custom criteria
- [ ] Analysis history
- [ ] Booking.com & VRBO support

---

## Architecture

```
User's Browser
    ↓
Airbnb Listing Page (reviews in DOM)
    ↓
Chrome Extension (reads reviews)
    ↓
Claude API (AI analysis)
    ↓
Results Overlay (insights displayed)
```

**Tech Stack:**
- Manifest V3 Chrome Extension
- Vanilla JavaScript (no frameworks)
- Claude 3.5 Sonnet API
- Pure CSS (no UI libraries)

**Why This Stack:**
- Fast to build
- No dependencies
- Easy to maintain
- Performant

---

## Cost Analysis

**Per Analysis:**
- Average reviews: 30-50
- Tokens used: ~5,000
- Cost: $0.02

**Monthly Estimates:**
- 10 analyses: $0.20
- 50 analyses: $1.00
- 100 analyses: $2.00

**Way cheaper than your time!** 😊

---

## Privacy

We take privacy seriously:

- ✅ **No data stored** - Reviews analyzed in real-time
- ✅ **API key local** - Stored securely in your browser
- ✅ **No tracking** - We don't collect personal data
- ✅ **Open source** - Audit the code yourself

---

## Development

### Project Structure
```
airbnb-analyzer/
├── manifest.json           # Extension config
├── icons/                  # Extension icons
├── content/
│   ├── content.js          # Inject button & UI
│   └── content.css         # Overlay styling
├── background/
│   └── service-worker.js   # API calls
├── popup/
│   ├── popup.html          # Settings UI
│   ├── popup.js            # Settings logic
│   └── popup.css           # Settings styling
├── utils/
│   └── dom-parser.js       # Parse Airbnb reviews
├── ARCHITECTURE.md         # Technical design doc
└── README.md               # This file
```

### Testing Locally

1. Load extension in Chrome (see Installation above)
2. Open any Airbnb listing: https://www.airbnb.com/rooms/12345
3. Look for the "Analyze Reviews" button
4. Click and test!

**Test Cases:**
- [ ] Listing with 5 reviews
- [ ] Listing with 50+ reviews
- [ ] Listing with 200+ reviews
- [ ] Listing with no reviews
- [ ] Different languages (mostly English for MVP)

### Debugging

**Check Logs:**
```
Right-click extension icon → Inspect popup → Console
OR
Open Airbnb page → F12 → Console → Filter "[Airbnb Analyzer]"
```

**Common Issues:**
- Button not appearing → Check if on /rooms/ page
- API error → Verify API key in settings
- No reviews found → Airbnb changed DOM structure

---

## Roadmap

### Week 1: Core Functionality ✅
- [x] Project setup
- [x] Manifest V3 config
- [x] Content script
- [x] DOM parser
- [x] Service worker
- [x] Claude API integration
- [x] Results overlay
- [x] Settings popup

### Week 2: Polish & Launch
- [ ] Error handling improvements
- [ ] Loading states
- [ ] Icons and branding
- [ ] Chrome Web Store assets
- [ ] Privacy policy
- [ ] Submit to store

### Week 3: Marketing
- [ ] Launch on Product Hunt
- [ ] Post to r/digitalnomad
- [ ] Post to r/airbnb
- [ ] YouTube demo video
- [ ] Twitter announcement

### Week 4: Monetization
- [ ] Usage tracking
- [ ] Stripe integration
- [ ] Freemium model
- [ ] First paying customer!

---

## Lessons Applied

This project applies lessons from our previous AI app builder:

✅ **DO:**
- Calculate costs upfront
- Ship ugly but working
- Set revenue deadline
- Use proven tech
- Add logging early

❌ **DON'T:**
- Build complex architecture
- Optimize prematurely
- Ignore unit economics
- Research forever

See [ARCHITECTURE.md](./ARCHITECTURE.md) for full details.

---

## Contributing

Not accepting contributions yet (MVP phase).

After launch, contributions welcome:
- Bug reports
- Feature requests
- Code improvements
- Documentation

---

## License

MIT License - see LICENSE file

---

## Contact

**Developer:** Carlos Riveros
- Email: carloseriveros@gmail.com
- Twitter: [@yourusername](https://twitter.com/yourusername)
- YouTube: [Your Channel](https://youtube.com/@yourchannel)

**Building in public!** Follow the journey:
- Weekly progress updates on Twitter
- YouTube videos documenting the process
- Honest revenue numbers shared

---

## Support

Having issues?

1. Check the [FAQ](#faq) below
2. Search [existing issues](https://github.com/yourusername/airbnb-analyzer/issues)
3. Create a [new issue](https://github.com/yourusername/airbnb-analyzer/issues/new)

---

## FAQ

**Q: How much does it cost?**
A: Free for 3 analyses/month. Pro: $4.99/month for unlimited.

**Q: Is my API key safe?**
A: Yes! Stored locally in Chrome's encrypted storage, never leaves your browser.

**Q: Does this work on mobile?**
A: Not yet. Chrome extensions are desktop-only. Mobile app coming later.

**Q: What about other sites (Booking.com, VRBO)?**
A: Planned for Phase 2 after Airbnb is validated.

**Q: Can I analyze reviews in other languages?**
A: Claude supports many languages, but quality best for English in MVP.

**Q: How accurate is the AI?**
A: Very! Claude 3.5 Sonnet is excellent at text analysis. But always read key reviews yourself for important decisions.

---

## Credits

Built with:
- [Claude AI](https://www.anthropic.com/) by Anthropic
- Inspired by the digital nomad community
- Designed for travelers, by a traveler

---

**Made by travelers, for travelers** 🌍

*Last Updated: October 26, 2025*
