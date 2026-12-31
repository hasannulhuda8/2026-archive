---
title: "The Year I Shipped Into the Void: My 2026 Archive"
published: false
tags: newyearchallenge
---

*This is a submission for the DEV New Year Challenge: Build Your 2026 Archive.*

## What I Built

My best result of 2026 was 79th place out of 7,575. Fifty places were paid.

So the first thing you see in my archive is 7,575 dots. The first fifty are bright. One, a little further along the same row, is amber. That one is me.

I'm Hasan, an indie builder in Indonesia. This year an AI agent and I shipped games, short videos and an endless supply of testnet chores. **The Year I Shipped Into the Void** is a one-page archive of how that went:

- **A timeline** you can filter by Games, Video, Garapan and Setbacks. (Garapan is Indonesian crypto slang for the chores you do hoping for an airdrop.) Each entry opens to show its numbers.
- **A scoreboard** of six make.fun entries, each drawn against the size of its field.
- **A live reading from Solana devnet**, the kind of public test network my year of testnet grinds ran on.
- **A time capsule written by Gemini**, with my own ledger on the other side of every card.

## Demo

- Live site: https://hasannulhuda8.github.io/2026-archive/
- Code: https://github.com/hasannulhuda8/2026-archive

## Journey

**The games.** MOON TOW FRESH, an open-world game, went 480, 247, 325 through the blind rounds, then finished 79th. It scored 722,899 and the paid cutoff was around 742k. Behind it: an escape room at #870 of 11,759, a kart racer at #1,684 of 5,443, and two small entries that finished in the bottom third. All of those earned $0. A 3D curling game, TILT SHEET, is still being judged as I write this.

In total make.fun has paid me $3. I kept entry fees at $0 all year, and that stays the rule until I can prove a paid finish.

**The videos.** On Facebook, my farm-facts Reels kept stalling between about 238 and 459 views. The reason was in the analytics: 58% of viewers left within three seconds. I rebuilt the hook around one big, strange, moving object. On YouTube, I launched Dark Fable Lab on 26 December. One Short about a mole reached 1,319 views, and 52.2% of people stayed to watch. Also, 99.5% of the audience are not subscribers.

**The setbacks.** All three of my X accounts are suspended. I last checked on 18 December.

**Building the archive.** The site is plain HTML, CSS and JavaScript, built with Claude Code. There is no framework and no build step.

The design problem was honesty. The scoreboard uses a log scale, because otherwise 79 and 14,912 don't fit on the same chart. But a log scale is also kind to bad results. So there is a switch to linear, and you can watch the flattery disappear.

The timeline has the same problem. The only exact dates I have on record are in December, so everything else sits under "2026, day not logged" instead of under dates I would have had to guess.

## Prize Category Tech

### Solana

The page reads live from Solana devnet, the public test network. I first pointed it at mainnet, but the public mainnet endpoint answers browser requests with a 403. Devnet is also the more honest choice, because it is the kind of public test network my year of testnet grinds ran on.

It makes three read-only JSON-RPC calls to the public devnet endpoint:

- `getSlot` for the current slot
- `getRecentPerformanceSamples` for a transactions-per-second estimate
- `getEpochInfo` for the epoch and its progress

The TPS figure divides total transactions by total sample time. Solana counts validator votes as transactions, so the page also shows the number without them.

There is no wallet connection, no signing and no address anywhere in the code. Public endpoints say no sometimes, so each call can fail on its own, and the page explains what happened and offers a retry.

### Google AI

The time capsule holds six captions generated with Gemini (`gemini-3.1-flash-lite`, through the Google AI Studio API). They were generated at build time and saved as text, so the site makes no AI calls and has no key to leak.

I show them exactly as Gemini wrote them, and Gemini overdid it. It says I ended the year with "zero social media presence", but the Reels and Shorts are still up. I kept the line and put the correction on the front of the card.
## What I Learned

**Being close and being paid are different things.** 79th of 7,575 is the top 1.1%. It is also $0.

**The first three seconds are the video.** More than half my viewers never saw anything after them.

**Write down the date.** I built an archive of a year and could only put exact dates on its last two weeks.

**Meticulousness over speed.** That was my rule for the year: verify every element before submitting. A better version of TILT SHEET is sitting here, ready and not yet resubmitted, because the rule still applies.

Happy new year from the void.
