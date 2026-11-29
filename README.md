# CampusFest Growth Center: RISA Labs Growth APM assignment

**Author:** Gaurish Khodke, IIT Bombay (has worked on the Techfest and E-Summit teams)
**Track:** Challenge A, Attendee growth
**City:** Mumbai. The fest is a free-entry college fest on a Mumbai campus: 2 days, campus capacity of about 5,000 people per day (assumption).

| Deliverable | Where |
|---|---|
| 3-slide strategy (PDF) | Exported from the Claude Slides deck: `RISA Growth APM – CampusFest Mumbai attendee strategy` |
| Working product | Growth Center app. Hosted link: `<paste link>`. Self-hosted copy: `index.html` (see Setup) |
| README | This file |

---

## 1. Why Mumbai

- **Students.** University of Mumbai has more than 7 lakh students across about 800 affiliated colleges ([Times Higher Education](https://www.timeshighereducation.com/world-university-rankings/university-mumbai)).
- **Young professionals.** Mumbai's IT workforce is estimated at 9–12 lakh people, concentrated in Powai, BKC, Andheri East and Airoli ([Trade Brains, 2026](https://tradebrains.in/money/top-10-indian-cities-with-the-largest-it-workforce-in-2026-a-city-wise-breakdown/)).
- **Proven demand for college fests.** IIT Bombay's Mood Indigo recorded footfall of about 1.45 lakh ([IIT Bombay, 2018](https://iitb.ac.in/breaking-news/mood-indigo-2018)).
- **Physical reach.** Crowded public spaces such as Marine Drive / Marine Lines, jogging tracks, gyms and sports arenas allow offline outreach. None of the existing digital campaigns use this.

## 2. Data: what was provided and how it was cleaned

The source is the CampusFest 2025 attendee dataset (fictional and synthetic). The event ran 12–13 Apr 2025, and the records cover 15 Jan to 20 Apr 2025. It is used here as **last year's benchmark**.

| Rule (from the Read me and Field guide) | How it is implemented |
|---|---|
| Records repeated by import retries | Rows deduplicated by stable ID: 20 check-ins, 4 status-history rows and 2 ledger rows removed |
| Joins | Joined on stable IDs only, never on names (names repeat) |
| Attendance | A visitor is a **distinct external person** with a check-in that is **admitted and verified**. Excluded: internal, staff and test people (40 records), denied scans (50) and pending/unverified scans (30). |
| Registration status | The latest status version per registration whose `effective_at` falls on or before the snapshot date |
| Targets | The target version in force at the snapshot date. The launch plan applies from 15 Jan; the revised plan applies from 15 Mar. |
| Dates | Each date means the end of that day, Asia/Kolkata time |
| Anonymous counts | Impressions, clicks, reach and sessions are shown as events, never as people. Reach is never summed as if it were unique reach. |
| Spend | Net ledger amount (debits minus credits); negative rows are vendor credits |
| Attribution | The campaign recorded on the registration, used for both registrants and visitors. Walk-ins have no campaign. This is a source relationship, not proof of incremental lift. |

**Cleaned results at the end of the event (20 Apr 2025):**

| Metric | Actual | Revised goal |
|---|---|---|
| Identified external people | 3,625 (3,500 identified before the event) | 3,600 |
| External registrants | 2,800 | 3,200 |
| Unique verified external visitors | **2,050** (1,925 registered + 125 walk-ins; 725 came on both days) | 2,200 |
| Spend | ₹2.74 L | ₹3.0 L budget |

**Funnel rates:**
- 77% of all identified people registered (80% of those identified before the event, the rate the plan uses).
- 89% of registrants were confirmed.
- 77% of confirmed registrants attended.
- 0 of the waitlisted (88), cancelled (183) and still "interested" (29) registrants attended.

**Cost per verified visitor, by campaign:**

| Campaign | Cost per visitor | Show rate |
|---|---|---|
| Referrals | ₹69 | 79% |
| Organic | ₹72 | 78% |
| College Partnerships | ₹81 | 86% |
| Community | ₹97 | 83% |
| Ambassadors | ₹108 | 75% |
| Paid Social | ₹274 | 50% |
| Creators | ₹337 | 50% |

Paid Social had 117 of the 229 opt-outs.

All of the above was computed twice, independently: in Python (pandas) and in the app's JavaScript engine. The two agree exactly.

## 3. Slide 1 model: detailed calculations

**Top-down (who can come):**
1. ~7 L Mumbai University students **[S]**
2. × 60% within commuting distance of a Mumbai campus (MU also covers Palghar, Raigad, Ratnagiri and Sindhudurg) **[A]** = ~4 L
3. × 25% "outgoing" fest-goers **[A]** = **~1.05 L**

The base case needs about 4,500 identified students (4.3% of that pool). The stretch case needs about 5,900 students (5.6%); young professionals come on top, from a separate 9 L+ pool.

**Bottom-up (how many come).** Channel-level spend is mapped to visitors with diminishing returns:

`visitors_new = visitors_last_year × (spend_new / spend_last_year) ^ 0.7` **[A: elasticity 0.7]**

| Channel | Last year spend → visitors | Base spend → visitors | Stretch spend → visitors |
|---|---|---|---|
| Campus Ambassadors | ₹42k → 390 | ₹55k → 471 | ₹70k → 558 |
| Paid Social | ₹93k → 340 | ₹35k → 172 | ₹35k → 172 |
| Creator Partners | ₹59k → 175 | ₹15k → 67 | ₹15k → 67 |
| College Partnerships / squads | ₹31k → 385 | ₹70k → 681 | ₹1.2 L → 993 |
| Student Referrals | ₹19k → 275 | ₹50k → 541 | ₹90k → 817 |
| Organic Search | ₹14k → 195 | ₹25k → 293 | ₹35k → 370 |
| Community Groups | ₹16k → 165 | ₹30k → 256 | ₹35k → 285 |
| **Subtotal: registered visitors** | **1,925** | **2,481** | **3,262** |

The rows above hold last year's show-up rate. The cases then add the following on top.

**Base case (₹3.0 L):**
- Registered visitors: 2,481
- Show-up protection lifts confirmed → attended from 77% to 82% **[A]**: 2,481 × 82/77 = **2,642**
- Walk-ins: **150** **[A]**
- Total: **≈ 2,800**
- Spend: channels ₹2.8 L + show-up protection ₹0.2 L = ₹3.0 L. Cost per visitor ₹107.

**Stretch case (₹5.0 L):**
- Registered visitors: 3,262
- Show-up protection lifts attendance to 85% **[A]**: 3,262 × 85/77 = **3,601**
- Young-professional and recent-alumni evening pass **[A]**: **+700**
- Walk-ins from nearby areas, supported by hyperlocal ads **[A]**: **200**
- Total: **≈ 4,500**
- Spend: ₹4.0 L channels + ₹0.6 L young pros and alumni + ₹0.2 L hyperlocal ads + ₹0.2 L show-up = ₹5.0 L. Cost per visitor ₹111.

**Back-solved funnel.** Registrants = registered visitors ÷ (68.8% registrant → visitor rate × show-up lift). Identified = registrants ÷ 80.0% (identified before the event → registered). Confirmed = registrants × 89.3%. Base: 4,511 identified, 3,609 registered, 3,222 confirmed, 2,642 came, 150 walk-ins = 2,792. Stretch: 7,084 identified, 5,667 registered, 5,060 confirmed, 4,301 came, 200 walk-ins = 4,501. The **Target model** tab in the app recomputes all of this live, with every assumption editable.

**IIT Bombay benchmark.** Mood Indigo drew about 1.45 lakh footfall over 4 days, with 15,000+ people at each pronite ([IIT Bombay, 2018](https://iitb.ac.in/breaking-news/mood-indigo-2018)). Footfall counts entries, including repeat visits over several days, so it is a ceiling check rather than a target. The 4,500 stretch target is about 3% of it. A campus that handles 15,000+ at one pronite makes the 5,000/day capacity assumption conservative. The 2025 Mood Indigo crowd problems (pre-registrations cancelled, outsiders turned away; [Careers360](https://news.careers360.com/iit-bombay-cancels-mood-indigo-pre-registrations-stops-entry-outsiders-crowd-chaos-seedhe-maut-concert-sonu-nigam-vicky-kaushal)) are also why the plan measures peak-day load against capacity.

**Capacity.** On last year's peak day 1,430 people came, from 2,050 unique visitors (70%).
- Base: peak day ≈ 1,950, which is 39% of the 5,000/day capacity.
- Stretch: peak day ≈ 3,150, which is 63%.

So capacity does not limit either case; budget and show-up rate do.

**In-fest coupons.** Entry stays free. Paid activities run on coupons, assuming 40% of visitors buy at an average of ₹150 **[A]**:
- Base: ≈ ₹1.7 L
- Stretch: ≈ ₹2.7 L, which funds most of the extra ₹2 L in the stretch budget.

## 3b. Capacity model: how many people a campus can hold

A flat "people per acre" ratio breaks down at both ends: it over-predicts for small colleges and can't explain IIT Bombay. So capacity is built **venue by venue**, then capped by the gates. All inputs are assumptions you can edit in the app's Target model tab, section 5.

`daily unique capacity = min( Σ concurrent capacity × utilisation × (open hours ÷ dwell hours),  gate lanes × people per lane-hour × peak arrival hours )`

- Seated venues count their seats. Lecture rooms count rooms × seats. Open stall and walkway zones hold 0.5 people per m² (1 acre = 4,047 m²).
- The pronite ground is checked separately: 60% of the ground is usable, at 2 people per m² standing.
- Footfall vs unique people: in last year's data each admitted entry was 0.63 of a unique person (2,050 people ÷ 3,250 admitted check-ins).

| Campus profile | Venues (assumption) | Daily unique capacity | ≈ Entries per day |
|---|---|---|---|
| Small college | 300-seat hall, 4 rooms × 50, 0.2-acre courtyard; 1 gate lane | ~900 | ~1,400 |
| **Mid-size Mumbai campus (our host)** | 1,500-seat auditorium, 12 rooms × 100, 0.5-acre stall zone; 4 gate lanes | **~5,000** (gates are the limit) | ~8,000 |
| IIT Bombay scale | 3,000-seat convocation hall, 30 rooms × 150, 3 acres of SAC/stalls; 12 lanes | ~24,400 | ~38,700 |

**Calibration.** IIT Bombay's three big fests average about **39,900 entries per day**:

| Fest | Footfall | Days | Per day | Source |
|---|---|---|---|---|
| Mood Indigo | 1.45 L | 4 | ~36,000 | [IIT Bombay, 2018](https://iitb.ac.in/breaking-news/mood-indigo-2018) |
| Techfest | 1.75 L | 3 | ~58,000 | [Free Press Journal](https://www.freepressjournal.in/amp/education/website-and-theme-launch-of-iit-bombays-upcoming-techfest) |
| E-Summit | 50,000 | 2 | 25,000 | [IIT Bombay ACR, 2026](https://acr.iitbombay.org/?p=318349) |

The IIT Bombay preset reproduces this average (~38,700 entries per day) without being tuned to it, which supports using the same rules for a mid-size campus. These footfall figures are the organisers' own and count entries, not unique people. Every venue size is an assumption.

## 3c. Target audience model (omnichannel)

| Segment | Campaigns / bets | Base | Stretch | Share | Channels and stakeholders | Segment KPI |
|---|---|---|---|---|---|---|
| A · Organised student groups | College Partnerships (squad passes), Community Groups | 998 | 1,411 | 31% | College councils, club heads, community groups | Squads/week, squad size, squad show rate |
| B · Peer network | Ambassadors, Referrals ("bring 3 friends") | 1,078 | 1,518 | 34% | Campus ambassadors, referrers | Friends per referrer, ₹ per registrant |
| C · Self-discovering students | Organic, Paid Social (retargeting), Creators | 567 | 672 | 15% | Search, paid retargeting, micro-creators | Confirm rate, opt-out rate, ₹ per visitor |
| D · Young professionals and recent alumni | Evening pass (new) | 0 | 700 | 16% | Graduating batches, alumni groups; office clubs and HR in Powai, BKC, Andheri, Airoli; LinkedIn | Registrations per firm or batch, evening show rate |
| E · Nearby-area walk-ins | Hyperlocal catchment ads (new) | 150 | 200 | 4% | Ads and shoots in localities around campus, as Mood Indigo and Techfest do; promo code per locality | Promo-code registrations by locality |

Segments A–C come from the ~1.05 L fest-goer pool, and as visitors they are only 2.5% (base) and 3.4% (stretch) of it. No segment exceeds 35% of visitors, so the fest doesn't depend on a single channel.

## 3d. KPI tree: is the event good, is it growing, where is the audience from?

| Question | KPI | Last year (data) | Stretch target | In the dataset? |
|---|---|---|---|---|
| North star | Unique verified external visitors | 2,050 | 4,500 | Yes |
| Is it growing? | Year-on-year growth | – | +120% | Yes |
| Is it growing? | Colleges represented; share from the top 5 colleges | – | 150+ colleges; top 5 ≤ 30% | **No: add a college field** |
| Is it growing? | New vs returning visitors | – | ≥ 60% new | **No: add a first-time flag** |
| Where from? | Visitors by segment and channel | By campaign | No segment > 40% | Yes |
| Acquisition | Registrations per week vs goal pace; cost per verified visitor | 2,800; ₹134 | 5,400; ₹111 | Yes |
| Activation | Registered → confirmed; confirmed → attended | 89%; 77% | ≥ 89%; 85% | Yes |
| Engagement | Came both days | 35% | ≥ 35% | Yes |
| Virality | Friends per referrer; average squad size | – | ≥ 0.8; ≥ 5 | **No: add referrer and squad IDs** |
| Monetisation | Coupon buyers; ₹ per visitor | – | 40%; ₹150 | **No: add coupon sales** |
| Experience | Peak-day load vs capacity; gate wait | 1,430 peak | ≤ 80% of capacity; ≤ 15 min | Partly |
| Guardrails | Opt-out rate; denied scans | 6.3%; 1.5% | ≤ 8%; ≤ 2% | Yes |

The KPIs marked "No" are a deliberate finding: the current dataset can't tell whether the fest is reaching more colleges or bringing in new people. Next year's registration form has to capture college, referrer, squad, coupon purchases and a first-time flag.

## 3e. Investment vs return map: money, time and effort vs visitors

A growth plan has **two budgets: rupees and the team's hours.** The map puts every channel on both. Rupees and visitors come from the data; team hours are assumptions (the dataset has none). New channels are **predicted from the closest analog channel's cost per visitor**, with a cold-start penalty, then piloted before scaling.

| Channel | Basis | ₹ | Team hours [A] | Visitors | ₹/visitor | Visitors per 10 h | Verdict |
|---|---|---|---|---|---|---|---|
| Student Referrals | actual | 19,000 | 60 | 275 | 69 | 45.8 | Scale |
| Organic Search | actual | 14,000 | 40 | 195 | 72 | 48.8 | Scale |
| College Partnerships | actual | 31,000 | 250 | 385 | 81 | 15.4 | Scale with volunteers |
| Community Groups | actual | 16,000 | 120 | 165 | 97 | 13.8 | Scale with volunteers |
| Campus Ambassadors | actual | 42,000 | 300 | 390 | 108 | 13.0 | Scale with volunteers |
| Paid Social | actual | 93,000 | 80 | 340 | 274 | 42.5 | Retarget only |
| Creator Partners | actual | 59,000 | 120 | 175 | 337 | 14.6 | Cut |
| Young pros and alumni pass | predicted: avg of College Partnerships and Referrals × 1.15 | 60,000 | 200 | 697 | 86 | 34.9 | Scale |
| Hyperlocal catchment ads | predicted: Paid Social | 20,000 | 60 | 73 | 274 | 12.2 | Test small, kill on threshold |
| Street teams (tested idea) | predicted: Paid Social × 1.5 | 40,000 | 320 | 97 | 412 | 3.0 | Reject |

Blended last year: ₹134 per visitor and 19.8 visitors per 10 team-hours. **The stretch plan needs about 1,400 team-hours against about 1,100 available** (4 owners × 12 weeks × ~15 h, plus volunteers), so time is a binding constraint. It is closed with volunteers and by automating referrals and reminders. Paid Social is the reverse case: expensive in rupees but light on time, which is why it is kept for retargeting rather than cut to zero.

## 4. Slide 2: prioritisation framework

The five bets are ranked by **ICE = Impact × Confidence × Ease**, each scored 1–10. Confidence is high only where last year's data supports the mechanism.

| # | Bet | I | C | E | ICE | Extra visitors (stretch) |
|---|---|---|---|---|---|---|
| 1 | College squad passes | 8 | 8 | 7 | 448 | +608 |
| 2 | "Bring 3 friends" referral reward | 7 | 8 | 8 | 448 | +542 |
| 3 | Show-up protection (QR, reminders, waitlist release) | 5 | 9 | 9 | 405 | +339 |
| 4 | Young-professional and recent-alumni evening pass | 7 | 4 | 5 | 140 | +700 |
| 5 | Hyperlocal catchment ads | 3 | 4 | 7 | 84 | +75 |
| – | Rebalance the remaining channels | | | | | +187 |
| | **Total** | | | | | **+2,451** |

Ranks 1 and 2 have the same ICE score; squad passes rank first because their impact score is higher.

**Deprioritised:**
- Paid Social cut from ₹93k to ₹35k, keeping retargeting only.
- Creators cut from ₹59k to ₹15k.

**Rejected:**
- Street teams at Marine Drive, jogging tracks, gyms and sports arenas. On the investment vs return map they predict ₹412 per visitor and 3 visitors per 10 team-hours, the worst of any channel. At most a 1-weekend pilot.
- Celebrity influencer posts and print hoardings. Both are expensive and their results can't be attributed.

## 5. Slide 3: thresholds

Bet-level thresholds are on the slide. Channel-level guardrails are built into the app and can be edited in the Decide tab:

| Call | Rule |
|---|---|
| **Scale** | Cost at most 0.8× blended **and** show rate at least 75% |
| **Change** | Cost at least 1.5× blended, **or** show rate below 55%, **or** opt-out rate at least 8% |
| **Stop** | Cost at least 2× blended **and** show rate below 55% |

- **After the event**, "cost" is cost per verified visitor and "show rate" is registrant → visitor.
- **Before the event**, "cost" is cost per registrant and "rate" is registrant → confirmed.

**Evidence for using a leading indicator.** On 15 Mar, Paid Social's cost per registrant (₹122) was the same as the blended cost (₹121). Its opt-out rate, however, was already 9.5%, against about 3% for its peer channels. The opt-out rule would have flagged it four weeks before its 50% show rate appeared at the gate.

## 6. The product

The app is a single HTML file. All metrics are recomputed from the raw tables for any snapshot date.

| Area | What it does |
|---|---|
| **Target model** | Recomputes slide 1's base and stretch numbers live: top-down pool, last-year benchmarks from data, per-channel spend → visitors, show-up lift, back-solved funnel and coupon revenue. Also holds the venue-based capacity model (three campus profiles, calibrated on IIT Bombay fests), the five-segment audience model and the KPI tree. Every input is tagged data, assumption or sourced, and is editable. |
| **Measure** | Key numbers against the target in force (the 15 Mar switch is handled); cumulative registrations vs goal pace; the identified funnel and where people drop out; weekly registrations by campaign; a projection before the event (labelled as an assumption) |
| **Diagnose** | Insights auto-generated and tagged as evidence or caveat; cost per registrant/visitor by campaign against the blended cost; a sortable stage-conversion table; check-in data quality |
| **Decide** | Scale / change / stop calls from editable thresholds; budget-reallocation simulator (elasticity editable); "save as planned budgets"; "create task" from any call |
| **Execute** | Task board (to do / in progress / blocked / done) with owner, campaign, due date, priority and KPI; overdue status is judged against the snapshot date |
| **Campaigns** | Edit name, owner, status and planned budget; add new campaigns, for example a new bet |
| **Data & settings** | Edit the daily marketing ledger and the target versions; add or delete rows; import a changed workbook (.xlsx with the same tab names); projection assumptions; change log; reset to the original data |

**Persistence.** Every change is saved in the browser (localStorage, with IndexedDB for imported workbooks). When the app runs inside Claude, changes are also saved to the artifact's database. Every view and every AI answer reads the same live model.

### Embedded AI Growth Analyst

- **Grounded in the data.** The model has 14 tools that run the same calculation engine as the dashboard:
  - `get_target_model` (explains and justifies the slide 1 targets), `get_overview`, `get_campaign_metrics`, `get_funnel`, `get_recommendations`, `get_timeseries`, `get_targets`
  - `query_records`, a flexible filter / group-by / aggregate over the deduplicated tables, for unfamiliar questions
  - `simulate_reallocation`, `calculate` (exact arithmetic), `get_data_dictionary`, `list_tasks`
  - `propose_task`, `propose_task_update`, `propose_campaign_status`
- **Transparent.** Every answer shows which queries it ran, with their inputs and outputs.
- **Honest about uncertainty.** The system prompt requires every number to come from a tool result and every claim to be labelled as evidence or assumption. If data is missing (age, gender, college names, ticket revenue, venue capacity, causal lift and so on), the analyst must say so and suggest what data would answer it.
- **Linked to execution.** Proposed tasks or campaign changes appear as confirmation cards. Nothing is saved until the user clicks Confirm.
- **Follow-ups.** Conversation history is kept, and questions can name any snapshot date ("were we on track on 1 March?").
- **Model provider:**
  - Inside Claude: Claude's built-in model, through the artifact `sample` capability.
  - Anywhere else: Google Gemini (default `gemini-2.5-flash`) with function calling, using a key entered in Settings or baked into the file.

**Demo workflow:**
1. Ask "Why did we miss the visitor goal?"
2. Follow up with "Which campaign should we cut, and by how much?"
3. Then "Create a task to fix the biggest bottleneck", and click Confirm. The task appears on the Execute board.
4. Ask "What was attendance by age group?" The analyst says the data has no age field and suggests what to collect.

## 7. Setup

- **Hosted:** open the link. No install is needed.
- **Self-host:**
  1. Drag `index.html` onto [Netlify Drop](https://app.netlify.com/drop), or put it on Vercel or GitHub Pages.
  2. For the AI analyst, either have each user paste a free [Google AI Studio](https://aistudio.google.com) key in AI Settings, or bake one in by setting `window.GC_GEMINI_KEY = "…"` near the top of the file. A baked-in key is visible to anyone who views the page source, so use a restricted, free-tier key.
- **Rebuild from source:** `python3 build.py` inlines `engine.js` and `data.json` into `index.src.html`.

## 8. Tools used

| Tool | Use |
|---|---|
| Claude (Anthropic) | Analysis, data cleaning, app code, deck drafting, as Gaurish's assistant. All numbers were re-checked against the dataset. |
| Python + pandas | Independent verification of every metric |
| Plain HTML/CSS/JS | The app, with no framework. Fonts: Manrope (Google Fonts) |
| SheetJS 0.18.5 (cdnjs) | Workbook import |
| AI model | Claude built-in (inside Claude) or Gemini API (self-hosted) |
| Claude Slides | The 3-slide deck, exported to PDF |

## 9. Testing

- The engine's results were compared with the independent pandas calculation at 4 snapshot dates (15 Feb, 15 Mar, 11 Apr, 20 Apr). The totals, campaign breakdowns, status counts and duplicate counts all match.
- In a headless-browser test, a ledger spend cell was edited (Paid Social +₹50k). The spend KPI and budget status recalculated, and the edit was still there after a page reload.
- All six views were rendered at desktop and phone widths with no script errors.

## 10. Known limitations

- **One year of data.** Show-up rates and channel costs come from one fictional event, so they are benchmarks, not validated forecasts.
- **Assumptions.** Elasticity, show-up lift, results for the new channels (young pros and alumni, hyperlocal ads), team hours per channel, the commuting and fest-goer shares, and coupon uptake are all assumptions, labelled [A].
- **Attribution.** It uses the source campaign on the registration. It does not measure incremental lift.
- **Projection.** The pre-event projection is a simple 14-day run-rate × observed confirm rate × an assumed show rate.
- **Persistence.** Edits are saved per browser. Sharing between viewers works only inside Claude for signed-in users.
- **Ledger editor.** It shows the newest 120 rows for the current filter; filter by campaign or date to reach older rows.
- **AI answers.** Their quality depends on the model, but numbers can only come from the tools, and the queries are shown for audit.
