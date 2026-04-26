# Product Requirements Document — Tabby

> **Status:** Draft v1.0
> **Owner:** Javier (Solopreneur)
> **Last updated:** April 2026
> **Scope:** V1 (MVP)
> **Companion:** See `01-project-brief.md` for strategic foundation.

---

## Table of Contents

1. Overview & Goals
2. User Roles
3. Information Architecture
4. Functional Requirements
   - 4.1 Bar Onboarding & Configuration
   - 4.2 Menu Management
   - 4.3 Service Spots & QR Codes
   - 4.4 Customer Experience
   - 4.5 Sub-account Management
   - 4.6 Staff Experience
   - 4.7 Kitchen / Bar Queue
   - 4.8 Public Pickup Screen
   - 4.9 Payment & Closure
   - 4.10 Customer Identity & CRM
   - 4.11 Owner Dashboard
   - 4.12 Notifications
   - 4.13 Offline Mode
   - 4.14 Subscription & Billing
   - 4.15 Privacy & Compliance
5. Non-Functional Requirements
6. Acceptance Criteria (per epic)
7. Edge Cases & Failure Modes
8. Out of Scope
9. Release Plan

---

## 1. Overview & Goals

### 1.1 Product summary

Tabby is a multi-tenant Progressive Web App that lets bar customers self-order via QR code while staff focus on delivery and payment. The MVP runs offline-tolerant on any modern smartphone, supports a freemium tier, and provides the bar owner with sales analytics and a basic customer CRM.

### 1.2 Goals of V1

- **Replace the pen-and-paper notebook** at small Chilean bars with a tool that is at least 30% faster end-to-end (scan-to-served).
- **Enable customer self-ordering** as the primary path, while always supporting staff manual entry as fallback.
- **Capture optional persistent customer identity** to build a basic CRM for the bar.
- **Reach product-market fit with 3+ paying bars within 90 days of public launch.**

### 1.3 Non-goals of V1

See Project Brief Section 6.2 for the full deferred list. Key non-goals: online payments, electronic invoicing, inventory, multi-location, native apps, loyalty mechanics.

---

## 2. User Roles

### 2.1 Customer (anonymous or identified)

- Authentication: none in V1; identified by a `session_token` per sub-account.
- Optional persistent identity via WhatsApp + name.
- Access: only to their own sub-account and their order's public state (not other sub-accounts in the same order).

### 2.2 Staff — Waiter

- Authentication: short PIN (4 digits) tied to a `staff_user` record.
- Access: all open tabs at their bar; menu read; create payments; close tabs.
- Cannot: edit menu, see all-time sales analytics, manage other staff.

### 2.3 Staff — Kitchen / Bartender

- Authentication: short PIN.
- Access: kitchen queue (filtered by destination); update item status only.
- Cannot: see prices, totals, customer info, edit menu.

### 2.4 Owner

- Authentication: full Supabase Auth (email + password or magic link).
- Access: everything for their bar.
- Cannot: see other bars (RLS-enforced).

### 2.5 Public viewer (pickup screen)

- Authentication: unauthenticated; URL contains the bar slug only.
- Access: read-only list of items in `ready` and `preparing` states with pickup numbers and customer names.
- No prices, no totals, no PII beyond display name.

---

## 3. Information Architecture

### 3.1 Routes

```
/                                   Marketing landing (post-launch)
/signup                             Owner signup
/login                              Owner login
/onboarding                         First-time bar setup wizard

/dashboard                          Owner dashboard root
/dashboard/sales                    Sales reports
/dashboard/menu                     Menu management
/dashboard/spots                    Service spots & QR generation
/dashboard/staff                    Staff & PIN management
/dashboard/customers                Customer CRM
/dashboard/settings                 Bar config + privacy + plan

/staff                              Staff PIN entry
/staff/tabs                         Staff dashboard (active tabs)
/staff/tabs/:order_id               Tab detail (manage items, close)

/kitchen                            Kitchen/bar queue (PIN-protected)

/c/:qr_token                        Customer entry from QR scan
/c/session/:session_token           Customer view of their sub-account

/p/:bar_slug                        Public pickup screen
```

### 3.2 Top-level navigation

- **Owner** sees a sidebar: Sales, Menu, Spots, Staff, Customers, Settings.
- **Waiter** sees a single-screen app with bottom nav: Tabs · Pending Pickups · Notifications.
- **Kitchen** sees only the queue; no nav.
- **Customer** sees only their own session view; nav is contextual (browse menu, view cart, view tab).

---

## 4. Functional Requirements

---

### 4.1 Bar Onboarding & Configuration

**User story (owner)**
> As a new owner signing up, I want to set up my bar in under 10 minutes so I can start using Tabby tonight.

**Onboarding wizard (sequential, skippable steps after step 2)**

1. Account creation: email + password, accept terms.
2. Bar info: name, slug (auto-generated, editable), address, phone, time zone (default America/Santiago).
3. Bar config:
   - Has a bar counter? (yes/no)
   - Number of bar seats (optional integer, only if yes)
   - Accepts takeaway orders? (yes/no)
   - Customer identity capture enabled? (yes/no, default yes)
4. Service spots: quick-add tables ("M1 to M6") and bar spots.
5. Menu: option to (a) start from a template ("Classic Chilean Bar"), (b) skip and add later, (c) import from CSV.
6. Staff: add at least one waiter PIN (or skip).
7. QR generation: download printable PDF.
8. Done: dashboard with checklist of next steps.

**Configuration (post-onboarding, in `/dashboard/settings`)**

- All onboarding fields are editable.
- Plan visible (free / pro / pro_plus) with usage counter and upgrade CTA.
- "Customer capture" master toggle.
- "Forget my data" button (deletes the bar after a 7-day grace period).

**Acceptance criteria**

- New owner completes onboarding with at least 1 spot and 1 menu item in ≤ 10 min on a smartphone.
- All fields validated (slug uniqueness, phone format, etc.).
- Wizard is resumable: closing browser mid-flow returns to last completed step.

---

### 4.2 Menu Management

**User story (owner)**
> As an owner, I want to add and edit menu items quickly from my phone, including marking items as "out of stock" with one tap during a busy night.

**Categories**

- CRUD: name, display order, active flag.
- Reorder via drag.
- Cannot delete a category that has products; must move products first.

**Products**

- CRUD with fields: name, description, price (CLP, integer), photo (optional, uploaded to Supabase Storage), category, modifiers, available toggle, prep time estimate (optional minutes), destination (`kitchen` / `bar` / `both`), active flag, display order.
- **Modifiers** as JSON array: `[{ name: "Tipo de leche", required: false, options: [{ label: "Almendra", price_delta: 500 }, ...] }, ...]`.
- "Quick toggle" available switch is one-tap from the product list.
- Product price stored as integer cents (`price_cents`).

**Bulk actions**

- Toggle availability for all products in a category.
- CSV import (V1 supports a simple format with name, price, category, destination).

**Acceptance criteria**

- Owner can add a complete product (with photo) in < 90 seconds on a smartphone.
- Marking a product unavailable removes it from the customer view in < 2 seconds (realtime).
- Active products appear in the customer menu; inactive products do not.

---

### 4.3 Service Spots & QR Codes

**User story (owner)**
> As an owner, I want to print QR codes for my tables and stick them on each table so customers can scan and order.

**Service spot data**

- `spot_type`: `table` | `bar` | `general` | `takeaway`
- `label` (e.g., "M4", "B1", "Para llevar")
- `capacity` (optional)
- `zone` (optional: salon, terrace, bar)
- `qr_token` (unique, URL-safe, 16 chars)
- `status`: `free` | `occupied` | `reserved` | `disabled`
- `display_order`

**QR generation**

- For each spot, the customer URL is `https://app.tabby.bar/c/{qr_token}`.
- Owner can download a printable A4 PDF with QRs, one per spot, including the bar logo, the spot label, and a friendly "Escaneá para pedir" caption.
- QR tokens can be regenerated (invalidates the old one).

**Acceptance criteria**

- Generating QRs for 10 spots produces a print-ready PDF in < 3 seconds.
- Scanning a QR with a smartphone camera opens the customer view directly to the menu.
- Spot status updates automatically: `free` → `occupied` when a sub-account opens, → `free` when the order closes.

---

### 4.4 Customer Experience

**User story (customer)**
> As a customer arriving at a bar, I want to scan a QR, see the menu, and place my order in under a minute, without installing anything.

**4.4.1 Entry flow**

1. Customer scans QR → opens `/c/{qr_token}`.
2. System resolves token to a `service_spot` and locates an open `order` for that spot. If none, creates one.
3. System checks `localStorage` for an existing `session_token` for this order. If present and valid → resume sub-account. If absent or invalid → onboarding modal:
   - Field: "¿Cómo te llamamos?" (display name, required, 1–30 chars)
   - Optional welcome-back: if a `customer_token` exists for this bar, pre-fill name and show "¡Hola de nuevo, [name]!"
4. On confirmation: server creates a `sub_account`, returns `session_token`, stores in `localStorage` keyed by `bar_id` + `order_id`.

**4.4.2 Menu view**

- Header: bar name, spot label ("Mesa 4"), customer's display name, total of own sub-account.
- Categories listed as horizontal pills; selected category shows its products in a vertical grid.
- Each product card: photo (or placeholder), name, price, "agotado" badge if unavailable.
- Search bar (top, fuzzy match on name + description).
- "Mi cuenta" tab visible at all times (sticky bottom nav).

**4.4.3 Add to cart**

- Tap product → bottom sheet with:
  - Photo, name, description, price
  - Quantity stepper (default 1, min 1, max 99)
  - Modifiers (if defined)
  - Notes (free text, 100 char limit)
  - Toggle: "Compartido con la mesa" (default off, hidden if `spot_type ≠ 'table'`)
  - Big primary button: "Agregar al pedido"
- Cart accumulates pending items, shown in a floating button at bottom: "🛒 3 ítems · Enviar pedido".
- Editing/removing pending items: tap the floating button → cart drawer → swipe to delete or tap to edit.

**4.4.4 Send order**

- Tap "Enviar pedido" → confirmation sheet with summary.
- On confirm: items move from local pending → `order_items` with `status='sent'`, server emits realtime event to kitchen/bar and to the customer's own view.
- Cart resets; customer sees confirmation toast + redirect to "Mi cuenta" tab showing the items with live status.
- If offline: items are queued in IndexedDB; on reconnect, sync. Customer sees explicit offline state ("Sin conexión, tu pedido se enviará al reconectar").

**4.4.5 "Mi cuenta" view**

- Sections:
  - **Mis ítems personales:** list of own non-shared items, each with status badge (`enviado` / `preparando` / `listo` / `servido`), price, modifiers, notes.
  - **Compartidos con la mesa:** list of shared items (own and from other sub-accounts) with the same status detail.
  - **Resumen:**
    - Total personal: sum of own non-shared items
    - Total compartido (mi parte): proportional share of shared items based on snapshot
    - **Total a pagar**
    - Suggested tip (10%) toggleable
- Action buttons:
  - "Pedir mi cuenta" (only if `sub_account.status='active'`)
  - "Guardar mi nombre para la próxima" (post-payment, see 4.10)

**4.4.6 Status updates (realtime)**

- Every status change of an item the customer is involved in triggers a UI update without refresh.
- Changes for items in `ready` state (when destination is `bar`) trigger Web Push if the customer has granted permission.

**Acceptance criteria**

- Median time from QR scan to first item added < 60 seconds (instrumented).
- Menu loads in < 1.5s on 4G.
- Adding an item to cart is < 200ms.
- Sub-account view updates within 2 seconds of any kitchen status change.
- All copy in Spanish (Chile-flavored where applicable).

---

### 4.5 Sub-account Management

**Lifecycle**

```
[scan] → active → requesting_close → closed
                        ↑
                    (waiter cancels back to active if needed)

       active → left_unpaid (waiter-marked; no payment recorded)
```

**Rules**

- A sub-account belongs to exactly one order.
- A sub-account in `closed` state cannot have new items added (server-side enforced).
- A sub-account in `requesting_close` is waiting for waiter to register payment; can be reverted to `active` by waiter.
- An order can have multiple `closed` sub-accounts and still be `open` overall, until the last `active` sub-account closes (or the waiter manually closes the order).
- On `close`, system computes `subtotal_personal_cents`, `subtotal_shared_cents`, and `total_cents` and freezes them.

**Shared-items algorithm (snapshot-based)**

1. When a customer adds a shared item, server reads the current set of `active` sub-accounts in this order.
2. The list of sub-account IDs is stored in `order_items.shared_among` as a JSON array (snapshot).
3. Each sub-account's "share" of that item = `(unit_price * quantity) / length(shared_among)`.
4. When a sub-account closes, the items where it appears in `shared_among` count toward its `subtotal_shared_cents` regardless of whether other sub-accounts have already closed.
5. Items added **after** a sub-account closes do not include that sub-account in `shared_among` — the closed customer is not retroactively charged.

**Acceptance criteria**

- A worked example test exists for: 4 customers, 6 shared items added across time, one customer leaves early. The math is reproducible and matches manual calculation.
- The customer view shows the breakdown clearly: "Compartidos: $X (tu parte: $Y entre Z personas)".
- A `closed` sub-account cannot be modified; the API returns 403.

---

### 4.6 Staff Experience

**User story (waiter)**
> As a waiter, I want to see all open tabs in my bar at a glance, take an order from a customer who doesn't want to use the app, and quickly process payment when they ask.

**4.6.1 PIN login**

- Staff opens `/staff` → enters 4-digit PIN.
- System validates PIN against `staff_users` for the bar (bar inferred from session cookie set during owner login or from sub-domain).
- On success: redirect to `/staff/tabs`; session lasts 12 hours of inactivity.

**4.6.2 Tabs dashboard**

Layout:

```
┌─────────────────────────────────────┐
│ Bar de Cami · 19:42  [🔔 3]         │
├─────────────────────────────────────┤
│ ⚠ Pidiendo cuenta (acción)          │
│ • Mesa 7 · $34.500 · hace 2 min     │
├─────────────────────────────────────┤
│ Mesas                               │
│ [M1 ·] [M2 $8k 3👤] [M3 ·] [M4 $14k]│
│ [M5 ·] [M6 $3k 1👤] [M7 $34k 4👤]   │
├─────────────────────────────────────┤
│ Barra                               │
│ [B1 "Carla" $4.500]                 │
│ [B2 "Juan" $7.800]                  │
├─────────────────────────────────────┤
│ Listos para llevar a mesa           │
│ • Mesa 4: 1 mojito                  │
└─────────────────────────────────────┘
```

- "Pidiendo cuenta" section is always at top; sorted by waiting time descending.
- Service spots show: label, total, number of active sub-accounts, badge for new pending pickups.
- Tapping a spot opens its tab detail.

**4.6.3 Tab detail**

- Lists sub-accounts; each expandable.
- For each sub-account: name, items, totals, status, "close & charge" button.
- Order-level actions: "Add item" (creates a `staff`-origin item, optionally assigned to a sub-account or "table-wide"), "Add label" (e.g., "Polera roja"), "Move to other spot", "Merge with another tab", "Split items into new tab".

**4.6.4 Add item (waiter-side)**

- Waiter opens add-item flow → menu (same data as customer view).
- Selects product, quantity, modifiers, notes.
- Picks "asignar a..." → list of sub-accounts in this order, plus "Sin asignar (general)".
- Optionally marks as shared.
- Confirms → `order_items` created with `origin='staff'`.

**4.6.5 Process payment**

- From sub-account row → "Cobrar".
- Modal: shows total + tip selector (none / 10% / custom).
- Method buttons: Efectivo, Tarjeta, Transferencia, Otro.
- On confirm: `payments` record created; `sub_accounts.status` → `closed`; if last active sub-account, `orders.status` → `closed` and spot → `free`.

**4.6.6 Edge actions**

- "Marcar como ido sin pagar": sub-account → `left_unpaid`. Logged in `order_events`. Total counts as a "leak" in the dashboard but doesn't count as revenue.
- "Cancelar ítem": only if `status` is `sent` or `preparing`. Requires reason from a short list (Customer changed mind / Out of stock / Wrong order / Other).

**Acceptance criteria**

- Median time to add a manual item < 12 seconds.
- Median time to process a payment < 8 seconds.
- All actions log events in `order_events` for audit.
- PIN login persists across browser refresh but expires after 12h inactivity.

---

### 4.7 Kitchen / Bar Queue

**User story (bartender)**
> As a bartender, I want a single screen showing what to make next, in order of arrival, with clear status buttons.

**Layout**

- Two-column or single-column responsive: pending items, sorted ascending by `sent_at`.
- Each card: pickup number (if applicable), customer/spot label, product name, quantity, modifiers, notes, time elapsed since `sent_at`.
- Primary action button per card matches next status:
  - `sent` → "Empezar"
  - `preparing` → "Listo"
  - `ready` → "Entregado" (only kitchen can mark; bar items go to "served" when waiter picks up or customer collects)

**Filtering**

- Toggle: "Cocina" / "Barra" / "Todo" (default = role-driven from PIN).
- Auto-refresh via realtime; no manual refresh button.

**Notifications**

- Soft sound on new item arrival (configurable).
- Visual highlight for items waiting > N minutes (configurable per bar; default 8).

**Acceptance criteria**

- New customer order appears in queue within 2 seconds of `Send order`.
- Status transitions emit realtime events visible to customer and waiter views.
- Cancelled items disappear from the queue immediately.

---

### 4.8 Public Pickup Screen

**User story (customer at bar)**
> As a customer waiting at the bar, I want to glance at a screen behind the counter and see when my drink is ready.

**Route**

- `/p/{bar_slug}` (no auth)
- Optimized for landscape, projection-friendly (large fonts, high contrast)
- Auto-refresh via realtime

**Display**

- Header: bar name + clock
- Two sections:
  - **LISTOS** (large green): pickup number, customer name, product summary
  - **PREPARANDO** (smaller, muted): same fields
- Items disappear from "Listos" when marked as `served` (or after 5 min of being ready, whichever comes first; configurable)

**Acceptance criteria**

- Page renders without auth.
- Updates within 2 seconds of a status change.
- No prices, no totals, no PII beyond `display_name`.
- Survives a tab being open for > 24 hours without memory leaks.

---

### 4.9 Payment & Closure

**Payment recording**

- Always in-person; the system records what the staff member processed externally (cash / card terminal / transfer).
- Each `payments` record links to one `sub_account`.
- A sub-account can have a single payment; partial payments are out of scope.
- Tip is recorded separately (`tip_cents`).

**Order closure**

- An order auto-closes when all its sub-accounts are `closed` or `left_unpaid`.
- Waiter can manually close an order with remaining `active` sub-accounts (forces them all to `left_unpaid` after confirmation).

**Receipt (in V1, optional)**

- After closing a sub-account, customer sees a thank-you screen with summary and the identity-capture prompt (see 4.10).
- A simple HTML receipt is shown on the customer device; no email or print in V1.

**Acceptance criteria**

- Closing a sub-account is reversible by the waiter within 5 minutes (in case of cobro mistake).
- After 5 minutes, reversal requires owner approval (logged).
- Order totals always reconcile: `sum(sub_account.total_cents) == sum(payments.amount_cents) + leakage`.

---

### 4.10 Customer Identity & CRM

**4.10.1 Identity prompt (customer side)**

When a sub-account closes successfully, the customer's thank-you screen includes:

```
¡Gracias por venir, [name]!  🍻
El garzón viene a cobrarte.

──────────────────────────────────
¿Te recordamos para la próxima?

Guardamos tu nombre y tu pedido favorito.
La próxima vez que vengas, escaneás y todo está listo.

📱 +56 9 [tel input with mask]

☐ Quiero recibir noticias del bar
   (promociones, eventos, novedades)

[Sí, guárdenme]   [No, gracias]
```

Validations:

- Phone format validated client-side with `libphonenumber-js`, normalized to E.164.
- No OTP in V1.
- Display name editable (defaults to `sub_account.display_name`).

On submit:

- `customers` record upserted by `(bar_id, whatsapp_e164)`.
- `customers.whatsapp_hash = sha256(whatsapp_e164)` (lowercase hex).
- `sub_accounts.customer_id` updated.
- A signed JWT `customer_token` returned and stored in `localStorage` keyed by `bar_id`.
- Stats refresh via trigger (see 4.10.3).

**4.10.2 Recognition on return**

- On QR scan, before the name prompt, system checks `localStorage` for `customer_token_{bar_id}`.
- If present and valid: server returns customer profile; UI shows "¡Hola de nuevo, Carla!" with options "Soy yo" / "Soy otra persona".
- If "Soy yo": new sub-account created and linked to existing `customer_id`; pre-filled name; menu highlights "Lo de siempre" if a favorite product exists.

**4.10.3 Stats triggers**

On payment insert (where `sub_account.customer_id IS NOT NULL`):

- `customers.total_visits += 1`
- `customers.total_spent_cents += payments.amount_cents`
- `customers.last_visit_at = NOW()`
- `customers.favorite_product_id = (most-served product across all sub-accounts of this customer; tiebreak by recency)`

**4.10.4 CRM dashboard (owner)**

Route: `/dashboard/customers`

Layout:

- Search by name or phone (last 4 digits accepted).
- Filters: visits range, total spent range, last-visit recency, has-marketing-consent.
- Auto-segments displayed as collapsible sections:
  - **VIP** — total spent ≥ configurable threshold (default CLP $100,000)
  - **Recurrent** — visits ≥ 5 and last visit ≤ 30 days
  - **At risk** — visits ≥ 3 and last visit > 30 days
  - **New** — first visit within last 30 days
- Each customer card: name, phone (full), visits, total spent, avg ticket, last visit, favorite product, action button "💬 WhatsApp" (opens `https://wa.me/{e164}?text={template}`).
- Owner-configurable WhatsApp template per segment.
- Export to CSV (all or filtered).

**4.10.5 Right to be forgotten**

- Customer can self-delete from their own session view → "Olvidame" button.
- Owner can delete a customer record from the CRM.
- Deletion: `customers` row deleted; `sub_accounts.customer_id` set to `NULL` (history preserved as anonymous).
- Audit logged in `order_events` (without PII).

**Acceptance criteria**

- ≥ 30% of closed sub-accounts capture a customer (target metric).
- Returning customer detection rate ≥ 90% (when same device + same bar).
- Phone validation rejects malformed numbers (e.g., "1234").
- Marketing consent and identity consent are independent and tracked separately.
- "Forget me" deletes within 5 seconds and cannot be undone (UI confirms with "estás seguro").

---

### 4.11 Owner Dashboard

**User story (owner)**
> As an owner, I want to know how my bar did today, this week, and this month, with one or two scrolls on my phone.

**Sections**

**4.11.1 Overview (`/dashboard`)**

- KPI cards: today's revenue, today's orders, today's avg ticket, today's % via app
- Comparison vs same day last week (delta + arrow)
- Today's activity timeline (most recent 10 events)
- Setup checklist if onboarding incomplete

**4.11.2 Sales (`/dashboard/sales`)**

- Date range picker (today / this week / this month / custom)
- Revenue chart (hourly or daily depending on range)
- Top 10 products (revenue and units)
- Staff ranking (sales handled, tips received)
- Method breakdown (cash / card / transfer / other)
- Avg prep time per destination
- Export to CSV

**4.11.3 Customers (`/dashboard/customers`)**

See 4.10.4.

**4.11.4 Menu (`/dashboard/menu`)**

See 4.2.

**4.11.5 Spots (`/dashboard/spots`)**

See 4.3.

**4.11.6 Staff (`/dashboard/staff`)**

- List of staff users with role and PIN status
- Add new (name, role, PIN — auto-generated suggestion)
- Toggle active/inactive
- Reset PIN
- Cannot delete the sole owner

**4.11.7 Settings (`/dashboard/settings`)**

- Bar info (name, slug, address, phone)
- Bar config (toggles)
- Plan + usage + billing portal
- Privacy: link to terms, link to privacy policy template, "delete my bar" (with confirmation flow)

**Acceptance criteria**

- All numbers reconcile with raw data (sum of payments matches sales total ± rounding).
- Mobile-friendly: every dashboard view is usable on a 5" screen.
- Loads in < 2s on 4G.

---

### 4.12 Notifications

**Web Push (customer)**

- Permission requested on first "Send order".
- Triggered events:
  - Order confirmed (optional, off by default)
  - Item ready (destination=bar): "🍹 Tu mojito está listo. Retira #47 en barra"
  - Item served / order closed: "Pago recibido. Gracias 🙏"
- Fallback when push denied: in-page realtime updates only.

**In-app notifications (waiter)**

- Bell icon in header, count of unread.
- Triggered events:
  - Sub-account requested close
  - Item waiting > N minutes (configurable)
  - Customer has been at table > X hours with no activity
- Tap → goes to relevant tab.

**Acceptance criteria**

- Push delivered within 5 seconds of trigger on Android Chrome.
- Push delivered within 30 seconds on iOS Safari (best-effort given Apple's constraints).
- Waiter notification badge updates in realtime.

---

### 4.13 Offline Mode

**Customer side**

- Service Worker caches: app shell, menu (per bar), product images.
- Offline detection: banner "Sin conexión, tu pedido se enviará al reconectar."
- Pending items persisted in IndexedDB queue (`tabby_outbox`).
- On reconnect: queue replayed in order; failures shown inline with retry.
- Read-only views (menu, current sub-account state) work fully offline.

**Staff side**

- Same infrastructure.
- Tabs view caches the last known state; new items added offline are queued.
- Conflict resolution: server is source of truth on reconnect. Conflicts logged in `order_events`.

**Sync strategy**

- "Last write wins" with timestamps from client.
- For destructive operations (close sub-account, cancel item), require online or queue with explicit user confirmation.

**Acceptance criteria**

- Customer can browse menu and add items to cart fully offline.
- Pending orders sync within 5 seconds of network restoration.
- No data loss in 95th percentile of offline scenarios (bounded by IndexedDB persistence).

---

### 4.14 Subscription & Billing

**Plans**

| Plan | Price (CLP/mo) | Limits |
|---|---|---|
| Free (Cuaderno) | 0 | 300 orders/month, 1 staff PIN, 50 menu products |
| Pro (Bar) | 14,900 | Unlimited orders, unlimited staff, unlimited products, all reports |
| Pro+ (Bar+) | 24,900 | Pro + electronic invoicing (V2), multi-location (V2), accounting export |

**V1 implementation**

- Free is the default on signup.
- When `bars.current_period_orders ≥ 300` on Free plan: customer view shows "Este bar alcanzó su límite mensual" only after the 300th order; previous orders work normally. Period resets on day-1 of next month.
- Pro upgrade flow: Mercado Pago Subscriptions API.
- Owner sees usage counter prominently in dashboard.
- Pro+ marked "próximamente" in V1 (not selectable).

**Owner self-billing flow (Tabby's revenue)**

- Mercado Pago auto-charges monthly.
- Tabby emits factura (boleta de servicios) from Javier's RUT to the bar via OpenFactura/Facturación.cl monthly.
- Failed payment: 7-day grace, then plan downgrades to Free (with notice email).

**Acceptance criteria**

- Free plan order counter is accurate and resets on the 1st at 00:00 America/Santiago.
- Upgrade flow completes in < 60 seconds and reflects in dashboard immediately.
- Downgrade does not delete data; preserves history; customer access continues with limits.

---

### 4.15 Privacy & Compliance

**Customer-facing**

- Brief terms of use shown on first identity capture, accepted explicitly.
- Privacy notice template provided to bars (customizable).
- "Right to be forgotten" self-service.
- Marketing consent independent from identity consent.

**Bar-facing**

- Owner accepts Tabby's terms during signup.
- Data Processing Agreement (DPA) baked into terms.
- Bars are "data controllers"; Tabby is "processor".

**Logging**

- No PII in application logs. Use IDs only.
- `order_events` log includes actor IDs but never raw phones or emails.
- Sentry: scrub user data hooks active.

**Data retention**

- Sub-accounts and orders retained indefinitely (sales history).
- Customer records retained until deleted by customer or owner.
- Backups: Supabase daily, 7-day retention.

**Acceptance criteria**

- Privacy policy publicly accessible at `tabby.bar/privacy`.
- "Forget me" actually purges (not just soft-delete) within 24h.
- No phone numbers appear in logs.

---

## 5. Non-Functional Requirements

| Category | Requirement |
|---|---|
| **Performance** | Menu render < 1.5s on 4G; order send round-trip < 2s |
| **Availability** | 99.5% uptime targeted; planned maintenance announced 24h ahead |
| **Reliability** | Offline-tolerant; no data loss in 95th percentile of network failures |
| **Security** | RLS on every table; no client-side service-role keys; HTTPS only |
| **Privacy** | Ley 19.628 (Chile) compliance; explicit consent; deletion rights |
| **Accessibility** | WCAG 2.1 AA (font scale, contrast, tap targets ≥ 44px) |
| **Browser support** | Last 2 versions of Chrome, Safari, Edge, Firefox; iOS 16+; Android 10+ |
| **Localization** | Spanish (Chile) only in V1; copy in i18n files for future expansion |
| **Observability** | PostHog product analytics, Sentry errors, Supabase logs, custom event log in `order_events` |
| **Scalability** | Single-region (sa-east-1 or us-east-1) deploy; no need for multi-region in V1; supports up to 500 active bars per Supabase project before sharding |

---

## 6. Acceptance Criteria (Per Epic)

### Epic 1 — Bar Onboarding

- [ ] An owner can sign up and complete onboarding in ≤ 10 minutes.
- [ ] Generated QRs scan correctly on iOS and Android.
- [ ] Configuration changes reflect in the customer view in real time.

### Epic 2 — Customer Self-Ordering

- [ ] A customer can scan, choose a name, browse menu, send an order in < 90 seconds.
- [ ] Items appear in the kitchen queue within 2 seconds.
- [ ] Status transitions update the customer view in real time.
- [ ] Web Push delivered for "ready" events on Android Chrome.

### Epic 3 — Sub-Accounts & Shared Items

- [ ] Multiple customers can scan the same QR and each get their own sub-account.
- [ ] Shared items split correctly using the snapshot algorithm.
- [ ] An early-leaver pays only their proportional share at the moment of leaving; later items don't include them.

### Epic 4 — Staff Operations

- [ ] Waiter can take a manual order in < 12 seconds.
- [ ] Waiter can process payment in < 8 seconds.
- [ ] Manual items and customer-app items coexist in the same tab.

### Epic 5 — Kitchen Queue

- [ ] Kitchen queue updates in real time.
- [ ] Status transitions emit events.
- [ ] Public pickup screen shows what's ready without auth.

### Epic 6 — Customer CRM

- [ ] Identity capture rate ≥ 30% (measured target).
- [ ] Returning customer recognized when scanning at the same bar.
- [ ] Owner can WhatsApp a customer with one tap.
- [ ] "Forget me" works.

### Epic 7 — Dashboard & Reports

- [ ] All revenue numbers reconcile with payments table.
- [ ] Sales charts render < 2s.
- [ ] CSV export downloadable.

### Epic 8 — Offline Mode

- [ ] Customer can browse menu offline.
- [ ] Pending orders sync within 5 seconds of reconnect.
- [ ] No data loss in tested scenarios.

### Epic 9 — Subscription

- [ ] Free plan limit enforced.
- [ ] Mercado Pago upgrade flow works.
- [ ] Downgrade preserves data.

---

## 7. Edge Cases & Failure Modes

| Scenario | Expected behavior |
|---|---|
| QR scanned for a `disabled` spot | Show "Esta mesa no está disponible" with bar's contact info |
| QR scanned for a spot with an order from a previous shift | Show "Este sector tiene una cuenta abierta de antes. Llamá al garzón." Waiter must close manually. |
| Customer scans QR but has no internet | Cached menu shown if available; "Sin conexión" banner; cart works; send order queued |
| Customer's session token is invalid (cleared cookies) | Treat as new session; ask name again |
| Two customers scan same QR within 1 second | Both get separate sub-accounts on the same order — race condition handled by DB constraints |
| Item out of stock between cart and send | Server returns error per item; UI shows "Ya no hay X" with option to remove and retry |
| Network drops mid-payment | Payment record is idempotent (client-generated UUID); retry safe |
| Customer leaves without paying | Waiter marks `left_unpaid`; order remains open until manually closed |
| Two waiters both try to close a sub-account | Server uses optimistic locking; second loses with a clear error |
| Free plan crosses 300-order threshold mid-shift | New customer-app orders blocked (clear message); staff manual orders still work |
| Owner deletes a product mid-shift | Active items reference snapshot; menu hides product; no breakage |
| Customer's WhatsApp number is invalid | Frontend rejects before submit; server double-validates |
| Customer scans QR at Bar A then at Bar B (same phone) | V1: independent customer records, no cross-bar dedup |
| Push notification permission denied | App functions normally; status shown in-page only |
| Power outage at the bar | Staff offline mode kicks in; data syncs when power returns |
| Spot QR token compromised / shared online | Owner can regenerate; old token returns 404 |

---

## 8. Out of Scope (Reaffirmed)

- Online payment by customer
- Electronic invoicing (boleta SII)
- Multi-location
- Inventory / stock
- Loyalty / discounts / coupons
- WhatsApp campaigns automation
- OTP verification
- Cross-bar customer recognition
- Native iOS/Android apps
- Reservations
- Delivery integrations
- Recipe / cost analysis
- Multi-language
- Customer-side payment splitting via online payment
- Tipping pool / staff tip distribution
- Employee scheduling
- Supplier orders

---

## 9. Release Plan

### Milestone 1 — Foundation (end of Week 4)
Multi-tenant scaffolding, auth, schema, QR generation. Owner can sign up and configure a bar.

### Milestone 2 — Customer Path Vertical Slice (end of Week 6)
A customer can scan, order, and see real-time status. Kitchen sees the order. No payment yet.

### Milestone 3 — Staff & Closure (end of Week 8)
Waiter PIN login, manual entry, payment recording, sub-account closure with shared-items algo.

### Milestone 4 — Identity & Dashboard (end of Week 10)
Customer identity persistence + recognition. Owner CRM and sales dashboard.

### Milestone 5 — Hardening (end of Week 11)
Offline mode, push notifications, performance pass, accessibility pass.

### Milestone 6 — Pilot (Weeks 12–13)
Cami's bar live. Daily iteration. 1–2 additional pilot bars.

### Milestone 7 — Public Launch (Week 14+)
Landing page, public signup, Mercado Pago billing live, outbound sales begins.

---

## 10. Appendix

### 10.1 Glossary

See Project Brief Section 12.

### 10.2 Related documents

- `01-project-brief.md` — Strategic foundation
- `03-validation-plan.md` — Phase 0 plan with Cami (to be drafted)
- `04-data-model.md` — Full SQL schema, RLS policies, triggers (to be drafted)
- `05-wireframes.md` — Textual wireframes per view (to be drafted)
- `06-architecture.md` — System architecture and sequence diagrams (to be drafted)

### 10.3 Open questions for Phase 0

See Project Brief Section 10.
