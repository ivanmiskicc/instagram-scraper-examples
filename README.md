# Instagram Reels, Hashtags & Transcripts Scraper API: Python, JS, n8n & MCP examples

All-in-one public Instagram scraper for **profiles**, **single post/reel URLs**, **hashtags**, **keyword reel search**
and **location pages** — with optional **Reel speech-to-text transcripts** (with timestamps) and **profile stats +
engagement rate**. No login, no cookies, no proxies to manage.

These examples call [Instagram Reels, Hashtags & Transcripts Scraper API](https://apify.com/miskic/instagram-posts-scraper) on Apify (**$0.44
per 1,000 posts** on Starter vs $1.50–$2.30 on market leaders; optional add-ons: Reel transcripts **$6.50/1K spoken
reels** with $0 for photos/silent clips, profile stats + engagement rate **$3.00/1K profiles**). The free Apify plan is
enough to run every example below.

## What you get

One row per post or reel (`rowType: "post"`), plus an optional summary row per profile (`rowType: "profile"` when
`includeProfile: true`):

| Field | Example |
|---|---|
| `url` / `shortCode` / `type` | `https://www.instagram.com/reel/DhDaORLA6g9/` / `DhDaORLA6g9` / `reel` |
| `caption` / `hashtags` / `mentions` | Caption text, extracted `#tags` and `@mentions` |
| `likes` / `comments` / `plays` | `103801` / `548` / `2531816` (hidden counts are `null`, not `-1`) |
| `videoDuration` / `takenAt` | `28.528` / `"2026-12-17T14:41:34.000Z"` |
| `ownerId` / `ownerUsername` / `ownerVerified` | `"73826268703"` / `"the.coffee.home4"` / `false` |
| `coauthors` / `isPaidPartnership` | Collab handles array and paid partnership boolean |
| `location` / `locationId` / `locationFacebookPlacesId` / `locationLat` / `locationLng` | Tagged venue metadata and coordinates |
| `transcript` / `transcriptSegments` | Optional (`includeTranscript: true`) — full speech transcript + timestamped segments |
| `followersCount` / `engagementRate` / `isProfessional` / `fbid` / `hasWhatsAppLink` | Optional (`includeProfile: true`) — on `rowType: "profile"` summary rows |

Real sample rows (including Reel transcripts) are in [sample-output.json](sample-output.json).

## Quick start

1. Create a free account at [apify.com](https://apify.com) and copy your API token from **Settings → API & Integrations**.
2. Pick an example:
   - [Python](python/run.py): scrapes `#coffee` reels with automatic speech-to-text transcripts and saves `instagram_reels.csv`.
   - [JavaScript](javascript/run.mjs): scrapes a profile with `includeProfile: true` and prints engagement rate + posts as JSON.
   - [n8n](n8n/workflow.json): scrapes hashtag Reels with spoken transcripts straight into Google Sheets. Import with **Workflows → Import from file**.

### Python

```bash
pip install "apify-client>=3"
APIFY_TOKEN=your_token python python/run.py
```

### JavaScript

```bash
npm install apify-client
APIFY_TOKEN=your_token node javascript/run.mjs
```

### Any language, one HTTP call

```bash
curl -X POST "https://api.apify.com/v2/acts/miskic~instagram-posts-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "hashtags": ["coffee"],
    "hashtagMediaType": "reels",
    "resultsLimit": 10,
    "includeTranscript": true
  }'
```

### AI agents (MCP)

Connect Claude, Cursor, Windsurf or any MCP client directly to this Actor:

```text
https://mcp.apify.com?tools=miskic/instagram-posts-scraper
```

## Input

| Field | What it does | Example |
|---|---|---|
| `username` | Usernames, profile URLs, single post/reel links, `#hashtags` or `/explore/locations/` links | `["natgeo", "https://www.instagram.com/reel/DhDaORLA6g9/"]` |
| `hashtags` | Hashtags to scrape (with or without `#`, up to ~110 posts each) | `["coffee", "skincare"]` |
| `searchQueries` | Search public Reels by keyword without logging in | `["skincare routine", "coffee recipe"]` |
| `locations` | Instagram location IDs or `/explore/locations/...` URLs | `["103912118089363"]` |
| `hashtagMediaType` | `"all"` (posts & reels) or `"reels"` (reels only) | `"reels"` |
| `locationSort` | `"recent"` or `"ranked"` for location feeds | `"recent"` |
| `datePosted` | Optional server-side window for hashtags & reel search (`last-week`, `last-month`, `last-year`) | `"last-month"` |
| `resultsLimit` | Max posts per source (1–2,000) | `50` |
| `includeTranscript` | Transcribe spoken Reels/videos with timestamps ($6.50/1K spoken reels; $0 for photos/silent) | `true` |
| `includeProfile` | Emit one `rowType: "profile"` row per profile with followers & `engagementRate` ($3.00/1K profiles) | `true` |
| `onlyPostsNewerThan` | Date (`2026-11-01`) or relative period (`24 hours`, `7 days`, `3 months`) | `"7 days"` |
| `onlyNew` / `monitorName` | Only posts not seen in earlier runs with the same monitor name | `true` / `"competitors"` |

## Use cases

- **UGC & hook research:** pull top Reels for a hashtag or keyword with `includeTranscript: true` to extract spoken hooks into a spreadsheet or LLM.
- **Influencer vetting:** pass creator handles with `includeProfile: true` to get `followersCount`, `isProfessional`, `hasWhatsAppLink` and calculated `engagementRate` in one call.
- **Local venue & event discovery:** pass Instagram `locations` IDs to collect recent public posts tagged at a venue or neighborhood.
- **Competitor content tracking:** schedule daily runs with `onlyNew: true` to capture only newly published competitor posts.

## FAQ

**Do I need Instagram cookies or a burner account?** No. All 5 modes (profiles, single posts/reels, hashtags, keyword
reel search and location pages) work on public Instagram data with zero login.

**Am I charged for transcribing photos or silent reels?** No. `includeTranscript` only charges when a reel or video
returns spoken text. Photos, carousels and music-only/silent reels cost $0 for the transcript add-on.

**Can I migrate from `apify/instagram-scraper` or `apify/instagram-post-scraper`?** Yes — `username`, `directUrls`,
`resultsLimit` and `onlyPostsNewerThan` work out of the box. See the
[migration guide](https://ivanmiskicc.github.io/switch-from-apify-instagram-scraper.html).

## Links

- [Instagram Posts Scraper API on Apify](https://apify.com/miskic/instagram-posts-scraper)
- [Migration guide from Apify Instagram Scraper](https://ivanmiskicc.github.io/switch-from-apify-instagram-scraper.html)
- [Google Maps Scraper examples](https://github.com/ivanmiskicc/google-maps-scraper-examples)
- [Amazon Reviews Scraper examples](https://github.com/ivanmiskicc/amazon-reviews-scraper-examples)
- [Reddit Scraper examples](https://github.com/ivanmiskicc/reddit-scraper-examples)
- [All scrapers & docs](https://ivanmiskicc.github.io)

MIT licensed examples. Questions: open an issue.
