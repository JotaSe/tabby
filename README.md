# Tabby

Self-service ordering platform for small Chilean bars. Customers scan a QR at their table, browse the menu, place orders, track preparation in real time, and split the bill — all from their phone, no app download required.

## Status

**Hi-fi prototype.** Product is fully designed on paper (see `01-project-brief.md` and `02-prd.md`) and a connected, browsable React prototype lives in `prototype/` (open `prototype/index.html` via any static server). All four core views — Customer (QR → menú → mi cuenta), Staff (tabs · cobrar · pedido manual), Kitchen (cola + pickup screen), Owner (overview · CRM · carta · plan) — plus onboarding and edge cases sit on a single design canvas. Current blocker before production code: validating Hypothesis A1 ("Chilean bar customers will scan a QR and order without significant friction") via a paper-QR test at Cami's bar.

## Stack (planned)

- **Frontend:** Next.js 15 (App Router, TypeScript, Tailwind), PWA
- **Backend:** Supabase (Postgres, Auth, Realtime, Storage, Edge Functions)
- **Hosting:** Vercel
- **Payments (V1):** out of scope — cash + card-at-bar only

## Conventions

- **Domain language:** English (schemas, code, identifiers, states, event names)
- **UI strings:** Spanish (Chile-flavored)
- **Money:** integer cents, CLP
- **Multi-tenancy:** every domain table has `bar_id`; RLS enforces isolation

## Out of scope for V1

Online payment, electronic invoicing (boleta SII), inventory, multi-location, loyalty, OTP verification, cross-bar customer recognition, native apps, reservations, delivery integrations.

## Repo layout

```
.
├── 01-project-brief.md   # Strategic foundation
├── 02-prd.md             # Functional spec
├── prototype/            # Hi-fi React prototype (HTML + Babel-standalone JSX)
│   ├── index.html        # Design canvas with all four views
│   ├── tabby-tokens.css  # Warm craft-bar design tokens
│   └── tabby-*.jsx       # View components (customer/staff/kitchen/owner/...)
└── README.md
```

Production code will land here once A1 validation completes. To browse the prototype:

```
cd prototype && python3 -m http.server 8080
# open http://localhost:8080/
```

## License

Proprietary — all rights reserved. Not yet licensed for redistribution.
