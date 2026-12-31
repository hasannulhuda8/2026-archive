/* All content for the archive. Loaded as a classic script (not a module)
   so the page also works when opened straight from disk. */
window.ARCHIVE = {
  hero: { field: 7575, paid: 50, rank: 79 },

  solana: {
    endpoint: "https://api.devnet.solana.com",
    timeoutMs: 12000,
    samples: 10
  },

  categories: ["Games", "Video", "Garapan", "Setbacks"],

  /* status "live" = the contest had not closed when this was written */
  scoreboard: [
    { name: "MOON TOW FRESH", kind: "Open-world game", rank: 79, field: 7575, prize: "$0", status: "final" },
    { name: "THE FLOODING VAULT", kind: "Escape room", rank: 870, field: 11759, prize: "$0", status: "final" },
    { name: "TILT SHEET", kind: "3D curling game", rank: 1208, field: 5241, prize: "pending", status: "live" },
    { name: "MAGNET GP", kind: "Kart racer", rank: 1684, field: 5443, prize: "$0", status: "final" },
    { name: "tiny-checkers", kind: "Elo 963", rank: 14912, field: 20352, prize: "$0", status: "final" },
    { name: "nonogram-solver", kind: "Score 600", rank: 11531, field: 15226, prize: "$0", status: "final" }
  ],

  timeline: [
    {
      period: "2026, day not logged",
      note: "These have no exact date on record, so I haven't guessed one.",
      items: [
        {
          cat: "Games", date: "2026", title: "THE FLOODING VAULT", line: "An escape room. Final #870 of 11,759.",
          body: ["A finish inside the top tenth of the field, and still nowhere near money."],
          facts: [["Final", "#870 of 11,759"], ["Prize", "$0"]]
        },
        {
          cat: "Games", date: "2026", title: "MAGNET GP", line: "A kart racer. Final #1,684 of 5,443.",
          body: ["Roughly the top third. Not last, not paid."],
          facts: [["Final", "#1,684 of 5,443"], ["Prize", "$0"]]
        },
        {
          cat: "Games", date: "2026", title: "tiny-checkers and nonogram-solver", line: "Two small entries, two large humblings.",
          body: ["Both landed in the bottom third of the field. They stay on the scoreboard because leaving them off would make the other bars dishonest."],
          facts: [["tiny-checkers", "#14,912 of 20,352, Elo 963, $0"], ["nonogram-solver", "#11,531 of 15,226, score 600, $0"]]
        },
        {
          cat: "Garapan", date: "All year", title: "Testnets, faucets and vaults", line: "The second job that mostly pays in patience.",
          body: ["Garapan is Indonesian crypto slang for the chores you do hoping for an airdrop: trade on a testnet, claim from a faucet, open a vault, repeat."],
          facts: [["Blink testnet", "Trading every 6 hours"], ["My Age", "Vault claims"], ["Faucets", "Claims, all year"]]
        },
        {
          cat: "Garapan", date: "Pending", title: "MEXC and AirdropBuzz entries", line: "Submitted. Results due January 2027.",
          body: ["Next year's problem, or next year's first good line. Nothing is counted here until it pays."],
          facts: [["Status", "Results pending, January 2027"]]
        }
      ]
    },
    {
      period: "December 2026",
      note: "",
      items: [
        {
          cat: "Setbacks", date: "18 Dec", title: "All three X accounts suspended", line: "Checked again. Still gone.",
          body: ["18 December is the last day I verified it, not the day it happened. Whatever else I shipped this month, I could not announce it there."],
          facts: [["Suspended", "3 of 3 accounts"], ["Last verified", "18 Dec 2026"]]
        },
        {
          cat: "Setbacks", date: "24 Dec", title: "A borrowed week of Claude Pro", line: "Guest pass claimed, clock started.",
          body: ["A gift with an expiry date. The trial ends on New Year's Eve, a few hours before the year does."],
          facts: [["Claimed", "24 Dec 2026"], ["Trial ends", "31 Dec 2026, 19:25 WIB"]]
        },
        {
          cat: "Garapan", date: "25 Dec", title: "Gate Square paid 3 USDT", line: "A garapan that actually arrived.",
          body: ["Posting on Gate Square paid out on Christmas Day. It equals everything make.fun has paid me so far."],
          facts: [["Received", "+3 USDT"]]
        },
        {
          cat: "Video", date: "26 Dec", title: "Dark Fable Lab opens on YouTube", line: "Dark fables as Shorts, aiming for three a day.",
          body: ["The people who find these Shorts tend to watch them. They just don't subscribe: 99.5% of the audience are not subscribers."],
          facts: [["Upload target", "07:00, 14:00 and 21:00 WIB"], ["Mole Short", "1,319 views; 52.2% stayed to watch; 71.8% average percentage viewed"], ["Spider Short", "90.3% average percentage viewed"], ["Audience", "90.2% Indonesia, 99.5% non-subscribers"]]
        },
        {
          cat: "Games", date: "27 Dec", title: "MOON TOW FRESH finishes 79th", line: "Best result of the year. 29 places from the money.",
          body: ["An open-world game, and the closest I got. The blind rounds went 480, 247, then back to 325, before the final put it at 79. Fifty entries were paid. The cutoff was around 742k; I had 722,899."],
          facts: [["Final", "#79 of 7,575"], ["Blind rounds", "480 → 247 → 325 → final 79"], ["Score", "722,899 (paid cutoff about 742k)"], ["Prize", "$0"]]
        },
        {
          cat: "Games", date: "29 Dec", title: "TILT SHEET goes in", line: "3D curling. Still being judged.",
          body: ["The first blind round put it at #1,208. A better version is ready and has not been resubmitted yet, because the rule is to verify first."],
          facts: [["Blind round 1", "#1,208 of 5,241"], ["Score", "588,374"], ["Deadline", "5 Jan 2027"]]
        },
        {
          cat: "Video", date: "29 Dec", title: "“This Coconut Isn't a Nut?!”", line: "Fakta LadangMu, farm facts in English, on Facebook Reels.",
          body: ["The Reels keep stalling in the first pool of viewers. The numbers say why: 58% of viewers are gone in the first three seconds. So the hook was rebuilt around one big, strange, moving object."],
          facts: [["Views per Reel", "Stuck around 238 to 459"], ["Lost in first 3 seconds", "58%"]]
        },
        {
          cat: "Video", date: "30 Dec", title: "“2 MELONS = $36,500?!”", line: "The Yubari melon Reel, one day after the coconut.",
          body: ["Farm facts, with a price tag. The melons in the hook are worth considerably more than my year."],
          facts: [["Channel", "Fakta LadangMu"], ["Hook", "2 MELONS = $36,500?!"]]
        },
        {
          cat: "Setbacks", date: "30 Dec", title: "vidIQ installed, vidIQ unusable", line: "The plugin is in. The account is not.",
          body: ["It needs an account registration before it does anything, so for now it is a very tidy icon."],
          facts: [["Installed", "30 Dec 2026"], ["Blocked by", "Account registration"]]
        }
      ]
    }
  ],

  /* "gemini" lines are verbatim from capsule-gemini.txt, generated at build time. */
  capsule: [
    { ledger: "MOON TOW FRESH: #79 of 7,575. Paid places: 50. Prize: $0.",
      gemini: "Built games for make.fun, landed #79 out of thousands, and walked away with zero dollars but a whole lot of code." },
    { ledger: "Reels: about 238 to 459 views. Mole Short: 1,319. For the record, I have not stopped checking the metrics.",
      gemini: "The farm-facts Reels and dark-fable Shorts are still out there, haunting the algorithm long after I stopped checking the metrics." },
    { ledger: "Blink testnet trades every 6 hours. Vault claims. Faucets. One payout from Gate Square: +3 USDT.",
      gemini: "Grinded testnets and hunted airdrops like a second job, chasing digital promises that mostly turned into expensive lessons in patience." },
    { ledger: "X accounts: 3. Suspended: 3. Last verified 18 December.",
      gemini: "Three X accounts suspended, three distinct identities vaporized by the machine, leaving only this archive of my stubborn persistence." },
    { ledger: "Dark Fable Lab audience: 90.2% Indonesia, 99.5% not subscribed.",
      gemini: "Being an indie builder in Indonesia means shipping into the void and hoping the internet gods recognize the effort eventually." },
    { ledger: "Correction to the other side: make.fun has paid out $3, and the Reels and Shorts are still up.",
      gemini: "This is the wreckage of 2026: zero prize money, zero social media presence, but at least the games still technically compile." }
  ]
};
