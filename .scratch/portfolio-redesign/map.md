# Portfolio redesign

## Observations

The homepage introduces a hands-on CTO. Full project evidence follows About and Experience. The sitemap covers one URL.

## Decisions so far

- [01-audience](issues/01-audience.md) — Prioritize founders, executives and potential business partners. Recruiters and prospective employers come second.
- [02-visual-direction](issues/02-visual-direction.md) — Combine refined minimalism with interaction. Use existing theme colors only. No additional CSS color variables. Minimize changes to existing values. Prefer current fonts. Opening composition remains open.
- [03-discovery](issues/03-discovery.md) — Prioritize personal identity and professional expertise in blockchain security and product and engineering leadership for Google and AI discovery.
- [04-public-evidence](issues/04-public-evidence.md) — Limit firsthand insights to a couple of Cyberscope products George co-authored or led. Specifics require confirmation.
- [05-maintenance](issues/05-maintenance.md) — Update on significant changes only. Exclude articles and future feature ideas.
- [06-products](issues/06-products.md) — Cyberscope owns both products. George co-authored [Cyberscan](https://www.cyberscope.io/cyberscan) with the previous CTO before widespread AI tooling. It aggregates project data and supports live token scans. The supplied CoinMarketCap screenshot shows a link to the [Origin Protocol profile](https://app.cyberscope.io/audits/ogn). George led the team behind [Cyberscan AI](https://www.cyberscope.io/cyberscan-ai), an early responsibility after promotion. Tool access requires sign-in. Describe contributions without implying ownership.
- [07-hierarchy](issues/07-hierarchy.md) — Hero → Selected work → Experience → About → Contact.
- [08-interaction](issues/08-interaction.md) — Use restrained hero motion, active navigation, interactive previews, expandable experience and control feedback. Support touch and reduced motion.
- [09-pages](issues/09-pages.md) — Create dedicated pages selectively when original material warrants them.
- [10-contact](issues/10-contact.md) — Email is primary. Keep work easy to explore and the CV accessible.
- [11-selection](issues/11-selection.md) — Feature Cyberscan first and Cyberscan AI second. Show uDegen, Volume Boost and Utopia compactly. Omit geovla.dev from featured work.
- [12-hero](issues/12-hero.md) — Keep the portrait and compact hero. Replace the claim about still writing code. George implements features with coding agents and reviews all team code.
- [13-preview](issues/13-preview.md) — Use Cyberscope-owned Coinscope instead of Origin Protocol for the guided preview. [Cyberscan](https://app.cyberscope.io/audits/coinscope) and [CoinMarketCap](https://coinmarketcap.com/currencies/coinscope/). Verify the audit link visually before depicting it.
- [14-contribution](issues/14-contribution.md) — Consolidate scattered project insights with a security focus. George implemented website information (DNS, Lighthouse, WHOIS), GitHub statistics, social metrics, the entire decentralization section (holders, burned supply distribution, token and LP lockers) and honeypot detection. Detection and lockers were hardest. George contributed to the technical integration with CoinMarketCap, not negotiations.
- [15-leadership](issues/15-leadership.md) — George initiated the technical architecture and development of Cyberscan AI, then coordinated engineering and delivery.

- [16-copy](issues/16-copy.md) — Use the timeless hero wording. Discuss coding agents in About.
- [17-scope](issues/17-scope.md) — Dedicated pages for Cyberscan and Cyberscan AI only.
- [18-visuals](issues/18-visuals.md) — Clean portrait, large product imagery and interactive previews within the existing theme.
- [19-confirmation](issues/19-confirmation.md) — Implementation approved.
- [20-homepage](issues/20-homepage.md) — Applied approved hierarchy, CV and email links, responsive portrait, section indicators and reduced-motion-aware transitions.
- [21-stories](issues/21-stories.md) — Shipped locally with Security, Supply, Token scan inputs and CoinMarketCap views. No live scan is submitted. Both product stories credit Cyberscope.
- [22-discovery](issues/22-discovery.md) — Added dedicated descriptions, canonical and social metadata, structured data, sitemap entries and machine-readable case study references.
- [23-verification](issues/23-verification.md) — Production build passed on retry with a Next.js security warning. Lint, typecheck and diff checks passed. Verified both themes, mobile navigation, keyboard walkthrough controls, experience expansion, canonical URLs, ownership markup and sitemap. Local homepage Lighthouse scores were 100 for performance, accessibility and SEO. These are lab results only.
