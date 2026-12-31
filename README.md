# The Year I Shipped Into the Void

Hasan's 2026 archive: a static, single-page record of a year of games, videos, testnet chores and setbacks. Made for the DEV New Year Challenge, "Build Your 2026 Archive".

## Run it

Open `index.html` in a browser. There is no build step and nothing to install.

The Solana section needs a network connection and may fail when the page is opened from disk (`file://`). To serve it locally instead:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Host it on GitHub Pages

1. Push these files to the root of a repository.
2. In Settings → Pages, choose "Deploy from a branch", then your branch and `/ (root)`.

All paths are relative, so it works from a project subpath.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and static copy |
| `style.css` | Design tokens (top of file) and all styles |
| `app.js` | Dot field, counters, timeline, scoreboard, Solana reads, card flips |
| `data.js` | Timeline, scoreboard, capsule text and the Solana endpoint |
| `capsule-gemini.txt` | The original Gemini output |
| `ARTICLE.md` | Draft DEV post |

Plain HTML, CSS and JavaScript with no dependencies. Gloock, Newsreader and Spline Sans Mono load from Google Fonts, with system fallbacks if they can't.

## Where the numbers come from

They are Hasan's own records of make.fun results, YouTube and Facebook analytics, and payouts, as of 31 December 2026. Percentages on the scoreboard are calculated from rank and field size. TILT SHEET was still being judged, so it is marked as provisional.

## Solana

The section shows live figures from Solana devnet, the public test network, because that is the kind of public test network my year of testnet grinds ran on. They are not mainnet figures.

When the section comes near the viewport, the browser sends three JSON-RPC requests to `https://api.devnet.solana.com`:

| Method | Used for |
| --- | --- |
| `getSlot` | Current finalized slot |
| `getRecentPerformanceSamples` | Transactions per second: total transactions divided by total sample seconds, over 10 samples |
| `getEpochInfo` | Epoch number and progress |

It is read-only: no wallet connection, no signing, no addresses. Each request can fail on its own, and the section then says what went wrong and offers a retry.

The public devnet endpoint is rate-limited and may refuse some requests. The public mainnet endpoint (`https://api.mainnet-beta.solana.com`) is not a drop-in replacement: it returns HTTP 403 to requests sent from a browser. To use a different endpoint, change `solana.endpoint` in `data.js`, and if it is not devnet, update the network name in `index.html` and `app.js` too. Don't put a private API key there, because the file is public.

## Google AI

The six captions in the time capsule were generated once, at build time, with `gemini-3.1-flash-lite` through the Google AI Studio API. They are shown word for word next to the real record, including where the two disagree. The site makes no AI calls and contains no API key.

## Privacy

No analytics, cookies or storage. Visitors' browsers do contact Google Fonts and the Solana endpoint.
