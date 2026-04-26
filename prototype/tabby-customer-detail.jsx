// tabby-customer-detail.jsx — Owner: single customer profile (Sofía)
const { CLP } = window.TabbyData;

function OwnerCustomerDetail() {
  const c = {
    name: "Sofía L.",
    phone: "+56 9 3344 2218",
    email: "sofia.lillo@gmail.com",
    seg: "En riesgo",
    visits: 6,
    spent: 73900,
    avgTicket: 12317,
    lastVisit: "hace 41 días",
    firstVisit: "hace 8 meses",
    fav: "Mojito",
    consents: { identity: true, marketing: true },
  };
  const visits = [
    { date: "16 mar", time: "21:42", spot: "Mesa 7", total: 14200, items: ["Mojito (jarra)","Tabla quesos · ½"], status: "snippet" },
    { date: "02 mar", time: "23:18", spot: "B1",     total:  9400, items: ["Mojito","Pisco Sour"] },
    { date: "14 feb", time: "20:55", spot: "Mesa 4", total: 18900, items: ["Mojito (jarra)","Lomo a lo pobre","Tres leches"] },
    { date: "27 ene", time: "22:30", spot: "Mesa 7", total: 11200, items: ["Mojito","Papas bravas"] },
    { date: "04 ene", time: "21:10", spot: "Mesa 2", total:  8400, items: ["Pisco Sour","Empanadas"] },
    { date: "21 dic", time: "00:14", spot: "Mesa 7", total: 11800, items: ["Mojito (jarra)"] },
  ];
  const months = ["sep","oct","nov","dic","ene","feb","mar","abr"];
  const trend  = [1, 2, 0, 1, 1, 1, 1, 0];
  return (
    <OwnerShell active="customers">
      <div style={{ padding: "14px 24px", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 12 }}>
        <a href="#" style={{ fontSize: 13, color: "var(--ink-3)", textDecoration: "none" }}>← Clientes</a>
        <span style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--ink-3)" }}>/ {c.name}</span>
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: 24, display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 18 }}>

        {/* main column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* identity card */}
          <div className="tab-card" style={{ padding: 22, display: "flex", gap: 18, alignItems: "center" }}>
            <div style={{ width: 64, height: 64, borderRadius: 999, background: "var(--terra-soft)", color: "var(--terra)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--ff-display)", fontSize: 30 }}>S</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <h2 className="t-display" style={{ margin: 0, fontSize: 28 }}>{c.name}</h2>
                <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, padding: "2px 8px", borderRadius: 999, background: "var(--amber-soft)", color: "var(--copper)", letterSpacing: 0.05, textTransform: "uppercase" }}>● {c.seg}</span>
              </div>
              <div style={{ fontSize: 13, color: "var(--ink-3)", marginTop: 4 }}>{c.phone} · {c.email}</div>
              <div style={{ fontSize: 11.5, color: "var(--ink-4)", marginTop: 4, fontFamily: "var(--ff-mono)" }}>cliente desde {c.firstVisit} · última visita {c.lastVisit}</div>
            </div>
            <button className="tab-btn tab-btn-terra" style={{ height: 38, fontSize: 13 }}>
              <svg width="14" height="14" viewBox="0 0 14 14" style={{ marginRight: 2 }}><path d="M2 12l1.5-3.5A5 5 0 1 1 7 12L2 12z" stroke="white" strokeWidth="1.4" fill="none" strokeLinejoin="round"/></svg>
              WhatsApp
            </button>
            <button className="tab-btn tab-btn-ghost" style={{ height: 38, fontSize: 13 }}>···</button>
          </div>

          {/* stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
            {[
              { k: "visitas", v: c.visits,        s: "total" },
              { k: "gastado", v: CLP(c.spent),    s: "histórico" },
              { k: "ticket prom.", v: CLP(c.avgTicket), s: "todas las visitas" },
              { k: "favorito", v: c.fav,          s: "más pedido" },
            ].map(s => (
              <div key={s.k} className="tab-card" style={{ padding: 14 }}>
                <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10, letterSpacing: 0.05, textTransform: "uppercase", color: "var(--ink-3)" }}>{s.k}</div>
                <div className="t-display" style={{ fontSize: 22, marginTop: 4, lineHeight: 1.1 }}>{s.v}</div>
                <div style={{ fontSize: 10.5, color: "var(--ink-4)", fontFamily: "var(--ff-mono)", marginTop: 2 }}>{s.s}</div>
              </div>
            ))}
          </div>

          {/* trend */}
          <div className="tab-card" style={{ padding: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
              <span className="t-display" style={{ fontSize: 18 }}>Frecuencia · últimos 8 meses</span>
              <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, color: "var(--copper)" }}>● viene cada vez menos</span>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 90 }}>
              {trend.map((v, i) => (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                  <div style={{ width: "70%", height: `${Math.max(v * 30, 4)}px`, background: i >= 5 ? "var(--copper)" : "var(--ink)", opacity: v === 0 ? 0.15 : 1, borderRadius: "3px 3px 1px 1px" }}/>
                  <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10, color: "var(--ink-3)" }}>{months[i]}</span>
                </div>
              ))}
            </div>
            <hr className="tab-rule" style={{ marginTop: 14 }}/>
            <div style={{ marginTop: 10, fontSize: 12, color: "var(--ink-2)", lineHeight: 1.5 }}>
              No vino las últimas 6 semanas. Tabby la marcó como <b>en riesgo</b> automáticamente. Buen momento para mandar un mensaje.
            </div>
          </div>

          {/* visit history */}
          <div className="tab-card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--line-2)" }}>
              <span className="t-display" style={{ fontSize: 18 }}>Historial</span>
              <span style={{ marginLeft: 8, fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--ink-3)" }}>{visits.length} visitas</span>
            </div>
            {visits.map((v, i) => (
              <div key={i} style={{
                padding: "12px 18px", display: "flex", alignItems: "center", gap: 14,
                borderTop: i === 0 ? "none" : "1px dashed var(--line-2)",
              }}>
                <div style={{ width: 64 }}>
                  <div style={{ fontFamily: "var(--ff-mono)", fontSize: 12 }}>{v.date}</div>
                  <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10, color: "var(--ink-3)" }}>{v.time}</div>
                </div>
                <div style={{ width: 60, fontSize: 11, color: "var(--ink-3)", fontFamily: "var(--ff-mono)" }}>{v.spot}</div>
                <div style={{ flex: 1, fontSize: 12.5, color: "var(--ink-2)" }}>{v.items.join(" · ")}</div>
                <div className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 13 }}>{CLP(v.total)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* sidebar */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* compose msg */}
          <div className="tab-card" style={{ padding: 16, background: "var(--terra-soft)", border: "1px solid oklch(0.85 0.06 38)" }}>
            <div className="t-display" style={{ fontSize: 17 }}>Mensaje sugerido</div>
            <div style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 2, fontFamily: "var(--ff-mono)" }}>WhatsApp · personalizado</div>
            <div style={{ marginTop: 12, padding: 12, borderRadius: 10, background: "var(--paper)", border: "1px solid var(--line)", fontSize: 13, lineHeight: 1.5, color: "var(--ink-2)" }}>
              "Hola Sofía, soy Cami del bar 🍹. Tenemos una nueva carta de mojitos esta semana — ¿te das una vuelta? Te invito el primero."
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
              {["+ código de descuento","+ enlace al menú","reescribir"].map(t => (
                <button key={t} className="tab-chip" style={{ background: "var(--paper)", cursor: "pointer", border: "1px solid var(--line)" }}>{t}</button>
              ))}
            </div>
            <button className="tab-btn tab-btn-terra" style={{ width: "100%", marginTop: 12, height: 40 }}>Enviar por WhatsApp</button>
          </div>

          {/* consents */}
          <div className="tab-card" style={{ padding: 16 }}>
            <div className="t-display" style={{ fontSize: 17 }}>Consentimientos</div>
            <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { l: "Guardar datos de identidad", v: c.consents.identity, sub: "nombre, contacto, historial" },
                { l: "Recibir mensajes del bar", v: c.consents.marketing, sub: "WhatsApp · novedades" },
              ].map(x => (
                <div key={x.l} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 0", borderTop: "1px dashed var(--line-2)" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13 }}>{x.l}</div>
                    <div style={{ fontSize: 10.5, color: "var(--ink-3)", fontFamily: "var(--ff-mono)" }}>{x.sub}</div>
                  </div>
                  <div style={{ width: 36, height: 20, borderRadius: 999, background: x.v ? "var(--terra)" : "var(--line)", position: "relative", flexShrink: 0 }}>
                    <div style={{ position: "absolute", top: 2, left: x.v ? 18 : 2, width: 16, height: 16, borderRadius: 999, background: "white" }}/>
                  </div>
                </div>
              ))}
            </div>
            <div className="tab-note" style={{ marginTop: 10, lineHeight: 1.5 }}>
              Sofía puede revocar su consentimiento desde su próxima visita. Ley 19.628 · Tabby cumple por defecto.
            </div>
          </div>

          {/* danger zone */}
          <div className="tab-card" style={{ padding: 16, border: "1px dashed var(--line)" }}>
            <div className="t-display" style={{ fontSize: 15, color: "var(--ink-2)" }}>Zona delicada</div>
            <button className="tab-btn tab-btn-ghost" style={{ width: "100%", marginTop: 8, height: 36, fontSize: 12.5, color: "var(--copper)", borderColor: "oklch(0.85 0.07 45)" }}>
              Borrar todos los datos de Sofía
            </button>
          </div>
        </div>
      </div>
    </OwnerShell>
  );
}

Object.assign(window, { OwnerCustomerDetail });
