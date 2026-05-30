# 🏔️ Pinnacle — Complete Launch Guide
**Everything you need to go live today.**

---

## YOUR FILES

| File | Purpose |
|------|---------|
| `index.html` | The full Pinnacle app — all screens, all logic |
| `manifest.json` | Makes the app installable on phones as a PWA |
| `sw.js` | Service worker — offline support, fast loading |
| `vercel.json` | Vercel deployment config |
| `LAUNCH_GUIDE.md` | This file |
| `icons/icon-192.png` | App icon (you need to create this — see Step 0) |
| `icons/icon-512.png` | App icon large (you need to create this — see Step 0) |

---

## STEP 0 — Create Your App Icons (5 min)

1. Go to **[realfavicongenerator.net](https://realfavicongenerator.net)**
2. Upload any image (your logo, the ⛰️ emoji screenshot, anything)
3. Download the package
4. Create a folder called `icons/` inside your `pinnacle` folder
5. Place `icon-192x192.png` (rename to `icon-192.png`) and `icon-512x512.png` (rename to `icon-512.png`) in it

---

## STEP 1 — Set Up Email List with Formspree (5 min, free)

Formspree captures every email entered on the paywall and sends it to your inbox. Free up to 50 submissions/month, then $10/mo for unlimited.

1. Go to **[formspree.io](https://formspree.io)** → Sign up free
2. Click **"New Form"** → Name it `Pinnacle Signups`
3. Copy your form endpoint — looks like: `https://formspree.io/f/xabc1234`
4. Open `index.html` and find this line near the bottom:
   ```js
   const FORMSPREE_ENDPOINT = 'https://formspree.io/f/REPLACE_WITH_YOUR_FORM_ID';
   ```
   Replace with your real endpoint.

Every time someone enters their email and taps "Start My Free Trial," their email is automatically sent to your Formspree inbox and forwarded to `fostergreenllc@gmail.com`. You'll build your list from day one.

**Upgrade path:** Once you have 500+ emails, move to Mailchimp or ConvertKit for proper email marketing campaigns.

---

## STEP 2 — Set Up Stripe (10 min)

1. Go to **[stripe.com](https://stripe.com)** → Log in
2. Go to **Products** → **Add Product**
   - Name: `Pinnacle Pro`
   - Price: `$14.99` / month (Recurring)
   - Save → Copy the **Price ID** (starts with `price_`)
3. Go to **Developers** → **API Keys** → Copy your **Publishable Key** (starts with `pk_live_`)
4. In `index.html`, find these lines and replace all three:
   ```js
   const STRIPE_PUBLISHABLE_KEY = 'pk_live_REPLACE_WITH_YOUR_KEY';
   const STRIPE_PRICE_ID        = 'price_REPLACE_WITH_YOUR_PRICE_ID';
   const APP_URL                = 'https://pinnacle.vercel.app';
   ```
5. In Stripe Dashboard → **Settings** → **Billing** → **Customer Portal** → Enable it
   (Required — lets users manage/cancel their own subscription)

---

## STEP 3 — Deploy to Vercel (5 min, free)

1. Go to **[vercel.com](https://vercel.com)** → Sign up free
2. Click **Add New Project**
3. Drag and drop the entire `pinnacle` folder onto the page
4. Vercel deploys in ~60 seconds
5. Copy your live URL (e.g. `https://pinnacle-xyz.vercel.app`)
6. Go back to `index.html`, update `APP_URL` to your real Vercel URL
7. Redeploy (drag the folder again, or push to GitHub)

**Tip:** Connect GitHub for automatic redeploys. Every time you update a file and push, Vercel redeploys in 30 seconds automatically.

---

## STEP 4 — Test Everything

**Test email capture:**
- Open your live URL → Enter a test email → Tap "Start My Free Trial"
- Check your Formspree dashboard — you should see the submission
- Check your email (fostergreenllc@gmail.com) — you should get a notification

**Test Stripe (use test mode first):**
- In Stripe Dashboard, toggle to **Test Mode**
- Use test card: `4242 4242 4242 4242` / any future date / any CVC
- After checkout, you should land back at `?subscribed=true` and see the app
- Check Stripe dashboard — subscription should show as active

**Test PWA install:**
- iPhone: Open in Safari → Share button → "Add to Home Screen"
- Android: Open in Chrome → three-dot menu → "Install App"
- The Pinnacle icon should appear on the home screen like a real app

**Test all screens:**
- Home → readiness banner, stats, quote
- Workout → generate a session, check all muscle groups and equipment combos
- Meals → sync a workout, verify meal cards appear
- Recover → move all sliders, tap calculate, verify score appears
- Progress → log a weight, switch tabs, check badges

---

## STEP 5 — Go Live

Switch Stripe from Test Mode to **Live Mode** in your dashboard. That's it — you're taking real payments.

---

## YES — SUCCESSFUL PWA APPS EXIST

PWAs are not a compromise. These are billion-dollar companies that chose PWA:

| App | What they built as PWA | Result |
|-----|----------------------|--------|
| **Twitter / X** | Full Twitter experience | 65% increase in pages per session |
| **Pinterest** | Full Pinterest app | 60% more engagements, 44% more ad revenue |
| **Starbucks** | Ordering app | 2x daily active users vs. native app |
| **Uber** | Ride booking | Works on 2G, loads in 3 seconds |
| **Spotify** | Web player | Millions of users, full playback |
| **Tinder** | Dating app | Swipes on web match the native app |
| **Alibaba** | Shopping | 76% higher conversions than mobile web |
| **Forbes** | Magazine | 100ms load time, 43% more sessions |

The fitness space specifically: many successful niche fitness apps launched as PWAs first before hitting the app stores. The install rate from "Add to Home Screen" prompts averages 36% — far higher than app store conversion rates from ads.

---

## HOW TO PROMOTE PINNACLE

### Week 1 — Free, Zero Budget

**Reddit (highest ROI for fitness apps)**
Post in these communities — be genuine, not spammy. Share what makes Pinnacle different:
- r/fitness (10M members)
- r/xxfitness (1M members — female fitness)
- r/bodybuilding (3M members)
- r/gainit (300K members — building muscle)
- r/loseit (3M members — weight loss)
- r/running, r/weightlifting

Your pitch: *"I built a fitness app that actually syncs your meals to your exact workout — not generic macros, but pre/post-workout nutrition based on which muscles you trained. 7-day free trial. What do you think?"*

**TikTok / Instagram Reels (fastest growth)**
Record your screen using your phone. Show:
1. Open Pinnacle → generate a workout
2. Tap "Sync Meal Plan" → meals appear
3. "This is what I'm eating today based on my leg day"

No editing required. Post daily for the first 2 weeks. Use: #gymtok #fitnessmotivation #mealprep #workout #gymmotivation

**Twitter/X**
Tweet the link with a screen recording. Tag fitness accounts with 10K–100K followers and reply to their posts with useful info — build genuine presence first.

**Facebook Groups**
Search for "home workout," "gym beginners," "meal prep," "fitness accountability" groups. Share as a genuine recommendation, not an ad.

### Week 2 — Product Hunt Launch

Product Hunt can bring 500–2,000 visitors in one day — for free.

1. Go to **[producthunt.com](https://producthunt.com)** → Create account
2. Go to **producthunt.com/posts/new**
3. Submit Pinnacle:
   - Tagline: *"The first app that syncs your nutrition to your exact workout"*
   - Description: Focus on the Meal Sync feature — that's the hook
   - Add screenshots of the app
4. Launch on a Tuesday, Wednesday, or Thursday — highest traffic days
5. Tell friends, family, your social following to upvote on launch day

### Week 3+ — Paid (Once You Have Revenue)

Once you have 20–30 paying subscribers, reinvest:
- **Meta Ads** (Facebook/Instagram): $10/day, target fitness interests, ages 22–40
- **TikTok Ads**: Video ads perform very well for fitness apps
- **Influencer micro-deals**: Pay a fitness creator with 10–50K followers $100–$300 for one post

### Email List Strategy

Every email you collect from the paywall is gold. Once you have 100+:
- Send a weekly fitness tip email (builds trust)
- Announce new features
- Offer referral discounts ("Share with a friend, get 1 month free")
- Re-engage people who signed up but didn't subscribe

---

## REVENUE PROJECTIONS

| Subscribers | Monthly Revenue | After Stripe fees |
|-------------|----------------|-------------------|
| 50 | $750 | ~$729 |
| 100 | $1,500 | ~$1,457 |
| 250 | $3,748 | ~$3,640 |
| 500 | $7,495 | ~$7,279 |
| 1,000 | $14,990 | ~$14,558 |

Stripe fee: 2.9% + $0.30 per transaction.

---

## QUICK REFERENCE — 4 THINGS TO DO TODAY

1. **Icons** → realfavicongenerator.net → create `icons/` folder
2. **Formspree** → formspree.io → get endpoint → paste into `index.html`
3. **Stripe** → create product → paste key + price ID into `index.html`
4. **Vercel** → drag `pinnacle` folder → live URL → update `APP_URL` → redeploy

**Then post your link somewhere today. Even one person trying it is validation.**
