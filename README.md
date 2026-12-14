# News Consolidated

Open-source, minute-scheduled Indian stock-market news aggregator. Designed for public Telegram distribution, with no paid AI service required.

## What it does

- Runs on a Cloudflare Worker every minute (`* * * * *`).
- Collects market, corporate, policy and macroeconomic headlines from public RSS feeds.
- Filters for Indian market relevance and a starter watchlist of major listed companies.
- Applies transparent keyword-based sentiment and impact labels (not investment advice).
- Deduplicates article URLs using Cloudflare KV for 30 days.
- Sends matching headlines to a Telegram channel/group.

## Current source coverage

Google News RSS (India market, corporate events, RBI/SEBI policy), Business Standard Markets RSS and Moneycontrol Markets RSS. Feed availability and publisher terms may change. This is an aggregator of headlines and links, not a republisher of full articles.

## Deploy (free-tier design)

1. Create a Cloudflare account: https://dash.cloudflare.com/
2. In **Workers & Pages → KV**, create a namespace named `NEWS_SENT`.
3. Copy its namespace ID and replace `REPLACE_WITH_KV_NAMESPACE_ID` in `wrangler.toml`.
4. Install Wrangler locally: `npm install -g wrangler`, then `wrangler login`.
5. From this repository folder run: `wrangler deploy`.
6. Create a Telegram bot with @BotFather. Add it as an administrator to your public Telegram channel with permission to post.
7. In Cloudflare Worker → **Settings → Variables and Secrets**, add:
   - `TELEGRAM_BOT_TOKEN` (Secret)
   - `TELEGRAM_CHAT_ID` (channel ID, e.g. `@your_public_channel`)
   - `ADMIN_KEY` (Secret; long random value)
8. Visit the Worker URL + `/health`. It should return `ok: true`.
9. To test immediately, send POST to `/run` with header `Authorization: Bearer YOUR_ADMIN_KEY`.

Cron triggers use UTC and may take several minutes to propagate after deployment. The Worker is configured to run every minute.

## Important limitations

- A one-minute polling schedule is not a guarantee that every publisher updates within one minute. Publisher RSS update cadence, upstream caching and network delays determine when a story becomes visible.
- Free Cloudflare Workers has a 10 ms CPU budget per invocation and a 100,000 request/day allowance; monitor usage and feed behavior as public readership grows.
- The initial ticker dictionary is a starter watchlist, not a complete, verified Nifty 500 symbol master. Expand it with a maintained exchange-listed company master and aliases before claiming complete Nifty 500 coverage.
- Sentiment and impact labels are heuristic. They can misclassify context, sarcasm, rumours or forward-looking language. Always read the linked original source.
- No guarantee is made that all market-moving news is captured.
- Respect each publisher's terms, robots/access rules and attribution requirements. We link to sources and do not reproduce full articles.
- Do not commit bot tokens, chat IDs that are private, API keys or other secrets.

## WhatsApp

WhatsApp is not included in this free-first release. Automated public distribution through the official WhatsApp Business Platform requires a business setup and is subject to Meta's current messaging rules and charges; WhatsApp Channels do not offer a general public posting API equivalent to Telegram Bot API. Telegram is the initial public channel.

## License

MIT. See LICENSE.

<!-- Deployment refresh: redeploy Worker and synchronize configured runtime secrets. -->

<!-- [telegram-test] one-time end-to-end Telegram delivery verification -->
