// tabby-staff.jsx — Waiter dashboard + tab detail + cobrar
// Lives inside a tablet/landscape browser frame.

const { TABS, SUBS, ITEMS, MENU_CATEGORIES, CLP, BAR } = window.TabbyData;

// ---------- staff dashboard ----------
function StaffDashboard() {
  const requesting = TABS.filter(t => t.requesting);
  const tables     = TABS.filter(t => t.type === "table");
  const bar        = TABS.filter(t => t.type === "bar");

  return (
    <div className="tab-paper" style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* top bar */}
      <div style={{
        padding: "12px 22px", borderBottom: "1px solid var(--line)",
        display: "flex", alignItems: "center", gap: 14, background: "var(--paper)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, background: "var(--ink)", color: "var(--paper)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--ff-display)", fontSize: 14 }}>t</div>
          <span className="t-display" style={{ fontSize: 18 }}>{BAR.name}</span>
        </div>
        <span style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--ink-3)" }}>· Garzón: Cami · 22:38</span>
        <div style={{ flex: 1 }}/>
        <Pill bg="var(--sage-soft)" color="var(--sage)" border="oklch(0.85 0.04 145)">● en línea</Pill>
        <Pill bg="var(--bg-2)" color="var(--ink-2)">8 mesas activas</Pill>
        <button style={{
          width: 34, height: 34, borderRadius: 999, border: "1px solid var(--line)",
          background: "var(--paper)", cursor: "pointer", position: "relative",
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14" style={{ display: "block", margin: "auto" }}>
            <path d="M3 5a4 4 0 0 1 8 0v2l1 2H2l1-2V5Z" stroke="var(--ink)" fill="none" strokeWidth="1.3"/>
            <path d="M5.5 11a1.5 1.5 0 0 0 3 0" stroke="var(--ink)" fill="none" strokeWidth="1.3"/>
          </svg>
          <span style={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, background: "var(--terra)", borderRadius: 999, border: "1.5px solid var(--paper)" }}/>
        </button>
      </div>

      {/* body */}
      <div style={{ flex: 1, overflow: "auto", padding: 20, display: "flex", flexDirection: "column", gap: 18 }}>

        {/* requesting bill — alert lane */}
        {requesting.length > 0 && (
          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8 }}>
              <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, letterSpacing: 0.06, textTransform: "uppercase", color: "var(--terra)" }}>● Pidiendo cuenta</span>
              <span style={{ fontSize: 11, color: "var(--ink-3)" }}>Acción requerida</span>
            </div>
            {requesting.map(t => (
              <div key={t.id} style={{
                padding: "12px 14px", borderRadius: 12,
                background: "linear-gradient(180deg, var(--terra-soft), var(--paper))",
                border: "1px solid var(--terra)",
                display: "flex", alignItems: "center", gap: 14,
              }}>
                <div className="t-display" style={{ fontSize: 22 }}>{t.spot}</div>
                <span className="tab-chip">{t.guests} 👥</span>
                <span className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 14 }}>{CLP(t.total)}</span>
                <span style={{ fontSize: 12, color: "var(--ink-2)" }}>esperando hace {t.waitMin} min</span>
                <div style={{ flex: 1 }}/>
                <button className="tab-btn tab-btn-terra" style={{ height: 36, padding: "0 14px", fontSize: 13 }}>Cobrar →</button>
              </div>
            ))}
          </div>
        )}

        {/* tables grid */}
        <div>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, letterSpacing: 0.06, textTransform: "uppercase", color: "var(--ink-3)" }}>Mesas · Salón</span>
            <span style={{ fontSize: 11, color: "var(--ink-3)" }}>{tables.filter(t=>t.status!=="free").length} ocupadas · {tables.filter(t=>t.status==="free").length} libres</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
            {tables.map(t => <TabCard key={t.id} t={t} highlight={t.spot === "Mesa 7"} />)}
          </div>
        </div>

        {/* bar */}
        <div>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, letterSpacing: 0.06, textTransform: "uppercase", color: "var(--ink-3)" }}>Barra</span>
            <span style={{ fontSize: 11, color: "var(--ink-3)" }}>2 de 6 ocupadas</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
            {bar.map(t => <TabCard key={t.id} t={t} />)}
          </div>
        </div>

        {/* listos para llevar */}
        <div>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, letterSpacing: 0.06, textTransform: "uppercase", color: "var(--sage)" }}>● Listo para llevar a mesa</span>
          </div>
          <div className="tab-card" style={{ padding: 12, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 4px" }}>
              <span className="t-display" style={{ fontSize: 18, width: 60 }}>Mesa 7</span>
              <span style={{ fontSize: 13 }}>1× Papas bravas</span>
              <Pill color="var(--sage)" bg="var(--sage-soft)">listo en barra · #45</Pill>
              <div style={{ flex: 1 }}/>
              <button className="tab-btn tab-btn-ghost" style={{ height: 30, padding: "0 12px", fontSize: 12 }}>Marcar entregado</button>
            </div>
            <hr className="tab-rule"/>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 4px" }}>
              <span className="t-display" style={{ fontSize: 18, width: 60 }}>B1</span>
              <span style={{ fontSize: 13 }}>1× IPA del Sur</span>
              <Pill color="var(--sage)" bg="var(--sage-soft)">listo en barra · #46</Pill>
              <div style={{ flex: 1 }}/>
              <button className="tab-btn tab-btn-ghost" style={{ height: 30, padding: "0 12px", fontSize: 12 }}>Marcar entregado</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function TabCard({ t, highlight }) {
  const free = t.status === "free";
  return (
    <div style={{
      padding: 12, borderRadius: 12,
      background: free ? "transparent" : "var(--paper)",
      border: highlight ? "1.5px solid var(--ink)"
            : free ? "1px dashed var(--line)" : "1px solid var(--line)",
      minHeight: 78, display: "flex", flexDirection: "column", gap: 4,
      opacity: free ? 0.65 : 1,
    }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <span className="t-display" style={{ fontSize: 18 }}>{t.spot}</span>
        {!free && <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10, color: "var(--ink-3)" }}>{t.opened}</span>}
      </div>
      {free ? (
        <div style={{ fontSize: 11.5, color: "var(--ink-3)", fontFamily: "var(--ff-mono)" }}>libre</div>
      ) : (
        <>
          <div className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 14 }}>{CLP(t.total)}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 10.5, color: "var(--ink-3)" }}>{t.guests} 👥</span>
            {t.label && <Pill bg="var(--bg-2)" color="var(--ink-2)" >{t.label}</Pill>}
          </div>
        </>
      )}
    </div>
  );
}

// ---------- tab detail (Mesa 7) ----------
function StaffTabDetail() {
  return (
    <div className="tab-paper" style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* sub bar */}
      <div style={{ padding: "12px 22px", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 12 }}>
        <button style={{ width: 28, height: 28, borderRadius: 8, border: "1px solid var(--line)", background: "var(--paper)", cursor: "pointer", color: "var(--ink-2)" }}>←</button>
        <div className="t-display" style={{ fontSize: 22 }}>Mesa 7</div>
        <Pill bg="var(--bg-2)" color="var(--ink-2)">Cumpleaños Pau</Pill>
        <span style={{ fontSize: 12, color: "var(--ink-3)" }}>abierto 21:14 · {SUBS.length} sub-cuentas</span>
        <div style={{ flex: 1 }}/>
        <button className="tab-btn tab-btn-ghost" style={{ height: 32, padding: "0 12px", fontSize: 12 }}>Mover</button>
        <button className="tab-btn tab-btn-ghost" style={{ height: 32, padding: "0 12px", fontSize: 12 }}>+ Ítem manual</button>
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: 20, display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 18 }}>
        {/* sub-accounts column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, letterSpacing: 0.06, textTransform: "uppercase", color: "var(--ink-3)" }}>Sub-cuentas</div>
          {SUBS.map(s => {
            const personal = ITEMS.filter(i => i.sub === s.id).reduce((a,i)=>a+i.price*i.qty,0);
            const shared   = ITEMS.filter(i => i.shared_among && i.shared_among.includes(s.id)).reduce((a,i)=>a+(i.price*i.qty)/i.shared_among.length, 0);
            const total = personal + shared;
            return (
              <div key={s.id} className="tab-card" style={{ padding: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Avatar initial={s.initial} color={s.color} size={32} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{s.name}</div>
                    <div style={{ fontSize: 10.5, color: "var(--ink-3)", fontFamily: "var(--ff-mono)" }}>
                      personal {CLP(personal)} · compartido {CLP(shared)}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="t-num" style={{ fontFamily: "var(--ff-display)", fontSize: 22 }}>{CLP(total)}</div>
                  </div>
                  <button className="tab-btn tab-btn-primary" style={{ height: 34, padding: "0 14px", fontSize: 12.5 }}>Cobrar</button>
                </div>
              </div>
            );
          })}

          {/* totals strip */}
          <div style={{ marginTop: 6, padding: 12, borderRadius: 12, background: "var(--ink)", color: "var(--paper)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, letterSpacing: 0.06, textTransform: "uppercase", opacity: 0.7 }}>Total tab</div>
              <div className="t-display t-num" style={{ fontSize: 28, lineHeight: 1, marginTop: 2 }}>{CLP(73500)}</div>
            </div>
            <button className="tab-btn" style={{ background: "var(--terra)", color: "white", height: 38, fontSize: 13 }}>Cerrar mesa</button>
          </div>
        </div>

        {/* items column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, letterSpacing: 0.06, textTransform: "uppercase", color: "var(--ink-3)" }}>Ítems del pedido</div>
          <div className="tab-card" style={{ padding: 0, overflow: "hidden" }}>
            {ITEMS.map((it, i) => {
              const owner = it.sub ? SUBS.find(s => s.id === it.sub) : null;
              return (
                <div key={it.id} style={{
                  padding: "9px 12px", borderTop: i === 0 ? "none" : "1px dashed var(--line-2)",
                  display: "flex", alignItems: "center", gap: 8,
                }}>
                  <span style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--ink-3)", width: 36 }}>{it.sentAt}</span>
                  <span style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--ink-3)", width: 18 }}>{it.qty}×</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.name}</div>
                    <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 2 }}>
                      {owner ? (
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 10.5, color: "var(--ink-3)" }}>
                          <span style={{ width: 6, height: 6, borderRadius: 999, background: owner.color }}/> {owner.name}
                        </span>
                      ) : (
                        <span style={{ fontSize: 10.5, color: "var(--ink-3)", fontFamily: "var(--ff-mono)" }}>÷ {it.shared_among.length} compartido</span>
                      )}
                      <span style={{ fontSize: 10.5, color: "var(--ink-4)" }}>·</span>
                      <span style={{ fontSize: 10.5, color: "var(--ink-3)", fontFamily: "var(--ff-mono)" }}>{it.origin === "staff" ? "manual" : "app"}</span>
                    </div>
                  </div>
                  <StatusPill status={it.status} mini />
                  <span className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 12, width: 56, textAlign: "right" }}>{CLP(it.price * it.qty)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- cobrar modal (focused) ----------
function StaffCobrar() {
  const sub = SUBS[0]; // Carla
  const total = 21075;
  return (
    <div style={{ position: "relative", height: "100%", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "var(--bg-2)", opacity: 0.7 }}/>
      <div style={{
        position: "absolute", left: "50%", top: "50%",
        transform: "translate(-50%, -50%)",
        width: 460, background: "var(--paper)",
        borderRadius: 18, padding: 24, boxShadow: "var(--sh-3)",
        border: "1px solid var(--line)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <Avatar initial={sub.initial} color={sub.color} size={40} />
          <div style={{ flex: 1 }}>
            <div className="t-display" style={{ fontSize: 22, lineHeight: 1 }}>Cobrar a {sub.name}</div>
            <div style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 2 }}>Mesa 7 · sub-cuenta #1</div>
          </div>
          <span style={{ fontSize: 14, color: "var(--ink-3)" }}>×</span>
        </div>

        {/* totals breakdown */}
        <div style={{ background: "var(--bg-2)", borderRadius: 12, padding: 14, fontSize: 13 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ color: "var(--ink-2)" }}>Personal</span>
            <span className="t-num" style={{ fontFamily: "var(--ff-mono)" }}>{CLP(11000)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ color: "var(--ink-2)" }}>Compartido (÷4)</span>
            <span className="t-num" style={{ fontFamily: "var(--ff-mono)" }}>{CLP(10075)}</span>
          </div>
          <hr className="tab-rule" style={{ margin: "8px 0" }}/>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span className="t-display" style={{ fontSize: 16 }}>Subtotal</span>
            <span className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 16 }}>{CLP(total)}</span>
          </div>
        </div>

        {/* tip selector */}
        <div style={{ marginTop: 14 }}>
          <div style={{ fontSize: 12, color: "var(--ink-3)", marginBottom: 6, fontFamily: "var(--ff-mono)", letterSpacing: 0.04, textTransform: "uppercase" }}>Propina</div>
          <div style={{ display: "flex", gap: 6 }}>
            {[
              { l: "Sin", v: 0 },
              { l: "5%", v: 5, },
              { l: "10%", v: 10, sel: true },
              { l: "15%", v: 15 },
              { l: "Personalizada", v: -1 },
            ].map(t => (
              <button key={t.l} style={{
                flex: 1, height: 36, borderRadius: 8, fontSize: 12.5,
                border: t.sel ? "1.5px solid var(--ink)" : "1px solid var(--line)",
                background: t.sel ? "var(--paper)" : "transparent",
                fontWeight: t.sel ? 600 : 400, cursor: "pointer", color: "var(--ink)",
              }}>{t.l}</button>
            ))}
          </div>
        </div>

        {/* method */}
        <div style={{ marginTop: 14 }}>
          <div style={{ fontSize: 12, color: "var(--ink-3)", marginBottom: 6, fontFamily: "var(--ff-mono)", letterSpacing: 0.04, textTransform: "uppercase" }}>Método</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 6 }}>
            {[
              { l: "Efectivo", sel: true },
              { l: "Tarjeta" },
              { l: "Transferencia" },
              { l: "Otro" },
            ].map(m => (
              <button key={m.l} style={{
                height: 44, borderRadius: 10, fontSize: 13.5,
                border: m.sel ? "1.5px solid var(--ink)" : "1px solid var(--line)",
                background: m.sel ? "var(--terra-soft)" : "transparent",
                cursor: "pointer", color: "var(--ink)",
              }}>{m.l}</button>
            ))}
          </div>
        </div>

        {/* total + cta */}
        <div style={{ marginTop: 18, padding: "12px 14px", borderRadius: 12, background: "var(--ink)", color: "var(--paper)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, opacity: 0.7, textTransform: "uppercase", letterSpacing: 0.05 }}>Total a cobrar</div>
            <div className="t-display t-num" style={{ fontSize: 26, lineHeight: 1, marginTop: 2 }}>{CLP(total + Math.round(total * 0.1))}</div>
          </div>
          <button className="tab-btn" style={{ background: "var(--terra)", color: "white", height: 44, padding: "0 22px", fontSize: 14 }}>
            Confirmar cobro
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// MANUAL ORDER ENTRY — bartender takes a walk-in / phone order
// ============================================================
function StaffManualOrder() {
  const cats = MENU_CATEGORIES.slice(0, 5);
  const items = [
    { id: "m1", n: "Pisco Sour clásico", p: 5500, cat: "Tragos" },
    { id: "m2", n: "Mojito (jarra 1L)",   p: 12900, cat: "Tragos" },
    { id: "m3", n: "Negroni",             p: 6200,  cat: "Tragos" },
    { id: "m4", n: "Caipirinha",          p: 5400,  cat: "Tragos" },
    { id: "m5", n: "Gin tonic Hendrick's",p: 7200,  cat: "Tragos" },
    { id: "m6", n: "Papas bravas",        p: 5400,  cat: "Para picar" },
    { id: "m7", n: "Tabla de quesos",     p: 9800,  cat: "Para picar" },
    { id: "m8", n: "Empanadas (3u)",      p: 4500,  cat: "Para picar" },
    { id: "m9", n: "Heineken 0.0",        p: 3500,  cat: "Cervezas" },
  ];
  const cart = [
    { name: "Negroni", qty: 1, price: 6200 },
    { name: "Empanadas (3u)", qty: 1, price: 4500 },
  ];
  const total = cart.reduce((s,i)=>s+i.qty*i.price, 0);
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      <div style={{
        padding: "14px 22px", borderBottom: "1px solid var(--line)", background: "var(--paper)",
        display: "flex", alignItems: "center", gap: 14,
      }}>
        <a href="#" style={{ fontSize: 13, color: "var(--ink-3)", textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>← Tabs</a>
        <div style={{ flex: 1 }}>
          <div className="t-display" style={{ fontSize: 22, lineHeight: 1.1 }}>Pedido manual</div>
          <div style={{ fontSize: 11.5, color: "var(--ink-3)", fontFamily: "var(--ff-mono)" }}>walk-in / por teléfono · garzón ingresa</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--ink-3)" }}>asignar a</span>
          <select style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid var(--line)", fontSize: 13, fontFamily: "var(--ff-body)", background: "var(--paper)" }}>
            <option>Mesa 7 · sub-cuenta de Carla</option>
            <option>Mesa 7 · nueva sub-cuenta</option>
            <option>Barra · cuenta nueva</option>
            <option>Mesa 4</option>
          </select>
        </div>
      </div>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 360px", minHeight: 0 }}>
        {/* menu picker */}
        <div style={{ padding: "16px 22px", overflow: "auto" }}>
          <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
            {cats.map((c,i) => (
              <button key={c.id} style={{
                padding: "7px 13px", borderRadius: 999, fontSize: 12.5,
                border: i === 0 ? "1.5px solid var(--ink)" : "1px solid var(--line)",
                background: i === 0 ? "var(--paper)" : "transparent",
                fontWeight: i === 0 ? 600 : 400, cursor: "pointer", color: "var(--ink)",
              }}>{c.label}</button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
            {items.map(it => (
              <button key={it.id} className="tab-card" style={{
                padding: 12, textAlign: "left", cursor: "pointer", border: "1px solid var(--line)",
                background: "var(--paper)", display: "flex", flexDirection: "column", gap: 4,
              }}>
                <div style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.2 }}>{it.n}</div>
                <div style={{ fontSize: 10.5, color: "var(--ink-3)", fontFamily: "var(--ff-mono)" }}>{it.cat}</div>
                <div className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 12.5, marginTop: "auto" }}>{CLP(it.p)}</div>
              </button>
            ))}
          </div>
        </div>

        {/* cart sidebar */}
        <div style={{ borderLeft: "1px solid var(--line)", background: "var(--paper)", display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--line)" }}>
            <div className="t-display" style={{ fontSize: 18 }}>Carrito</div>
            <div style={{ fontSize: 11, color: "var(--ink-3)", fontFamily: "var(--ff-mono)" }}>2 items</div>
          </div>
          <div style={{ flex: 1, overflow: "auto", padding: "10px 14px" }}>
            {cart.map((c, i) => (
              <div key={i} style={{
                padding: "10px 0", borderBottom: i === cart.length-1 ? "none" : "1px dashed var(--line-2)",
                display: "flex", alignItems: "center", gap: 8,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, border: "1px solid var(--line)", borderRadius: 999, padding: "1px 5px" }}>
                  <button style={{ width: 20, height: 20, borderRadius: 999, border: "none", background: "transparent" }}>−</button>
                  <span className="t-num" style={{ fontSize: 12, fontFamily: "var(--ff-mono)" }}>{c.qty}</span>
                  <button style={{ width: 20, height: 20, borderRadius: 999, border: "none", background: "var(--ink)", color: "var(--paper)", fontSize: 12 }}>+</button>
                </div>
                <div style={{ flex: 1, fontSize: 12.5 }}>{c.name}</div>
                <span className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 12 }}>{CLP(c.qty * c.price)}</span>
              </div>
            ))}
          </div>
          <div style={{ padding: 14, borderTop: "1px solid var(--line)", background: "var(--bg-2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 13.5 }}>
              <span style={{ color: "var(--ink-2)" }}>Total</span>
              <span className="t-num t-display" style={{ fontFamily: "var(--ff-mono)", fontSize: 18 }}>{CLP(total)}</span>
            </div>
            <button className="tab-btn tab-btn-terra" style={{ width: "100%", height: 44 }}>Enviar a cocina</button>
            <button className="tab-btn tab-btn-ghost" style={{ width: "100%", height: 36, marginTop: 6, fontSize: 12.5 }}>Enviar y cobrar ahora</button>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { StaffDashboard, StaffTabDetail, StaffCobrar, StaffManualOrder });
