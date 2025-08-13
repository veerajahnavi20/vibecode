# UX Improvement Playbook (Web)

This playbook turns your prompts into concrete workflows and assets.

## 1) Identify drop-off points and improve retention

- Instrument
  - Add events: `view_page`, `click_nav_item`, `scroll_depth`, `view_product`, `add_to_cart`, `start_checkout`, `complete_purchase`, `search_submit`, `filter_apply`.
  - Capture page metadata (template, category, device, traffic source).
- Analyze weekly
  - Funnel: Home → Category → Product → Cart → Checkout → Purchase.
  - Break down by device, source, first-time vs returning.
  - Find steps with highest relative drop-off; inspect session replays.
- Interventions
  - High drop-off on category: add top filters, show bestsellers, reduce above-the-fold clutter, show 1–2 trust badges.
  - High drop-off on product: surface shipping/returns above fold, tighten images (1 hero + 4 gallery), collapse long details, add sticky Add-to-Cart.
  - Cart abandonment: show shipping estimator, save cart, guest checkout, reassure with payment badges and delivery dates.
- Guardrails
  - Set success metrics per step (e.g., product page CTR to add-to-cart +12%).
  - Run A/Bs for 2 weeks or 500 conversions minimum; stop on significance + practical uplift.

## 2) Page-level content hierarchy and navigation

- Fold test: ensure the primary CTA is visible without scrolling on common breakpoints.
- Headings: one `h1`, then `h2` sections; avoid heading jumps.
- Scannability: short paragraphs (max ~80 chars per line), bullet lists for benefits, clear verbs in CTAs.
- Navigation: keep top-level links to 5–7; group depth in a mega menu with descriptive group names.
- Progressive disclosure: collapse secondary info; keep friction minimal for task completion.

## 3) Personalization ideas (privacy-safe, low lift)

- Source-based
  - From Pinterest/IG: emphasize visuals, "Shop the look" bundles.
  - From search: pre-fill search bar with the query; show matching categories.
- Behavior-based
  - Returning user: "Welcome back" with last-viewed items and in-progress cart.
  - New user: show bestsellers + starter kits; delay promos until after first scroll.
- Context-based
  - Geo: show localized shipping times and currency; stock nearest warehouse first.
  - Time: evenings/weekends → promote family/kids crafts; weekdays → fast solo projects.

## 4) Example prompts to use with your AI assistant

- "Analyze the funnel Home → Category → Product → Cart → Purchase over the last 14 days. Break down by device and traffic source. Recommend the top 3 changes to improve add-to-cart rate."
- "For the product page `/kits/beginner-knitting`, identify content above the fold on mobile and suggest a simplified layout that prioritizes imagery and core details."
- "Identify segments with the highest cart abandonment. Suggest an email/SMS nudge sequence with copy variants and timing."
- "Suggest 3 personalization rules for new visitors from social traffic that do not require login or PII."

## 5) Success metrics

- Bounce rate ↓, time on page ↑, add-to-cart rate ↑, checkout completion ↑.
- Track per device; mobile uplift is usually highest ROI.

---

Use this playbook iteratively. Ship one change per week, measure, keep what works.