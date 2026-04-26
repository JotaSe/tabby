// tabby-kitchen.jsx — Kitchen/bar queue + public pickup screen

const { QUEUE, ITEMS, CLP, BAR } = window.TabbyData;

function elapsed(sentAt, now = "22:38") {
  const [h1,m1] = sentAt.split(":").map(Number);
  const [h2,m2] = now.split(":").map(Number);
  return (h2 - h1) * 60 + (m2 - m1);
}

// ============================================================
// KITCHEN / BAR QUEUE
// ============================================================
function KitchenQueue() {
  const queue = [...QUEUE].sort((a,b) => a.sentAt.localeCompare(b.sentAt));
  return (
    <div style={{ height: "100%", background: "var(--bg)", display: "flex", flexDirection: "column", overflow: "hidden", color: "var(--ink)" }}>
      {/* top */}
      <div style={{
        padding: "12px 22px", borderBottom: "1px solid var(--line)",
        display: "flex", alignItems: "center", gap: 14, background: "var(--paper)",
      }}>
        <span className="t-display" style={{ fontSize: 18 }}>Cocina + Barra</span>
        <span style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--ink-3)" }}>· Bar de Cami · turno 18:00–02:00</span>
        <div style={{ flex: 1 }}/>
        <div style={{ display: "flex", gap: 4 }}>
          {["Todo", "Cocina", "Barra"].map((t, i) => (
            <span key={t} style={{
              padding: "6px 12px", borderRadius: 999, fontSize: 12, fontWeight: 500,
              background: i === 0 ? "var(--ink)" : "transparent",
              color: i === 0 ? "var(--paper)" : "var(--ink-2)",
              border: i === 0 ? "none" : "1px solid var(--line)",
            }}>{t}</span>
          ))}
        </div>
        <Pill bg="var(--sage-soft)" color="var(--sage)">{queue.length} en cola</Pill>
      </div>

      {/* lanes */}
      <div style={{ flex: 1, overflow: "auto", padding: 18, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        <Lane title="Enviado" status="sent" items={queue.filter(i=>i.status==="sent")} action="Empezar" />
        <Lane title="Preparando" status="preparing" items={queue.filter(i=>i.status==="preparing")} action="Listo" />
        <Lane title="Listo" status="ready" items={queue.filter(i=>i.status==="ready")} action="Entregado" />
      </div>
    </div>
  );
}

function Lane({ title, status, items, action }) {
  const c = { sent: "var(--ink-3)", preparing: "var(--copper)", ready: "var(--sage)" }[status];
  const bg = { sent: "var(--bg-2)", preparing: "var(--amber-soft)", ready: "var(--sage-soft)" }[status];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, minHeight: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <Dot c={c} size={8}/>
        <span className="t-display" style={{ fontSize: 18 }}>{title}</span>
        <span className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--ink-3)" }}>{items.length}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, overflow: "auto" }}>
        {items.map(it => <KitchenCard key={it.id} it={it} action={action} accent={c} accentBg={bg} status={status} />)}
        {items.length === 0 && (
          <div style={{ padding: 24, border: "1px dashed var(--line)", borderRadius: 12, textAlign: "center", color: "var(--ink-3)", fontSize: 12, fontFamily: "var(--ff-mono)" }}>
            sin ítems
          </div>
        )}
      </div>
    </div>
  );
}

function KitchenCard({ it, action, accent, accentBg, status }) {
  const e = elapsed(it.sentAt);
  const warn = e > 8;
  const ownerName = it.sub ? window.TabbyData.SUBS.find(s=>s.id===it.sub)?.name : "Mesa 7";
  return (
    <div style={{
      padding: 12, borderRadius: 12, background: "var(--paper)",
      border: warn ? "1.5px solid var(--status-warn)" : "1px solid var(--line)",
      display: "flex", flexDirection: "column", gap: 8,
      position: "relative", overflow: "hidden",
    }}>
      {status === "preparing" && <div className="tab-shimmer" style={{ position: "absolute", inset: 0, pointerEvents: "none", borderRadius: 12 }}/>}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {it.pickup && (
            <span className="t-display" style={{
              fontSize: 22, lineHeight: 1, padding: "1px 10px", borderRadius: 8,
              background: accentBg, color: accent,
            }}>#{it.pickup}</span>
          )}
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 500, lineHeight: 1.2 }}>{it.qty}× {it.name}</div>
            <div style={{ fontSize: 10.5, color: "var(--ink-3)", fontFamily: "var(--ff-mono)", marginTop: 2 }}>
              {ownerName} · {it.sentAt}
            </div>
          </div>
        </div>
        <span className="t-num" style={{
          fontFamily: "var(--ff-mono)", fontSize: 11,
          color: warn ? "var(--status-warn)" : "var(--ink-3)",
        }}>{e}m</span>
      </div>
      <button style={{
        height: 36, borderRadius: 8, border: "none", cursor: "pointer",
        background: "var(--ink)", color: "var(--paper)", fontSize: 13, fontWeight: 500,
      }}>{action}</button>
    </div>
  );
}

// ============================================================
// PUBLIC PICKUP SCREEN — landscape, projection-friendly
// ============================================================
function PickupScreen() {
  const ready = [
    { pickup: 47, name: "Mesa 7", item: "Mojito 1L" },
    { pickup: 48, name: "Carla",  item: "Pisco Sour" },
    { pickup: 45, name: "Mesa 7", item: "Papas bravas" },
  ];
  const prep = [
    { pickup: 49, name: "B1",    item: "IPA del Sur" },
    { pickup: 50, name: "Mesa 6", item: "Negroni" },
    { pickup: 51, name: "Pau",   item: "Tres leches" },
  ];

  return (
    <div className="tab-paper" style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* header */}
      <div style={{ padding: "20px 32px", display: "flex", alignItems: "baseline", borderBottom: "1px solid var(--line)" }}>
        <span className="t-display" style={{ fontSize: 28 }}>{BAR.name}</span>
        <span style={{ marginLeft: 14, fontFamily: "var(--ff-mono)", fontSize: 13, color: "var(--ink-3)" }}>retira en barra</span>
        <div style={{ flex: 1 }}/>
        <span className="t-display t-num" style={{ fontSize: 28 }}>22:38</span>
      </div>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.4fr 1fr", overflow: "hidden" }}>
        {/* listos */}
        <div style={{ padding: 24, background: "var(--sage-soft)", borderRight: "1px solid var(--line)", overflow: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <Dot c="var(--sage)" size={12}/>
            <span className="t-display" style={{ fontSize: 32 }}>Listos</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {ready.map(r => (
              <div key={r.pickup} style={{
                padding: "16px 20px", borderRadius: 14, background: "var(--paper)",
                border: "1.5px solid var(--sage)", display: "flex", alignItems: "center", gap: 18,
              }}>
                <div className="t-display t-num" style={{ fontSize: 56, lineHeight: 1, color: "var(--sage)" }}>#{r.pickup}</div>
                <div style={{ flex: 1 }}>
                  <div className="t-display" style={{ fontSize: 26, lineHeight: 1.05 }}>{r.name}</div>
                  <div style={{ fontSize: 16, color: "var(--ink-2)", marginTop: 4 }}>{r.item}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* preparando */}
        <div style={{ padding: 24, overflow: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <Dot c="var(--copper)" size={10}/>
            <span className="t-display" style={{ fontSize: 22 }}>Preparando</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {prep.map(r => (
              <div key={r.pickup} style={{
                padding: "10px 14px", borderRadius: 10, background: "var(--paper)",
                border: "1px dashed var(--line)", display: "flex", alignItems: "center", gap: 12,
              }}>
                <div className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 18, color: "var(--ink-3)", width: 40 }}>#{r.pickup}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15 }}>{r.name}</div>
                  <div style={{ fontSize: 12, color: "var(--ink-3)" }}>{r.item}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { KitchenQueue, PickupScreen });
