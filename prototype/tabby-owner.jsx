// tabby-owner.jsx — Owner dashboard: Overview + CRM + Menu mgmt
const { SALES_TODAY, TOP_PRODUCTS, CUSTOMERS, MENU, MENU_CATEGORIES, CLP, BAR } = window.TabbyData;

function OwnerShell({ active, children }) {
  const nav = [
    { id: "overview", l: "Resumen" },
    { id: "sales",    l: "Ventas" },
    { id: "menu",     l: "Carta" },
    { id: "spots",    l: "Mesas y QR" },
    { id: "customers",l: "Clientes" },
    { id: "staff",    l: "Equipo" },
    { id: "settings", l: "Ajustes" },
  ];
  return (
    <div className="tab-paper" style={{ height: "100%", display: "flex", overflow: "hidden" }}>
      {/* sidebar */}
      <aside style={{ width: 200, borderRight: "1px solid var(--line)", padding: 16, display: "flex", flexDirection: "column", gap: 4, background: "var(--bg)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 6px 14px" }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, background: "var(--ink)", color: "var(--paper)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--ff-display)", fontSize: 14 }}>t</div>
          <span className="t-display" style={{ fontSize: 17 }}>tabby</span>
        </div>
        <div style={{ fontFamily: "var(--ff-mono)", fontSize: 9.5, letterSpacing: 0.06, color: "var(--ink-3)", textTransform: "uppercase", padding: "8px 6px 4px" }}>Bar de Cami</div>
        {nav.map(n => (
          <div key={n.id} style={{
            padding: "7px 10px", borderRadius: 8, fontSize: 13,
            background: n.id === active ? "var(--ink)" : "transparent",
            color: n.id === active ? "var(--paper)" : "var(--ink-2)",
            cursor: "pointer", fontWeight: n.id === active ? 500 : 400,
          }}>{n.l}</div>
        ))}
        <div style={{ flex: 1 }}/>
        {/* freemium card */}
        <div style={{ padding: 12, borderRadius: 10, background: "var(--terra-soft)", border: "1px solid oklch(0.86 0.05 38)" }}>
          <div style={{ fontFamily: "var(--ff-mono)", fontSize: 9.5, color: "var(--terra)", letterSpacing: 0.05, textTransform: "uppercase" }}>Plan: Cuaderno</div>
          <div style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 4 }}>284 / 300 órdenes</div>
          <Bar value={284} max={300} c="var(--terra)" h={4}/>
          <div style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 8, lineHeight: 1.35 }}>Quedan <b>16</b> antes del corte mensual.</div>
          <button className="tab-btn tab-btn-terra" style={{ width: "100%", height: 30, fontSize: 11.5, marginTop: 8 }}>Pasar a Bar · $14.900</button>
        </div>
      </aside>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

// ============================================================
// OVERVIEW
// ============================================================
function OwnerOverview() {
  const max = Math.max(...SALES_TODAY.hours.map(h=>h.v));
  return (
    <OwnerShell active="overview">
      <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "baseline", gap: 12 }}>
        <h2 className="t-display" style={{ margin: 0, fontSize: 26 }}>Buenas, Cami.</h2>
        <span style={{ fontSize: 12, color: "var(--ink-3)" }}>sábado 26 de abril · 22:38</span>
        <div style={{ flex: 1 }}/>
        <span className="tab-chip">Hoy</span>
        <span className="tab-chip" style={{ background: "transparent" }}>Esta semana</span>
        <span className="tab-chip" style={{ background: "transparent" }}>Mes</span>
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: 24, display: "flex", flexDirection: "column", gap: 20 }}>
        {/* KPI row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
          <Kpi kicker="ventas hoy" big={CLP(SALES_TODAY.revenue)} delta="+18%" sub="vs sáb. pasado" accent />
          <Kpi kicker="órdenes"     big={SALES_TODAY.orders}      delta="+11"  sub="33 vía app" />
          <Kpi kicker="ticket prom."big={CLP(SALES_TODAY.avgTicket)} delta="+6%" sub="6 personas/mesa" />
          <Kpi kicker="% vía app"   big="61%" delta="+4 pts" sub="meta ≥ 40%" />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16 }}>
          {/* hourly chart */}
          <div className="tab-card" style={{ padding: 18 }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 14 }}>
              <span className="t-display" style={{ fontSize: 18 }}>Curva del día</span>
              <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, color: "var(--ink-3)" }}>órdenes por hora</span>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 140 }}>
              {SALES_TODAY.hours.map(h => (
                <div key={h.h} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <div style={{
                    width: "100%", height: `${(h.v / max) * 110}px`,
                    background: h.h === "22" ? "var(--terra)" : "var(--ink)",
                    borderRadius: "4px 4px 1px 1px", opacity: h.h === "22" ? 1 : 0.85,
                  }}/>
                  <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10, color: "var(--ink-3)" }}>{h.h}</span>
                </div>
              ))}
            </div>
            <hr className="tab-rule" style={{ marginTop: 10 }}/>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 11.5, color: "var(--ink-3)", fontFamily: "var(--ff-mono)" }}>
              <span>peak 22:00 · 94 ítems</span>
              <span>tiempo prep. prom. cocina 11m · barra 4m</span>
            </div>
          </div>

          {/* top products */}
          <div className="tab-card" style={{ padding: 18 }}>
            <div className="t-display" style={{ fontSize: 18, marginBottom: 12 }}>Más vendidos</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {TOP_PRODUCTS.map((p, i) => (
                <div key={p.name}>
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", fontSize: 12.5, marginBottom: 4 }}>
                    <span>{i+1}. {p.name}</span>
                    <span className="t-num" style={{ fontFamily: "var(--ff-mono)", color: "var(--ink-3)" }}>{p.units} · {CLP(p.revenue)}</span>
                  </div>
                  <Bar value={p.revenue} max={TOP_PRODUCTS[0].revenue} c="var(--terra)" h={3}/>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* live activity */}
        <div className="tab-card" style={{ padding: 18 }}>
          <div className="t-display" style={{ fontSize: 18, marginBottom: 10 }}>Pasando ahora</div>
          {[
            { t: "22:37", e: "Pedido enviado · Mesa 7 · 1 tres leches", c: "var(--ink-3)" },
            { t: "22:35", e: "Listo en barra · #47 Mojito 1L (Mesa 7)", c: "var(--sage)" },
            { t: "22:33", e: "Pago recibido · Mesa 4 · $18.400 (efectivo)", c: "var(--ink)" },
            { t: "22:31", e: "Cliente identificado · Sofía L. (recurrente)", c: "var(--copper)" },
            { t: "22:28", e: "Producto agotado · IPA del Sur", c: "var(--status-warn)" },
          ].map((row, i) => (
            <div key={i} style={{ display: "flex", gap: 12, padding: "8px 0", borderTop: i === 0 ? "none" : "1px dashed var(--line-2)", fontSize: 12.5 }}>
              <span style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--ink-3)", width: 44 }}>{row.t}</span>
              <Dot c={row.c} size={6}/>
              <span style={{ flex: 1, color: "var(--ink-2)" }}>{row.e}</span>
            </div>
          ))}
        </div>
      </div>
    </OwnerShell>
  );
}

function Kpi({ kicker, big, delta, sub, accent }) {
  return (
    <div className="tab-card" style={{ padding: 14, background: accent ? "var(--ink)" : "var(--paper)", color: accent ? "var(--paper)" : "var(--ink)", border: accent ? "none" : "1px solid var(--line)" }}>
      <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10, letterSpacing: 0.06, textTransform: "uppercase", opacity: accent ? 0.7 : 1, color: accent ? "var(--paper)" : "var(--ink-3)" }}>{kicker}</div>
      <div className="t-display t-num" style={{ fontSize: 30, lineHeight: 1.05, marginTop: 6 }}>{big}</div>
      <div style={{ fontSize: 11.5, marginTop: 4, color: accent ? "var(--terra-soft)" : "var(--sage)", display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ fontFamily: "var(--ff-mono)" }}>{delta}</span>
        <span style={{ color: accent ? "rgba(255,255,255,0.5)" : "var(--ink-3)" }}>· {sub}</span>
      </div>
    </div>
  );
}

// ============================================================
// CRM
// ============================================================
function OwnerCRM() {
  const segColor = {
    "VIP": "var(--terra)",
    "Recurrente": "var(--copper)",
    "En riesgo": "var(--status-warn)",
    "Nuevo": "var(--sage)",
  };
  return (
    <OwnerShell active="customers">
      <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "baseline", gap: 12 }}>
        <h2 className="t-display" style={{ margin: 0, fontSize: 26 }}>Clientes</h2>
        <span style={{ fontSize: 12, color: "var(--ink-3)" }}>342 perfiles · 38% tasa de captura</span>
        <div style={{ flex: 1 }}/>
        <button className="tab-btn tab-btn-ghost" style={{ height: 32, fontSize: 12 }}>Exportar CSV</button>
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: 24 }}>
        {/* segment cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 18 }}>
          {[
            { l: "VIP", n: 14, sub: "≥ $100k gastados", c: "var(--terra)" },
            { l: "Recurrentes", n: 67, sub: "≥ 5 visitas, < 30 días", c: "var(--copper)" },
            { l: "En riesgo", n: 22, sub: "ausentes > 30 días", c: "var(--status-warn)" },
            { l: "Nuevos", n: 41, sub: "primera visita < 30 días", c: "var(--sage)" },
          ].map(s => (
            <div key={s.l} className="tab-card" style={{ padding: 14, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: s.c }}/>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                <span style={{ fontSize: 12.5, fontWeight: 500 }}>{s.l}</span>
                <span className="t-display t-num" style={{ fontSize: 22, color: s.c, marginLeft: "auto" }}>{s.n}</span>
              </div>
              <div style={{ fontSize: 10.5, color: "var(--ink-3)", marginTop: 4 }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* table */}
        <div className="tab-card" style={{ overflow: "hidden" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "1.4fr 1.1fr 0.6fr 0.9fr 1fr 0.8fr 0.9fr 0.7fr",
            padding: "10px 14px", gap: 8,
            fontFamily: "var(--ff-mono)", fontSize: 10, letterSpacing: 0.06,
            textTransform: "uppercase", color: "var(--ink-3)",
            borderBottom: "1px solid var(--line)",
          }}>
            <span>Nombre</span><span>WhatsApp</span><span>Visitas</span><span>Gastado</span><span>Favorito</span><span>Última</span><span>Segmento</span><span></span>
          </div>
          {CUSTOMERS.map((c, i) => (
            <div key={c.name} style={{
              display: "grid", gridTemplateColumns: "1.4fr 1.1fr 0.6fr 0.9fr 1fr 0.8fr 0.9fr 0.7fr",
              padding: "10px 14px", gap: 8, alignItems: "center", fontSize: 12.5,
              borderTop: i === 0 ? "none" : "1px dashed var(--line-2)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Avatar initial={c.name[0]} color={segColor[c.seg]} size={24} />
                <span>{c.name}</span>
              </div>
              <span style={{ fontFamily: "var(--ff-mono)", color: "var(--ink-2)" }}>{c.phone}</span>
              <span className="t-num" style={{ fontFamily: "var(--ff-mono)" }}>{c.visits}</span>
              <span className="t-num" style={{ fontFamily: "var(--ff-mono)" }}>{CLP(c.spent)}</span>
              <span style={{ color: "var(--ink-2)" }}>{c.fav}</span>
              <span style={{ color: "var(--ink-3)", fontFamily: "var(--ff-mono)", fontSize: 11 }}>{c.last}</span>
              <Pill bg={"transparent"} color={segColor[c.seg]} border={segColor[c.seg]}>{c.seg}</Pill>
              <button className="tab-btn tab-btn-ghost" style={{ height: 26, padding: "0 8px", fontSize: 11 }}>WhatsApp →</button>
            </div>
          ))}
        </div>
      </div>
    </OwnerShell>
  );
}

// ============================================================
// MENU MGMT
// ============================================================
function OwnerMenu() {
  return (
    <OwnerShell active="menu">
      <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "baseline", gap: 12 }}>
        <h2 className="t-display" style={{ margin: 0, fontSize: 26 }}>Carta</h2>
        <span style={{ fontSize: 12, color: "var(--ink-3)" }}>{MENU.length} productos · 6 categorías</span>
        <div style={{ flex: 1 }}/>
        <button className="tab-btn tab-btn-ghost" style={{ height: 32, fontSize: 12 }}>Importar CSV</button>
        <button className="tab-btn tab-btn-primary" style={{ height: 32, fontSize: 12 }}>+ Nuevo producto</button>
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: 24, display: "grid", gridTemplateColumns: "200px 1fr", gap: 20 }}>
        {/* categories */}
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10, letterSpacing: 0.06, textTransform: "uppercase", color: "var(--ink-3)", padding: "4px 6px" }}>Categorías</div>
          {MENU_CATEGORIES.map((c, i) => {
            const count = MENU.filter(m => m.cat === c.id).length;
            return (
              <div key={c.id} style={{
                padding: "8px 10px", borderRadius: 8, fontSize: 13,
                background: i === 1 ? "var(--ink)" : "transparent",
                color: i === 1 ? "var(--paper)" : "var(--ink-2)",
                display: "flex", alignItems: "center", justifyContent: "space-between",
              }}>
                <span>{c.label}</span>
                <span className="t-num" style={{ fontSize: 11, fontFamily: "var(--ff-mono)", opacity: 0.7 }}>{count}</span>
              </div>
            );
          })}
        </div>

        {/* products in "Tragos" */}
        <div>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 10 }}>
            <span className="t-display" style={{ fontSize: 22 }}>Tragos</span>
            <span style={{ fontSize: 11, color: "var(--ink-3)", fontFamily: "var(--ff-mono)" }}>arrastrar para reordenar</span>
          </div>
          <div className="tab-card" style={{ padding: 0, overflow: "hidden" }}>
            {MENU.filter(m => m.cat === "tragos").map((p, i) => (
              <div key={p.id} style={{
                padding: "12px 14px", display: "flex", alignItems: "center", gap: 14,
                borderTop: i === 0 ? "none" : "1px dashed var(--line-2)",
              }}>
                <span style={{ color: "var(--ink-4)", cursor: "grab" }}>⋮⋮</span>
                <ImgPlaceholder w={42} h={42} label="" hue={32} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{p.name}</span>
                    {p.tag && <Pill bg="var(--terra-soft)" color="var(--terra)">compartir</Pill>}
                  </div>
                  <div style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 2 }}>{p.desc}</div>
                </div>
                <span className="tab-chip">→ {p.dest}</span>
                <span className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 13.5, width: 70, textAlign: "right" }}>{CLP(p.price)}</span>
                {/* available toggle */}
                <div style={{
                  width: 36, height: 22, borderRadius: 999,
                  background: p.id === "term" ? "var(--bg-2)" : "var(--sage)",
                  padding: 2, position: "relative", border: "1px solid var(--line-2)",
                }}>
                  <div style={{
                    width: 16, height: 16, borderRadius: 999, background: "white",
                    marginLeft: p.id === "term" ? 0 : 14,
                    transition: "margin .15s",
                    boxShadow: "0 1px 2px rgba(0,0,0,.2)",
                  }}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </OwnerShell>
  );
}

// ============================================================
// PLAN / BILLING — freemium status + upgrade
// ============================================================
function OwnerPlan() {
  const used = 412;
  const cap  = 500;
  const pct  = Math.min(100, (used/cap)*100);
  return (
    <OwnerShell active="overview">
      <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--line)" }}>
        <div className="tab-note-tag" style={{ marginBottom: 6 }}>plan & facturación</div>
        <h2 className="t-display" style={{ margin: 0, fontSize: 26 }}>Tu plan</h2>
      </div>
      <div style={{ flex: 1, overflow: "auto", padding: 24, display: "flex", flexDirection: "column", gap: 18 }}>

        {/* Cap warning */}
        <div className="tab-card" style={{ padding: 18, border: "1px solid oklch(0.85 0.07 75)", background: "var(--amber-soft)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 8, height: 8, borderRadius: 999, background: "var(--copper)" }}/>
            <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, letterSpacing: 0.06, textTransform: "uppercase", color: "var(--copper)" }}>se acerca al límite</div>
            <div style={{ flex: 1 }}/>
            <span style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--ink-3)" }}>quedan 4 días del ciclo</span>
          </div>
          <div className="t-display" style={{ fontSize: 22, marginTop: 8, lineHeight: 1.2 }}>
            Vas en <b className="t-num">{used}</b>/{cap} órdenes este mes.
          </div>
          <div style={{ height: 8, borderRadius: 999, background: "var(--paper)", overflow: "hidden", marginTop: 12, border: "1px solid var(--line)" }}>
            <div style={{ height: "100%", width: `${pct}%`, background: "var(--copper)", borderRadius: 999 }}/>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontFamily: "var(--ff-mono)", fontSize: 10.5, color: "var(--ink-3)" }}>
            <span>0</span><span>{cap}</span>
          </div>
          <div style={{ marginTop: 12, fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.5 }}>
            Cuando llegues al tope, tu carta sigue funcionando — pero las nuevas órdenes vía QR pausan hasta el próximo ciclo o hasta upgrade. Tu garzón puede seguir cobrando manual.
          </div>
        </div>

        {/* plans */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {[
            {
              name: "Gratis",
              price: "$0",
              sub: "para probar",
              features: ["1 mesa activa","500 órdenes/mes","CRM básico","branding Tabby"],
              current: true,
            },
            {
              name: "Bar",
              price: "$24.900",
              sub: "/mes · CLP",
              features: ["Hasta 8 mesas","Órdenes ilimitadas","CRM + segmentos","Tu logo en la cuenta","Soporte por WhatsApp"],
              recommended: true,
            },
            {
              name: "Bar Pro",
              price: "$49.900",
              sub: "/mes · CLP",
              features: ["Mesas ilimitadas","Multi-local","Reportes avanzados","Integración Bsale","SLA 24h"],
            },
          ].map(p => (
            <div key={p.name} className="tab-card" style={{
              padding: 18,
              border: p.recommended ? "2px solid var(--terra)" : "1px solid var(--line)",
              background: p.recommended ? "var(--paper)" : "var(--paper)",
              position: "relative",
            }}>
              {p.recommended && (
                <div style={{ position: "absolute", top: -10, left: 16, padding: "2px 8px", background: "var(--terra)", color: "white", fontFamily: "var(--ff-mono)", fontSize: 10, letterSpacing: 0.05, textTransform: "uppercase", borderRadius: 999 }}>recomendado</div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <div className="t-display" style={{ fontSize: 22 }}>{p.name}</div>
                {p.current && <Pill bg="var(--bg-2)" color="var(--ink-3)">Plan actual</Pill>}
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 10 }}>
                <span className="t-display t-num" style={{ fontSize: 32 }}>{p.price}</span>
                <span style={{ fontSize: 12, color: "var(--ink-3)" }}>{p.sub}</span>
              </div>
              <ul style={{ margin: "14px 0 0", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 7 }}>
                {p.features.map(f => (
                  <li key={f} style={{ fontSize: 12.5, color: "var(--ink-2)", display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <svg width="12" height="12" viewBox="0 0 12 12" style={{ marginTop: 3, flexShrink: 0 }}><path d="M2 6.5l2.5 2.5L10 3.5" stroke={p.recommended ? "var(--terra)" : "var(--ink)"} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button className={`tab-btn ${p.recommended ? "tab-btn-terra" : p.current ? "tab-btn-ghost" : "tab-btn-primary"}`} style={{ width: "100%", marginTop: 16, height: 40 }} disabled={p.current}>
                {p.current ? "Plan actual" : p.recommended ? "Subir a Bar" : "Elegir Bar Pro"}
              </button>
            </div>
          ))}
        </div>

        <div style={{ fontSize: 11.5, color: "var(--ink-3)", textAlign: "center", fontFamily: "var(--ff-mono)" }}>
          Sin contrato · podés bajar de plan cuando quieras · facturación con boleta SII
        </div>
      </div>
    </OwnerShell>
  );
}

Object.assign(window, { OwnerOverview, OwnerCRM, OwnerMenu, OwnerPlan });
