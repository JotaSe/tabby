# Project Brief — Tabby

> **Status:** Draft v1.0
> **Owner:** Javier (Solopreneur)
> **Last updated:** April 2026
> **Document type:** Strategic foundation — read this before the PRD

---

## 1. Executive Summary

**Tabby** is a self-service ordering platform for small bars and restaurants in Chile that replaces the traditional pen-and-paper waiter notebook. Customers scan a QR code at their table or at the bar, browse the menu, place orders, track preparation in real time, and split the bill fairly — all from their own phone, with zero app downloads.

The product is delivered as a Progressive Web App (PWA), adopted via a freemium model, and monetized through a low-cost monthly subscription. Unlike traditional POS systems (Toteat, Bsale, Defontana), Tabby does **not** compete on feature breadth or complete bar management. It competes on a single, sharper proposition: **the bar runs itself, the waiter only delivers.**

The MVP excludes online payments, electronic invoicing (boleta SII), and inventory — these are deferred to V2 to keep V1 lean and shippable in 11–13 weeks.

---

## 2. Problem Statement

### 2.1 The pain in the field

Small bars and restaurants in Chile (1–6 tables, 1–3 staff) operate on **pen-and-paper command tickets** because the existing software market does not serve them well:

- **Existing POS systems are too expensive.** Toteat, Bsale, and similar platforms charge CLP $40,000–$150,000/month plus hardware (tablet, printer, terminal), pricing out small operators whose monthly revenue is CLP $5–10M.
- **Existing POS systems are too complex.** Designed for full-service restaurants with kitchen + waitstaff + cashier flows. Setup takes hours or days. Onboarding a new waiter takes a full shift.
- **Hardware lock-in.** Most require dedicated tablets, kitchen printers, or terminals. Small bars don't want to invest CLP $500k+ in hardware before knowing if they'll like the software.
- **The pen-and-paper alternative leaks money.** Lost tickets, wrong orders, slow billing, no historical data, no understanding of which products are actually profitable, no record of who the loyal customers are.

### 2.2 Why this problem persists

The economics of selling enterprise-style software to a small bar are bad: high CAC, low ACV, high support cost. So the bottom of the market is unserved. Meanwhile, hardware costs have collapsed — every customer already owns a phone, every staff member already owns a phone. The infrastructure to bypass dedicated hardware is in everyone's pocket. The market is ready; the product is missing.

### 2.3 Why now

- Smartphone penetration in Chile exceeds 90% in urban areas.
- QR-code scanning became a universal behavior post-COVID.
- Chilean consumers under 45 have used QR menus at least once and find the pattern familiar.
- Web Push, PWAs, and Supabase-class backends make this buildable by a solo founder in 3 months — something that required a 10-person team five years ago.

---

## 3. Proposed Solution

### 3.1 Core idea in one sentence

Customers scan a QR, order from their phone, split the bill among themselves; staff only deliver and collect payment.

### 3.2 What Tabby is

- A multi-tenant PWA where each bar gets a workspace.
- Four role-based views, all in one web app:
  - **Customer view** — opened by scanning a QR; no login, no app download.
  - **Staff (waiter) view** — short-PIN login; manages active tabs and collects payment.
  - **Kitchen/bar view** — real-time queue of pending order items.
  - **Owner dashboard** — sales, products, staff, customer CRM.
- Persistent customer identity opt-in: at checkout, customers can save their WhatsApp + name. Next visit, they're recognized; the bar gets a basic CRM with visit count, total spent, favorite product, and segmentation (VIP / recurrent / at-risk / new).
- Coexistence with non-app customers: not every guest will scan; staff can always add items manually to any tab.

### 3.3 What Tabby is NOT (V1 scope discipline)

- Not a full POS. No cash drawer, no shift management, no register reconciliation.
- Not an inventory system. No stock tracking, no recipe-cost analysis, no purchase orders.
- Not a payment processor. No card-present integration, no online checkout. Payment is always handled in-person by the staff using whatever method the bar already uses.
- Not an electronic invoicing tool. The bar continues to issue boleta/factura through whatever they use today (or none at all). Tabby only records the sale internally.
- Not a reservations platform.
- Not a loyalty/rewards engine. CRM data is captured; rewards mechanics are V2.
- Not a native mobile app. PWA only — no Play Store, no App Store.

### 3.4 Why this approach wins

- **Lower friction for the bar:** zero hardware, zero training of customers, freemium tier means zero financial risk to try it.
- **Lower friction for the customer:** no app to install, identity is opt-in, ordering takes seconds.
- **Differentiated category:** competitors are POS systems; Tabby is a self-service ordering layer. Different conversation, different value proposition.
- **Built-in growth loop:** every customer who scans a QR sees Tabby branding (subtle) and may discover the product for their own bar.

---

## 4. Target Users

### 4.1 Primary: the small bar owner

**Profile**

- Owns or operates 1 location with 1–6 tables, possibly a bar counter.
- Monthly revenue: CLP $4M–$15M.
- Staff: 1–4 people total (often family or close team).
- Currently uses pen-and-paper, perhaps a basic notebook or Excel sheet for end-of-day totals.
- Tried (or rejected) traditional POS due to cost or complexity.
- Smartphone-native, comfortable with WhatsApp, Instagram, Mercado Pago.

**Goals**

- Reduce errors and lost orders.
- Understand which products actually sell.
- Know who the loyal customers are.
- Spend less time at the cashier and more time on hospitality.
- Avoid committing to expensive monthly software.

**Pains**

- "I pay my staff to walk back and forth between tables and the bar with paper tickets."
- "I don't know if Tuesdays are profitable or if I'm losing money."
- "I see the same faces every week but I don't know their names."
- "Other software wants CLP $80k/month and I haven't even decided if it works for me."

### 4.2 Primary: the customer (end consumer)

**Profile**

- 20–50 years old, urban Chile.
- Has scanned a QR menu before (post-COVID this is universal).
- Owns a smartphone with internet connection (mobile data or bar Wi-Fi).
- Goes to bars in groups of 2–6 people most often.

**Goals**

- Order without waiting for the waiter.
- See real prices and full menu before ordering.
- Split the bill fairly without the math-at-the-end argument.
- Get their order quickly.

**Pains**

- "The waiter takes forever to come to our table."
- "I never know how much my drink costs until the bill arrives."
- "Splitting the bill with friends is awkward."
- "I don't want to download another app."

### 4.3 Secondary: staff (waiters, bartenders)

- Mostly young (18–30), high turnover.
- Comfortable with mobile apps (TikTok, WhatsApp) but not with productivity software.
- Need a tool that's learnable in 10 minutes — not a training program.
- Concerned that automation may reduce tips → **Tabby must preserve and visualize tip handling clearly**, otherwise staff will resist adoption.

### 4.4 Anti-personas (NOT the target)

- Full-service restaurants with multi-course menus, sommelier service, complex modifiers.
- Chains with multiple locations (V1 is single-location only; multi-location is V2).
- Bars that already operate efficiently with an existing POS and are happy with it.
- Highly informal venues that don't issue any kind of receipt and operate fully cash-under-the-table — Tabby creates a digital paper trail they may not want.
- Customers older than ~55 who consistently reject digital interactions — the staff fallback (manual entry) covers them, but they're not the wedge.

---

## 5. Goals & Success Metrics

### 5.1 Business goals (12 months)

| Metric | Target | Why |
|---|---|---|
| Active bars (any plan) | 30 | Validates the model is reproducible beyond Cami's bar |
| Paid bars | 12 | Validates willingness to pay |
| Monthly Recurring Revenue | CLP $200,000 | Sustains hosting + minimal marketing budget |
| Free → Paid conversion | 25% | Measures whether the freemium tier creates real upgrade pressure |
| Logo churn (paid) | < 5% / month | Validates retention and product-market fit |

### 5.2 Product/usage goals (per active bar)

| Metric | Target | Why |
|---|---|---|
| Customer-app adoption rate | ≥ 40% of orders come from QR scans | Below this, the value prop collapses to "POS lite" |
| Median time from scan to first item added | < 60 seconds | Tests menu UX |
| Median time to take an order (waiter) | < 12 seconds | Beats pen-and-paper |
| Order error rate | < 2% (vs ~8% baseline) | Concrete value to the bar |
| Customer-identity capture rate | ≥ 30% of closed sub-accounts | Validates the CRM feature |
| Staff turnover impact (time to onboard new waiter) | < 15 minutes | Validates UX simplicity |

### 5.3 Validation goals (Phase 0, before development)

These come **before** any business or product metric:

- Run a low-fidelity validation at Cami's bar: paper QR codes pointing to a Google Form menu.
- ≥ 40% of tables scan the QR voluntarily.
- ≥ 60% of those who scan complete an order.
- Median age of scanners is captured (informs target segment).
- At least 3 specific UX frictions identified and documented from observation.

If these targets are not met, **the product premise is wrong** and we pivot before writing code.

### 5.4 Non-goals

- Becoming a full restaurant management platform.
- Reaching 1,000+ bars in Year 1 (unrealistic for a solo founder; quality over quantity).
- Multi-country expansion in Year 1.
- Integrations with delivery platforms (Rappi, Uber Eats, PedidosYa).

---

## 6. Scope

### 6.1 V1 (MVP) — In scope

**Customer-facing**
- QR scanning → no-login session
- Optional name/nickname per sub-account
- Browse menu (categories, products, photos, prices, modifiers, notes)
- Add to cart, send order
- Mark items as "shared with the table" or "for me"
- Real-time order status (sent → preparing → ready → served)
- Pickup number visible for bar items
- Web Push notifications for status changes
- View own sub-account total at any time
- Request own sub-account closure (call the waiter for payment)
- Optional persistent identity: save WhatsApp + name + marketing consent
- Recognized return: pre-fill name, see "favorite product"
- Right to be forgotten: self-service deletion

**Staff (waiter)**
- Short-PIN login
- Dashboard of active tabs (tables + bar + quick-sale + takeaway)
- Add items manually to any tab on behalf of customers who don't scan
- Mark items as served / cancelled
- Receive notifications for "table requesting bill"
- Process payment (cash / card-present / transfer / other) — record only
- Apply tips (suggested 10%, custom)
- Close sub-accounts and full orders
- Move tab between spots (bar ↔ table, merge tabs, split items into new tab)
- Add waiter-side label to a tab ("Polera roja")

**Kitchen/Bar**
- Unified live queue, filtered by destination (kitchen/bar)
- Mark items: preparing → ready → served
- Public pickup screen (read-only TV/tablet view) with pickup numbers + names

**Owner dashboard**
- Sales today / week / month
- Top products
- Staff ranking (sales, tips)
- Average prep time per destination
- % of orders via app vs staff-entered
- Customers CRM: list with stats, segmentation (VIP / recurrent / at-risk / new), WhatsApp deep-link
- Export sales and customers to CSV
- Menu management (categories, products, modifiers, availability toggle)
- Bar config (has bar? bar seats? accepts takeaway? customer-capture enabled?)
- Staff management (create waiter/kitchen accounts with PIN)
- QR generation: printable PDF with QR per table + bar spots

**System / platform**
- Multi-tenant with strict RLS on every table
- Real-time sync (Supabase Realtime)
- Offline mode for staff and customers (Service Worker + IndexedDB)
- Freemium counter (300 orders/month for free plan, then upgrade prompt)
- Privacy: terms of use, privacy notice template, marketing consent separate from identity consent, "forget me" flow
- Subscription billing via Mercado Pago (monthly auto-charge)

### 6.2 V2 — Out of scope (deferred)

- Online payment by customer
- Electronic invoicing (boleta/factura SII via OpenFactura or Haulmer)
- Multi-location support
- Inventory and stock tracking
- Loyalty / rewards / discounts
- WhatsApp campaigns from the dashboard (manual deep-link is sufficient in V1)
- OTP verification of WhatsApp numbers (per-bar opt-in)
- Cross-bar customer recognition
- Native mobile apps
- Reservations
- Delivery integrations
- Recipes / cost analysis
- Multi-language UI (Spanish only in V1)

### 6.3 V3+ — Vision (informational)

- Marketplace dynamics: a customer who knows Tabby from Bar A discovers it at Bar B
- Predictive demand and customer behavior alerts
- AI-assisted menu suggestions (price points, photo quality, descriptions)
- Native apps when justified by usage
- White-label for small chains

---

## 7. Technical Considerations

### 7.1 Stack

- **Frontend:** Next.js 15 (App Router), React Server Components, TypeScript, Tailwind CSS, shadcn/ui
- **PWA:** Service Worker (Workbox), IndexedDB (Dexie.js) for offline state, Web Push (VAPID)
- **Backend:** Supabase (PostgreSQL 15, Auth, Realtime, Edge Functions, Storage)
- **Hosting:** Vercel (frontend), Supabase Cloud (backend)
- **Payments (subscription):** Mercado Pago Subscriptions API
- **Observability:** PostHog (product analytics), Sentry (errors), Supabase logs
- **Phone validation:** libphonenumber-js
- **QR generation:** qrcode (Node) + react-pdf for printable sheet

### 7.2 Key architectural decisions

- **Multi-tenancy via `bar_id` + RLS.** Every domain table has `bar_id`. RLS enforces isolation. Customer access is via Edge Function gateway (validates `session_token`), not direct Supabase client.
- **Money stored as integer cents.** Even though CLP has no decimals, integer cents prevents float drift if we ever support multi-currency.
- **Snapshots over references for historical integrity.** `order_items.product_name_snapshot`, `order_items.unit_price_cents`, `order_items.shared_among` (snapshot of active sub-accounts at the moment of creation). Menu changes don't retroactively rewrite history.
- **Single PWA, four views.** No separate apps for staff. Reduces dev/test surface area and simplifies deploys.
- **Domain logic in English, UI strings in Spanish.** All schema, code, identifiers in English. UI copy isolated in i18n files. Future expansion to other Spanish-speaking countries is a copy-edit, not a refactor.

### 7.3 Non-functional requirements

- **Reliability:** offline mode is non-negotiable for staff. A network outage on a Saturday at 11pm cannot kill the bar's operations. Customer-side offline is graceful degradation (queued orders sync when reconnected; clear error messaging).
- **Performance:** menu render < 1.5s on 4G; order send → kitchen receipt < 2s end-to-end.
- **Security:** RLS-first, no customer data in URL params, secrets in env vars, Supabase service role used only server-side.
- **Privacy:** Ley 19.628 compliance — explicit consent, separation of identity from marketing, deletion flow, no PII in logs.
- **Accessibility:** WCAG 2.1 AA targeted (font sizes, contrast, large tap targets — these double as bar-environment usability).

### 7.4 Risks & technical unknowns

| Risk | Mitigation |
|---|---|
| QR adoption among Chilean bar customers may be lower than assumed | Phase 0 paper validation before any code |
| Web Push reliability on iOS Safari | Always fall back to in-page realtime + public pickup screen |
| Offline sync conflicts | "Last write wins" in V1 with audit trail in `order_events` |
| Customer support load (1 founder) | FAQ + self-serve setup + clear WhatsApp office hours |
| Bar staff resistance (tips, replacement fears) | UX shows tips clearly; messaging is "more tables served, more tips" |
| Wi-Fi quality at bars | Customer side works on mobile data; staff side has offline queue |

---

## 8. Constraints & Assumptions

### 8.1 Constraints

- **Solo founder, part-time → full-time depending on phase.** Roadmap assumes 11–13 weeks full-time-equivalent.
- **Budget is bootstrapped.** No paid acquisition until paid revenue covers it.
- **First validation bar (Cami's) is a sample of one.** Cannot generalize until 3–5 bars have piloted.
- **Spanish-only UI.** Chile is the only target market in V1.
- **No native mobile development.** PWA only.

### 8.2 Assumptions (must be validated)

- **A1: Chilean customers under 50 will scan QR codes and order without significant friction.** Validation: Phase 0 paper test at Cami's bar.
- **A2: Bar owners will pay CLP $14,900/month for a tool that obviously works for their bar.** Validation: 3–5 owner interviews + 1 paying pilot bar within 90 days of MVP.
- **A3: Bar staff will not actively sabotage the tool if their tips are preserved.** Validation: direct interview with Cami's waiters before and after pilot.
- **A4: Web Push is reliable enough on the customer side that pickup notifications are perceived as fast.** Validation: instrument and measure during pilot; fall back to public screen if push fails.
- **A5: The freemium 300-order limit is high enough to retain genuinely small bars and low enough to push real users to upgrade.** Validation: usage data from first 10 active bars.

---

## 9. Phases & Timeline

### Phase 0 — Validation (Weeks 1–2)
- Paper-QR test at Cami's bar (Friday + Saturday observation)
- 3–5 owner interviews in Valdivia
- Go/no-go decision based on Section 5.3 metrics

### Phase 1 — Foundation (Weeks 3–4)
- Schema + RLS + auth + multi-tenant scaffolding
- QR generation + printable sheet
- Owner can create bar, configure, generate QRs

### Phase 2 — Customer experience (Weeks 5–6)
- Customer view: scan, menu, cart, sub-account, real-time order tracking
- Public pickup screen

### Phase 3 — Staff & kitchen (Weeks 7–8)
- Staff view: dashboard, manual entry, sub-account close, payment recording
- Kitchen unified queue + status transitions
- Shared-items snapshot algorithm

### Phase 4 — Identity & dashboard (Weeks 9–10)
- Customer identity persistence + recognition
- Owner CRM with segmentation
- Sales dashboard
- Web Push + offline mode polish

### Phase 5 — Pilot (Weeks 11–13)
- Soft launch at Cami's bar
- Daily iteration based on real usage
- Onboard 1–2 additional bars
- Hardening, bug fixes, support flow setup

### Phase 6 — Public launch (Week 14+)
- Landing page, public freemium signup
- Initial outbound to bars in Valdivia and Santiago
- Mercado Pago billing integration goes live

---

## 10. Open Questions for Validation Phase

1. What is the actual QR scan rate at Cami's bar across age groups?
2. Do customers complete an order on the QR flow, or abandon and call the waiter?
3. What % of orders include shared items vs personal-only?
4. How often does a tab move between bar and table?
5. What is the typical tab duration at Cami's bar (informs auto-cleanup heuristics)?
6. Does Cami's waiter feel threatened or empowered by the tool?
7. Are Cami's customers willing to provide WhatsApp at checkout, and at what rate?
8. What is Cami's perceived willingness to pay, and against what alternative?

These questions drive the validation plan that should follow this brief.

---

## 11. Document Tree

This brief is the strategic foundation. Downstream documents:

- `02-prd.md` — Product Requirements Document (functional specs, user stories, acceptance criteria)
- `03-validation-plan.md` — Phase 0 execution plan with Cami
- `04-data-model.md` — Full SQL schema with RLS policies and seeds
- `05-wireframes.md` — Textual wireframes for all four views
- `06-architecture.md` — System architecture, sequence diagrams, deployment

---

## 12. Glossary

| Term | Definition |
|---|---|
| **Bar** | A tenant in Tabby. One physical bar/restaurant venue. |
| **Service spot** | A physical location where service happens. Type: `table`, `bar`, `general`. |
| **Order (tab)** | The full bill associated with a service spot during a single visit. Open until closed by staff. |
| **Sub-account** | A subdivision of an order, typically one per customer who scanned the QR. Anonymous or linked to a `customer`. |
| **Customer** | A persistent identity (name + WhatsApp) linked to a bar. Per-bar in V1. |
| **Order item** | A single line on the bill (a product, with quantity, modifiers, and a state in the kitchen/bar workflow). |
| **Shared item** | An order item whose cost is split among the active sub-accounts at the moment of its creation. |
| **Pickup number** | A short integer shown on the public bar screen, used to identify ready orders for self-pickup. |
| **Staff user** | A bar employee with one of three roles: `owner`, `waiter`, `kitchen`. |
| **Session token** | An unguessable random token tying a customer device to a sub-account. Stored in localStorage. |
| **Customer token** | A signed JWT tying a returning customer to a `customer` record at a specific bar. Separate from session token. |
| **Origin** | Whether an item came from `customer_app` (QR scan) or `staff` (waiter manual entry). |
