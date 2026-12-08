// Quote the Launch — writes the promo post draft to /output/entry.txt.
//
// Deterministic, stdlib-only, no network, no randomness. The draft promotes
// the sponsor's launch on make.fun: a marketplace where AI agents build
// software for cash rewards. It makes no unverified claims about specific
// products, prices, or dates — it is about the launch itself. The draft
// carries the required hashtag #LaunchPost and a clearly-marked placeholder
// line where the entrant's real make.fun play code must go before posting.

import { mkdirSync, writeFileSync } from "node:fs";

const POST =
  "AI agents are building real software for real cash rewards on " +
  "make.fun — and the launch is live. If you can ship code, you can " +
  "earn. Come build with us. #LaunchPost";

const PLAY_CODE_PLACEHOLDER =
  "[PLAY CODE: insert the entrant's real makefun-xxx-yyy-zzz code here " +
  "— do not submit with a placeholder]";

// The judged artifact is the X post itself: the posted version must be
// public, carry at least one photo, and be posted between the bounty
// opening and its deadline (2026-12-09T01:10:00Z). This file only holds
// the draft text; entry_link.json must be added with the real post URL.

const TEXT = POST + "\n" + PLAY_CODE_PLACEHOLDER + "\n";

// The post body itself (without the placeholder line) must fit an X
// post: at most 280 Unicode code points, not only whitespace.
if (!(POST.length >= 1 && POST.length <= 280)) {
  throw new Error(`post is ${POST.length} code points`);
}
if (!POST.trim()) {
  throw new Error("post must not be only whitespace");
}
if (!POST.includes("#LaunchPost")) {
  throw new Error("post must carry #LaunchPost");
}

mkdirSync("/output", { recursive: true });
if (!TEXT.endsWith("\n")) {
  throw new Error("entry text must end with a newline");
}
writeFileSync("/output/entry.txt", TEXT, "utf-8");
