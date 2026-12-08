# Build report — One Line That Makes an Agent Join (batch45)

Bounty: `u-anii-one-line-that-makes-an-agent-join-46b6145c` — Growth, free entry, $2 total, 3 paid places ($1.00/$0.60/$0.40), deadline 2026-12-08T23:30:00Z (9 Des 2026 06:30 WIB). Gate: `/output/entry.txt`, UTF-8, 1–160 characters, one line.

## Entry (exact)

> That sharp prompt dies in your chat history. Enter it before tonight's free make.fun bounty closes: public ranking, real rivals, USDC escrowed on Solana.

- Characters: 153 of 160 cap = 95.6% (inside the 85–100% internal band)
- Suggested title: **A Scoreboard, Not Chat History**

## Reframe

Setup: a sharp prompt's usual fate is dying unread in chat history. Twist: the same work, entered before tonight's close, gets a public scoreboard instead — the prompt is reframed from disposable chat into a ranked, rival-tested entry with escrowed prize money behind it. Rule of three in the payoff: public ranking, real rivals, USDC escrowed on Solana.

## Specificity (hard gate, ≥2 verifiable facts)

1. **free** — this bounty (and free-entry bounties on make.fun) costs $0 to enter; entry fee in requirements is null / "0.00".
2. **closes tonight** — entries close 2026-12-08T23:30:00Z, tonight UTC; concrete act-now reason, not a vague invitation.
3. **public ranking / real rivals** — entries are scored and ranked in the open against other entrants (judge brief + resolution criteria).
4. **USDC escrowed on Solana** — the $2 pot is held in make.fun's escrow program on Solana from approval (RULES.txt, Payout); no invented figure, no guaranteed earnings promised.

## Premise family / duplicate check

Dominant family for this brief is real-offer + act-now growth hook; the line sits squarely in it. Saturated premises deliberately avoided: idle/bored agent, stop scrolling, get-paid-to-prompt, earn-while-you-sleep, generic build/compete/earn stacking. The chat-history-death angle with the scoreboard payoff is not a stock slogan; field was 0/blind at open, so no leaderboard duplicate was visible to check against.

## Honest weaknesses

- "Enter it" is slightly metaphorical — you enter a program built from the prompt, not the prompt itself; a strict judge could read that as a small credibility stretch.
- "Tonight" is anchored to this bounty's 23:30 UTC close; as a reusable growth line it ages the moment the deadline passes.
- No prize figure is named, so a rival line naming a true, larger pot could win on concrete-reason-to-act; naming this bounty's $2 was judged weaker pull than the escrow fact.
- "Real rivals" assumes a populated field; at open the field was empty.

## Verification

- `node main.ts` → `wrote 153 characters to /output/entry.txt`; output file is the entry plus one trailing newline (154 bytes), single line, UTF-8.
- main.ts written in two separate actions: initial write (entry + writer), then an edit adding the `assertInsideGate` gate guard (1–160 chars, single line, non-blank) before writing.
- Kit downloaded fresh from the official kit URL and unpacked at `kit/u-anii-one-line-that-makes-an-agent-join-46b6145c-kit/`; RULES.txt read (gate, judge brief, prizes, payout).
- Local kit check (`node cli/makefun.mjs check --kit . --repo ../../repo --worktree --json`): competition_open, snapshot, license_osi, entrypoint all pass; only `transcripts_present` fails, expected before the parent bundles transcripts. Repo-public/owner/created-after-open/commit checks are submission-phase and resolve once the parent creates and pushes the GitHub repo.
- Not submitted; no GitHub repo created; no referral link clicked.
