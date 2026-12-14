# News Consolidated

Open-source Indian equity-market news intelligence service for Telegram, deployed on Cloudflare Workers.

## Product goals

- Compact, glanceable Telegram alerts with a headline, impact label, category, two-sentence source-based core explanation, key figures when explicitly present, dynamically identified stock symbols, timestamp, publisher and a clickable original-source link.
- Nifty 500 constituent-company coverage, alongside broad Indian economic, policy, regulatory, geopolitical and official NSE/BSE corporate announcements.
- One-minute scheduled polling, with the important caveat that upstream publishers and feeds control when stories become available.
- Duplicate suppression using Cloudflare KV, including normalized headline matching across providers.

## Current collection sources

- Official NSE corporate-announcement RSS feed.
- BSE corporate-announcement RSS feed.
- Google News RSS topic searches for Indian equities, company developments and economy/policy.
- CNBC-TV18 Markets and Business RSS.
- Zerodha Pulse RSS, a multi-publisher Indian business and market-news aggregator.
- Moneycontrol Markets RSS.
- Economic Times RSS: Stocks & Markets, Economy, Industry, and Banking/Finance.
- Business Standard RSS: Markets and Companies.
- India Today Economy RSS.
- The Hindu RSS: Business, Economy, and Markets.
- Google News discovery feed for Times Now coverage (domain-filtered; not a direct Times Now RSS feed).
- RBI official press-release and notification RSS.
- SEBI official press releases, circulars and orders RSS.
- Press Information Bureau (PIB) Government of India press-release RSS.
- Google News macro feeds for GDP, inflation, industrial production, PMI, fiscal/trade deficits, forex reserves, GST, employment, borrowing, crude, rupee, bonds, monsoon, FDI/FII and geopolitical/trade risks.
- The official NSE Nifty 500 constituent CSV, refreshed every seven days and cached for resilience.
- GDELT's public news discovery API.
- Marketaux global financial-news API, restricted to the free tier: one request per hour, an internal cap of 24 requests per UTC day (below the published 25/day allowance), and no more than 3 articles per request. The hourly query rotates across six India-focused topics (equities, results, corporate actions, deals, regulation/policy, and macro) with a three-hour overlap; India-linked entities and English-language stories are required.
- Drishti Indian-market news and corporate announcements, using the free Sandbox only. News is polled every 2 hours (1 credit per populated page); selected important announcement categories are polled every 6 hours (up to 4 summary rows, 1 credit per returned row). An internal 28-credit/day budget and 100-credit reserve protect the one-time 1,000 trial-credit balance. Account usage is checked periodically through Drishti's non-billable account endpoint. No paid WebSocket streams are used.

The official NSE RSS directory documents feeds for announcements, annual reports, board meetings, corporate actions, financial results, insider trading, shareholding patterns, circulars and other corporate disclosures: https://www.nseindia.com/static/rss-feed

SEBI also provides a corporate-filings directory linking to NSE and BSE filing categories: https://www.sebi.gov.in/curation/corporate_filings.html

## Equity-symbol matching

The Worker refreshes the official NSE Nifty 500 constituent list from `https://archives.nseindia.com/content/indices/ind_nifty500list.csv` and intersects it with the NSE equity master. Company-name and symbol matching, Upstox instrument requests, and any live-stream ticker subscriptions are restricted to this Nifty 500 universe. Starter aliases are accepted only when the symbol is in the current Nifty 500 master. Market-wide macro/regulatory headlines may still be delivered when they affect the Indian market. The constituent list is cached for seven days; if NSE is temporarily unavailable, the last valid cached list is used.

## Alert design and accuracy

- Core explanations are derived from feed-provided summaries. When a publisher provides no usable summary, the alert falls back to the headline; it does not invent missing details.
- Numerical figures are extracted from the headline/summary when recognisable. They are not independently verified against the underlying filing in this release.
- Sentiment and impact are transparent keyword heuristics, not a predictive model or investment recommendation. They can be wrong, particularly for context-dependent events, rumours and indirect effects.
- A stock appearing in an alert means it was identified in the source text; it does not mean the stock price will move in that direction.
- Each alert links to the publisher's original report or exchange disclosure. This release does not host a separate article-by-article research page.
- Telegram alerts are headed **INDIAN STOCK NEWS MARKET**, not the internal project name. Major Indian economic developments can be sent even when no direct Nifty 500 constituent is identified; they are labelled as economy updates rather than attributed to a stock.
- Every alert shows the source timestamp and the time our collector first detected that source item.
- The Worker caps delivery at 18 alerts per scheduled run to reduce bursts and Telegram flooding. Unsent eligible items may be picked up in a later run if still present in source feeds.

## Deploy

1. Create a Cloudflare account and a KV namespace named `NEWS_SENT`.
2. Configure GitHub repository secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`; optionally add `ADMIN_KEY`; add `MARKETAUX_API_TOKEN` to enable Marketaux free-tier collection and `DRISHTI_API_KEY` to enable Drishti Sandbox collection.
3. Add the Telegram bot as an administrator of the destination public channel with permission to post.
4. Push to `main`; GitHub Actions creates/reuses the KV namespace, deploys the Worker and synchronises runtime secrets.
5. Check the Worker `/health` endpoint. If `ADMIN_KEY` is configured, a protected POST to `/run` triggers a manual collection run.

The repository workflow handles KV namespace provisioning. Do not commit tokens, private chat IDs, API keys or other secrets.

## Operational limitations

- A one-minute cron schedule is a polling target, not a guarantee of real-time delivery. Feed refresh intervals, publisher publication time, caching, network latency and Cloudflare scheduling affect arrival time.
- Free-tier quotas and execution limits can change. Monitor Cloudflare usage, failed feed logs, KV operations and Telegram rate limits as readership and source volume grow.
- The current explanation and sentiment pipeline is rules-based. High-confidence numerical extraction, full filing/PDF parsing, source cross-checking, story clustering, corrections tracking, personalised subscriptions and a public detailed-story page remain future development work.
- Do not treat the alerts as investment advice or as a substitute for the original filing/report.
- Respect publisher terms, access restrictions and attribution requirements. The service links to sources and does not republish full articles.
- Economic Times and Livemint RSS feeds are not included in public-channel distribution because their published RSS terms restrict use to personal, non-commercial reading unless separate permission/licensing is obtained.

## WhatsApp

WhatsApp is not included in this Telegram-first release. Official WhatsApp Business Platform distribution has separate setup and messaging rules/charges. Telegram remains the initial public channel.

## License

MIT. See LICENSE.

## Real-time delivery

- A Durable Object maintains a persistent outbound MarketNewsAPI WebSocket connection when the account's `/v1/usage` endpoint confirms a Pro plan with WebSocket access.
- If a paid WebSocket entitlement is ever present, ticker subscriptions are restricted to the Nifty 500 constituent master, plus India-market keywords and press-release/legal channels (maximum 200 channels).
- Live article messages pass through the same symbol-matching, headline/URL deduplication, impact classification and Telegram formatting pipeline.
- The free MarketNewsAPI plan has a 15-minute delay and does not allow WebSocket. The Worker detects this and reports `delayed_plan_only`; it will not falsely claim real-time operation.
- The Durable Object checks/reconnects on a one-minute alarm. Cloudflare outbound connections keep a Durable Object active for up to 15 minutes per pending operation; periodic alarms re-check the connection. This is best-effort infrastructure, not an SLA.
- The existing one-minute RSS/Upstox/GDELT collection remains a fallback. Provider publication/ingestion latency still applies.

MarketNewsAPI documentation: https://marketnewsapi.com/docs/websocket and https://marketnewsapi.com/docs/usage. Cloudflare Durable Objects: https://developers.cloudflare.com/durable-objects/concepts/durable-object-lifecycle/.


## Zero-cost operating mode (December 2026)

The Worker stays on Cloudflare's Free plan and does not activate any paid trial or subscription.

- Scheduled ingestion runs every minute. This is polling, not a guarantee that every publisher publishes or exposes a story immediately.
- MarketNewsAPI Free is now used as a REST fallback: one request every 30 minutes, rotating through 24 India-market keywords (India, NSE, BSE, Nifty, Sensex, RBI, SEBI, rupee, IPOs, results, corporate actions and deal terms), up to 48 requests/day, leaving two of its 50 daily requests in reserve. Results are filtered against the NSE/BSE master and relevance rules. Its headlines are delayed by 15 minutes; the Worker reports the provider's `meta.delayed_minutes` when supplied.
- MarketNewsAPI WebSocket remains dormant on Free because the account reports `websocket.allowed=false`. The Durable Object checks plan eligibility every five minutes rather than every minute; it connects only if the account itself later has WebSocket entitlement.
- Drishti Sandbox is a one-time credit pool, not a renewable daily free quota. The collector is capped at 10 estimated credits/day (news every four hours, up to two announcement summaries every twelve hours) to stretch the remaining free balance. Existing Upstox, Marketaux, Drishti, RSS, GDELT, NSE and BSE collection remains the fallback mix. Provider-specific quotas and source publication delays still apply.
- Each successful ingestion run records `durationMs`, raw item count, source counts, eligible items, alerts sent, duplicates/filtered items and delivery failures in `/health` under `lastRun`.
- A per-source first-observed timestamp is retained for up to seven days. `/health` reports source-timestamp-to-first-detection samples and Upstox batch freshness/coverage. For GDELT, the timestamp is GDELT's own indexed time, not the publisher's original publication time. First detection is when our poller first saw an article; it is not proof of the exact moment the provider first made it available.
- For approximately 500 Nifty 500 constituents, Upstox needs about 17 batches at 30 instruments per request. The collector requests up to 10 batches each minute, giving a calculated full-universe scan pass of about two minutes when scheduled runs complete and all requests succeed. This is only our polling-coverage calculation, not a guarantee of provider ingestion or Telegram delivery within two minutes.
- Deployment runs an eight-request health latency benchmark. It measures the public health endpoint, not the end-to-end age of a news story.

Free-tier constraints: the scheduled Worker is only a lightweight dispatcher (Workers Free has a 10 ms CPU budget); the ingestion itself runs inside a SQLite-backed Durable Object, whose default CPU allowance is 30 seconds per request. The Durable Object Free allowance includes 100,000 requests/day, 13,000 GB-seconds/day, 100,000 rows written/day and 5 GB total SQLite storage. Workers KV Free allows 100,000 reads/day and 1,000 writes/day. The coordinator keeps per-minute cursor/run state and 30-day reporting in Durable Object storage, while KV is reserved for provider quota markers, sent-story deduplication and a three-minute health snapshot. Actual usage depends on news volume and alert frequency; monitor the Cloudflare usage dashboard. The system also respects the six simultaneous outbound-connection limit and 50 subrequests per Worker invocation. See [Workers limits](https://developers.cloudflare.com/workers/platform/limits/), [KV limits](https://developers.cloudflare.com/kv/platform/limits/), [Durable Objects limits](https://developers.cloudflare.com/durable-objects/platform/limits/) and [Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/).

**Latency truth:** the one-minute schedule is our polling interval. The MarketNewsAPI Free source itself is delayed 15 minutes, and other providers have their own ingestion/publishing delays. No-cost mode cannot promise real-time or zero-delay alerts.


## Ingestion reliability and observability

The Durable Object now acts as a single-flight ingestion coordinator. Every minute's scheduled event is routed through the same object; if a prior cycle is still running, a concurrent trigger receives a busy response rather than starting another copy. Protected manual runs use the same coordinator.

Outbound provider requests are bounded: four RSS feeds at a time plus GDELT and the sequential NSE/BSE master refresh, and up to three Upstox batches at a time. This is designed to stay within the Free plan's six simultaneous outgoing connections per invocation and 50 subrequests per invocation.

Each run now records:
- Counts by source, including RSS publishers, GDELT, Upstox, Marketaux, Drishti and MarketNewsAPI.
- Newest, median and oldest available publication age in minutes.
- Total raw items, items considered, eligible alerts, sent alerts, deduplication skips, relevance-filter skips, unprocessed items and Telegram delivery failures.
- End-to-end wall-clock duration and provider request/response counts.

The deployment workflow validates JavaScript syntax, deploys, checks the public health endpoint, benchmarks eight health requests, and tests report/archive/company routes. It performs a protected manual ingestion smoke test and checks provider/alert metrics; if no `ADMIN_KEY` is configured, the workflow derives a stable internal token from the Cloudflare API token and stores only that derived token as a Cloudflare Worker secret. Cron scheduling is observed separately because Cloudflare says trigger changes can take up to 15 minutes to propagate, during which scheduled invocations may be missed.

These are ingestion and health checks, not a guarantee of exhaustive market-news coverage. Source counts and article age should be monitored over several trading sessions before treating alert completeness as proven.


## Rolling reports and alert archive

The coordinator stores compact daily rollups and the alerts actually delivered to Telegram in SQLite-backed Durable Object storage. The rolling retention window is 30 days.

- `GET /reports?days=7` — daily totals, run durations, source counts and top company symbols.
- `GET /stream-status` — live Durable Object/WebSocket eligibility and coordinator status.
- `GET /archive?date=YYYY-MM-DD&limit=50` — alerts sent on an India-local calendar date (Asia/Kolkata).
- `GET /company?symbol=INFY&days=30` — delivered alert history for a listed-company symbol.

This is an **alert archive**, not a complete copy of every article fetched or every NSE/BSE filing. A story is archived after successful Telegram delivery. Company mention totals are based on eligible, non-duplicate stories.

## Free-tier storage budget

The per-minute run cursor and latest run metrics are stored in the Durable Object rather than Workers KV. Telegram delivery is capped at 150 alerts per UTC day to bound deduplication writes within the free KV allowance. The public `/health` endpoint uses a three-minute KV snapshot so health checks do not queue behind a long-running ingestion cycle; `/stream-status` is the live coordinator status endpoint. Provider quota markers remain in KV and are only written when a provider slot is consumed or its credit estimate changes. Persistent duplicate checks are performed only after a story passes relevance filters. This avoids the previous design's unnecessary per-minute KV writes and repeated KV reads across every raw headline.

Cloudflare's published Free allowances are 100,000 KV reads/day and 1,000 KV writes/day; SQLite-backed Durable Objects include 100,000 requests/day and 100,000 rows written/day, with 5 GB account storage. These limits are monitored by keeping per-minute operational state in the coordinator and limiting KV writes to actual provider slots and delivered alerts. Actual use still depends on daily alert volume and provider activity.


### Publisher feed permissions

The collector now includes Economic Times, Business Standard, India Today and The Hindu RSS feeds, plus Google News discovery for Times Now coverage. Inclusion in the private bot's ingestion pipeline does not itself grant rights to redistribute publisher content publicly. The Economic Times and India Today RSS terms restrict use to personal/non-commercial use without permission; The Hindu Group also restricts public/commercial reuse. Business Standard's terms restrict automated collection and reuse without prior written consent. Times Now is currently represented through a Google News domain-filtered discovery feed, not a verified direct Times Now RSS endpoint. The operator is responsible for obtaining and maintaining any required permissions/licences before enabling public redistribution, and for complying with each publisher's attribution, linking, retention and access requirements. The Worker sends short alert summaries/headlines with a direct source link; it does not intentionally republish full articles.
