# AI-Powered Research System
## Extract Product Opportunities from Podcasts in 15 Minutes

> **Your Time**: 15-30 min/week (not 2-3 hours listening)
> **Tools**: Transcript tools + Claude/ChatGPT
> **Output**: 10-20 content ideas + 3-5 product opportunities per week

---

## The System (Sunday Morning 30 Minutes)

### Step 1: Get Transcripts (5 min)

**Option A: YouTube Auto-Captions** (Free, Easiest)
1. Go to Huberman Lab YouTube
2. Find latest episode
3. Click "Show Transcript" below video
4. Copy entire transcript
5. Paste into text file

**Option B: Transcript Tools** (Better Quality)
- **Snipd** (app) - Auto-transcribes podcasts
- **Airr** (app) - Podcast transcripts + highlights
- **Podcasts.ai** - AI-generated transcripts
- **AssemblyAI** - API for transcripts (if you want to automate)

**Best Episodes to Start**:
- Huberman Lab #104: Creatine
- Huberman Lab #93: Supplements for Sleep, Focus, Mood
- Peter Attia Drive: Any episode on supplements/longevity
- FoundMyFitness: Rhonda Patrick on specific supplements

---

### Step 2: AI Extraction Prompts (10 min)

**Prompt 1: Supplement Extraction**

```
I'm going to paste a transcript from a Huberman Lab podcast episode.

Extract ALL supplements mentioned in this episode. For each supplement, provide:

1. Supplement name
2. Primary benefits claimed (be specific)
3. Research studies cited (if mentioned)
4. Dosage recommendations (if mentioned)
5. Safety notes or warnings (if mentioned)
6. Huberman's personal use (if mentioned)
7. Target audience (who would benefit most)

Format as a table with columns: Supplement | Benefits | Research | Dosage | Safety | Personal Use | Target Audience

After the table, rank the supplements by:
- Strength of research backing (1-5 stars)
- Market opportunity (how popular/trending)
- Content potential (how interesting to explain)

[PASTE TRANSCRIPT HERE]
```

---

**Prompt 2: Content Ideas Generator**

```
Based on this transcript, generate 15 social media content ideas (30-60 second videos) for selling supplements in Colombia.

For each idea, provide:
- Hook (first 3 seconds to grab attention)
- Key points (3-4 bullets)
- Research citation (if applicable)
- Call to action
- Platform best suited (Instagram Reel, TikTok, YouTube Short)

Focus on content that:
- Leads with surprising/counterintuitive information
- Cites research studies
- Targets general audience (not just gym bros)
- Has clear benefit (better sleep, more energy, sharper mind)
- Ends with "link in bio to buy"

Format in Spanish with English translation.

[PASTE TRANSCRIPT HERE]
```

---

**Prompt 3: Product Opportunity Analysis**

```
Analyze this transcript for product opportunities for a supplement business in Colombia.

For each supplement mentioned, evaluate:

1. Research Quality (1-5 scale)
   - How strong is the scientific evidence?
   - Are there meta-analyses or just single studies?

2. US Market Trend (Growing/Steady/Declining)
   - Is this supplement becoming more or less popular?
   - Is it a fad or sustained trend?

3. Colombia Market Status (Unknown/Emerging/Saturated)
   - Is this supplement well-known in Colombia?
   - First-mover advantage?

4. Margin Potential (Low/Medium/High)
   - Cost to source vs potential retail price
   - Can we get 100%+ margin?

5. Content Angle Strength (Weak/Good/Excellent)
   - Is there an interesting story to tell?
   - Can we create 10+ content pieces?

6. Safety Profile (Concerns/Good/Excellent)
   - Any significant side effects?
   - Safe for general population?

Based on this analysis, recommend:
- TOP 3 products to add immediately
- WATCH LIST (add in 3-6 months)
- SKIP LIST (don't bother)

[PASTE TRANSCRIPT HERE]
```

---

**Prompt 4: Scientific Citations Extractor**

```
Extract all scientific studies, research papers, and specific citations mentioned in this transcript.

For each study, provide:
- Study title (if mentioned)
- Lead researcher or institution
- Year published (if mentioned)
- Main finding
- Link to study (if you can find it based on description)

Also note any specific numbers/statistics mentioned (e.g., "40% improvement", "increased by 250%", etc.)

This will help us cite research in our content.

[PASTE TRANSCRIPT HERE]
```

---

### Step 3: Process AI Output (10 min)

**What You Get Back**:
- Table of supplements with full details
- 15+ content ideas ready to use
- Product priority ranking
- Research citations to include

**What You Do**:
1. **Add to Research Pipeline** (Google Sheet/Notion)
   - Copy top 3-5 supplements from AI output
   - Add to your product tracking sheet

2. **Create Content Briefs** (pick top 5 ideas)
   - Send to uncle with AI-generated scripts
   - He films with local influencer

3. **Update Product Roadmap**
   - Any new products to add in Month 4-6?
   - Any current products to discontinue?

---

### Step 4: Weekly Batch Process (5 min)

**Every Sunday**:
- Process 1-2 new podcast transcripts
- Add to Research Pipeline
- Send 3-5 content briefs to uncle
- Update product decisions

**Time Investment**: 30 min total
**Output**: 20-30 content ideas/month, 5-10 product opportunities

---

## Advanced: Multi-Source Analysis

**Prompt: Cross-Reference Multiple Sources**

```
I'm going to paste excerpts from 3 different sources about [SUPPLEMENT NAME]:

SOURCE 1: Huberman Lab transcript excerpt
[PASTE]

SOURCE 2: Reddit r/Supplements discussion
[PASTE]

SOURCE 3: Examine.com summary
[PASTE]

Synthesize these sources and tell me:

1. Consensus view: What do all sources agree on?
2. Conflicting info: Where do sources disagree?
3. Research quality: Which source has strongest scientific backing?
4. User experience: What are real people reporting?
5. Hype vs reality: Is this overhyped or legitimately good?
6. Recommendation: Should we add this to our catalog? (Yes/No/Wait)
7. Content angle: What's the most compelling story to tell?

Give me a final verdict: ADD NOW / ADD LATER / SKIP
```

---

## Automation Ideas (Optional)

### Level 1: Manual (What You're Doing Now)
- Copy YouTube transcript manually
- Paste into Claude/ChatGPT
- Process results manually
- **Time**: 30 min/week

### Level 2: Semi-Automated
- Use Snipd app (auto-downloads transcripts)
- Save prompts as "Custom Instructions"
- Quick copy-paste workflow
- **Time**: 15 min/week

### Level 3: Fully Automated (Future)
- Build Python script to pull transcripts
- Auto-run through Claude API
- Auto-populate your Research Pipeline (Notion/Airtable)
- Email you weekly summary
- **Time**: 5 min/week (just review)

**For now, stick with Level 1. It works.**

---

## Example Workflow (Real Example)

### You Process Huberman Lab #104 on Creatine

**1. Get Transcript** (2 min)
- Go to YouTube
- Copy transcript (~50 pages)

**2. Run Through AI** (3 min)
```
[Paste transcript into Claude with Prompt 1]
```

**3. AI Returns** (instant):

| Supplement | Benefits | Research | Dosage | Safety | Content Angle |
|------------|----------|----------|--------|--------|---------------|
| Creatine Monohydrate | Cognitive enhancement, memory, depression reduction, muscle performance | Stanford 2023, Meta-analyses | 5g daily | Excellent | "Mental health angle - not just for gym" |
| ... | ... | ... | ... | ... | ... |

**4. Generate Content Ideas** (2 min)
```
[Same transcript with Prompt 2]
```

**5. AI Returns 15 Content Ideas**:

**Idea #1:**
- **Hook**: "Doctors are now prescribing creatine for depression"
- **Points**: Stanford study, 40% improvement in women, not just for muscle
- **Citation**: Stanford 2023 meta-analysis
- **CTA**: Link in bio for pharmaceutical-grade creatine
- **Spanish**: "Doctores ahora recetan creatina para depresión"

**[14 more ideas]**

**6. You Process** (5 min):
- Add creatine to "HIGH PRIORITY - Month 1" in your tracker
- Pick top 5 content ideas
- Send briefs to uncle via WhatsApp
- Done.

**Total Time**: 15 minutes for 1 episode
**Output**: 1 product validated, 15 content ideas, research citations

---

## Reddit Processing (Bonus)

**Since we can't fetch Reddit directly, use this method**:

### Manual Reddit Research (10 min/week)

**1. Visit Subreddits**:
- r/Supplements
- r/Nootropics
- r/Biohacking

**2. Copy Top Posts This Week**:
- Sort by "Top" → "This Week"
- Copy 3-5 top posts + top comments
- Paste into text file

**3. Run Through AI**:

```
I'm going to paste the top posts from r/Supplements this week.

Analyze these posts and tell me:
1. What supplements are most discussed?
2. What new research or studies are people sharing?
3. What problems are people trying to solve? (sleep, focus, energy, etc.)
4. What products are getting positive reviews?
5. What products are getting negative reviews (quality concerns)?
6. Any emerging trends not yet mainstream?
7. Based on this, what 3 products should we prioritize for our Colombian market?

[PASTE REDDIT POSTS]
```

**AI will synthesize trends and give you actionable insights.**

---

## Tools & Resources

### Transcript Sources:
- **YouTube** (free, auto-captions)
- **Snipd** (iOS/Android app for podcast transcripts)
- **Podcasts.ai** (AI-generated transcripts)
- **Otter.ai** (transcribe any audio)

### AI Tools:
- **Claude** (best for long transcripts, 200K token limit)
- **ChatGPT** (good for analysis, smaller context)
- **Perplexity** (good for finding studies)

### Organization:
- **Notion** (database for Research Pipeline)
- **Google Sheets** (simple table tracking)
- **Airtable** (advanced database)

---

## Your Research Pipeline Template

### Google Sheet Columns:

| Date Added | Source | Supplement | Benefits | Research Quality (1-5) | Colombia Market Status | Content Potential (1-5) | Margin Estimate | Priority | Status | Notes |
|------------|--------|-----------|----------|------------------------|------------------------|-------------------------|-----------------|----------|--------|-------|
| Oct 27 | Huberman #104 | Creatine | Mental health, memory | 5 | Unknown (mental health angle) | 5 | 150% | HIGH | Add Month 1 | Game-changer |
| Oct 27 | Huberman #93 | Magnesium Glycinate | Sleep, anxiety | 5 | Known but wrong form | 4 | 100% | HIGH | Add Month 1 | Education angle |
| Oct 27 | Peter Attia | NAD+ (NMN) | Anti-aging, longevity | 4 | Unknown | 5 | 200% | MEDIUM | Add Month 4 | Premium positioning |

**Update weekly as you process new transcripts.**

---

## Example: Process 4 Episodes in 1 Hour

**Sunday Morning Batch Processing**:

**9:00-9:15**: Huberman Lab #104 (Creatine)
- Get transcript, run Prompt 1+2
- Result: Creatine validated, 15 content ideas

**9:15-9:30**: Huberman Lab #93 (Sleep Supplements)
- Get transcript, run Prompt 1+2
- Result: Magnesium, Glycine, Apigenin validated

**9:30-9:45**: Peter Attia on Longevity
- Get transcript, run Prompt 1+2
- Result: NAD+, Omega-3, Vitamin D validated

**9:45-10:00**: Reddit top posts analysis
- Copy 5 posts, run Reddit prompt
- Result: Trend confirmation, user experience data

**Output from 1 hour**:
- 8-10 supplements validated
- 40-50 content ideas
- Research citations
- User sentiment data
- Updated Research Pipeline

**Then you're done for the week.** Uncle executes on the content.

---

## Sample Prompts for Specific Use Cases

### Prompt: "Is This Product Worth Adding?"

```
I'm considering adding [SUPPLEMENT NAME] to my supplement catalog in Colombia.

Research this supplement and tell me:

1. Evidence Quality (1-5 stars):
   - How strong is the research?
   - Are there human studies or just animal/in-vitro?
   - Summarize top 3 studies

2. Market Trend:
   - Is this growing, steady, or declining in popularity?
   - What's driving interest? (new research, influencer promotion, etc.)

3. Colombia Market:
   - Is this supplement available in Colombia already?
   - If yes, is there a differentiation angle we can use?

4. Sourcing & Margins:
   - Typical wholesale cost
   - Typical retail price
   - Estimated margin %

5. Safety Profile:
   - Any significant side effects?
   - Safe for general population?
   - Any drug interactions to warn about?

6. Content Potential:
   - Give me 5 video ideas (30-60 sec each) for this supplement
   - What's the most compelling hook?

7. Final Recommendation:
   - ADD NOW (high priority)
   - ADD LATER (promising but wait)
   - SKIP (not worth it)

Explain your reasoning.
```

---

### Prompt: "Create a Content Series"

```
I want to create a content series about [SUPPLEMENT NAME] for Instagram/TikTok.

The goal: Educate people in Colombia who've never heard of this supplement.

Create a 7-day content series:

Day 1: [Hook - grab attention]
Day 2: [Problem - what issue does this solve?]
Day 3: [Science - explain research simply]
Day 4: [How it works - mechanism]
Day 5: [Dosage & usage - practical info]
Day 6: [Safety & side effects - address concerns]
Day 7: [Testimonials/Results - social proof]

For each day:
- Write the script (Spanish + English)
- Suggest visuals
- Cite research (if applicable)
- Clear CTA

Keep each video to 30-60 seconds max.
```

---

### Prompt: "Competitive Analysis"

```
I'm selling [SUPPLEMENT NAME] in Colombia.

Research what competitors are doing:

1. What brands currently sell this in Colombia?
2. What's their positioning? (budget, premium, medical, fitness, etc.)
3. What prices are they charging?
4. What content are they creating? (if any)
5. What are customer reviews saying? (quality, effectiveness, price)

Based on this analysis:
- What gap can we fill?
- What differentiation angle should we use?
- What price point makes sense?
- What content angle will stand out?

Give me a positioning strategy.
```

---

## Weekly Workflow Summary

### Your 30-Minute Sunday Routine:

**9:00-9:10** → Get 2 podcast transcripts
**9:10-9:20** → Run Prompt 1 (Extract supplements) on both
**9:20-9:25** → Run Prompt 2 (Content ideas) on top findings
**9:25-9:28** → Add to Research Pipeline (Google Sheet)
**9:28-9:30** → Send 5 content briefs to uncle via WhatsApp

**Done.**

**Output**:
- 10-15 product insights
- 20-30 content ideas
- Research validated
- Uncle has work for the week

**Your competitive advantage**: You systematize research while competitors guess.

---

## Advanced: Build Your Own "Research Assistant"

### Using Claude Projects (Recommended)

**Create a Claude Project called "Colombia Supplement Research"**

**Custom Instructions**:
```
You are a research analyst for a supplement business in Colombia. Your job:

1. Extract supplement opportunities from podcast transcripts
2. Evaluate research quality (cite specific studies)
3. Assess market opportunity in Colombia
4. Generate Spanish content ideas for Instagram/TikTok
5. Prioritize products by: research quality + market potential + margins + content angle

Always provide:
- Research citations (specific studies)
- Market trend analysis
- Content ideas in Spanish
- Clear recommendations (ADD NOW / ADD LATER / SKIP)

Focus on supplements that:
- Have strong research backing (meta-analyses preferred)
- Are trending in US but unknown in Colombia (first-mover advantage)
- Have good margins (100%+ preferred)
- Have interesting content angles (not boring)
```

**Then just paste transcripts into the project and it'll automatically apply this context.**

---

## Getting Started This Week

### Action Items:

**Today**:
- [ ] Set up Google Sheet for Research Pipeline (use template above)
- [ ] Save all prompts above in a doc (easy copy-paste)

**This Sunday** (30 min):
- [ ] Get transcript: Huberman Lab #104 (Creatine)
- [ ] Run Prompt 1 (Extract supplements)
- [ ] Run Prompt 2 (Content ideas)
- [ ] Add results to Research Pipeline
- [ ] Create 5 content briefs for uncle

**Next Sunday** (30 min):
- [ ] Get transcript: Huberman Lab #93 (Sleep supplements)
- [ ] Repeat process
- [ ] Send 5 more content briefs to uncle

**By Week 3**:
- You'll have 40-60 content ideas
- 15-20 products evaluated
- Clear Month 1-6 roadmap

---

## The Compound Effect

**Month 1**: Process 4 episodes = 40 content ideas, 15 products evaluated
**Month 2**: Process 4 more = 80 total ideas, 30 products evaluated
**Month 3**: Process 4 more = 120 total ideas, 45 products evaluated

**After 3 months**:
- You've evaluated basically every mainstream supplement
- You have 100+ content ideas banked
- You know exactly what to add Months 4-12
- Competitors are still guessing

**This is your moat.**

---

## Summary

**OLD WAY** (Not Sustainable):
- Listen to 3-hour podcasts (exhausting)
- Take notes manually (slow)
- Try to remember everything (impossible)
- **Time**: 3-5 hours/week

**NEW WAY** (Your System):
- Get transcript (2 min)
- Paste into AI (1 min)
- Get structured output (instant)
- Add to tracker (3 min)
- Send briefs to uncle (2 min)
- **Time**: 15-30 min/week

**10x more efficient. This is how you win.**

---

**Document Version**: 1.0
**Last Updated**: October 27, 2025

**Next Steps**:
1. Save these prompts
2. Get your first transcript this Sunday
3. Process it in 15 minutes
4. Send results to uncle
