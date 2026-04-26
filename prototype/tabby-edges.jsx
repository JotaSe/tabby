// tabby-edges.jsx — edge cases & error states

const { BAR, MENU_CATEGORIES, SUBS, CLP } = window.TabbyData;

// ============================================================
// EDGE 1 — Item 86'd / out of stock (customer menu state)
// ============================================================
function EdgeCustomerSoldOut() {
  const items = [
    { name: "Pisco Sour clásico",     desc: "Pisco Alto del Carmen, limón de Pica.", price: 5500, available: true },
    { name: "Mojito (jarra 1L)",      desc: "Ron, menta, lima, soda.",                price: 12900, available: true,  badge: "para compartir" },
    { name: "IPA del Sur",            desc: "Botella 330cc, lúpulo cítrico.",         price: 4500, available: false, reason: "se acabó · vuelve mañana" },
    { name: "Negroni",                desc: "Campari, gin, vermouth rosso.",          price: 6500, available: true },
    { name: "Ceviche del día",        desc: "Reineta, cebolla morada, cilantro.",     price: 8900, available: false, reason: "agotado · vuelve a las 23:30" },
    { name: "Tabla de quesos",        desc: "Tres quesos del sur, miel, frutos secos.", price: 11900, available: true },
  ];
  return (
    <div className="tab-paper" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "14px 18px 6px" }}>
        <div className="tab-note-tag">menú · estado real</div>
        <h1 className="t-display" style={{ fontSize: 28, lineHeight: 1.1, margin: "6px 0 2px" }}>Carta</h1>
        <div style={{ fontSize: 12, color: "var(--ink-3)" }}>Bar de Cami · Mesa 7</div>
      </div>
      <div style={{ flex: 1, overflow: "auto", padding: "10px 18px 18px" }}>
        <div className="t-display" style={{ fontSize: 18, marginTop: 8, marginBottom: 8 }}>Tragos & cervezas</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {items.map(it => (
            <div key={it.name} className="tab-card" style={{
              padding: 12, opacity: it.available ? 1 : 0.65,
              position: "relative",
              filter: it.available ? "none" : "grayscale(0.6)",
            }}>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 10 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, textDecoration: it.available ? "none" : "line-through", textDecorationColor: "var(--ink-3)" }}>
                    {it.name}
                  </div>
                  <div style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 2, lineHeight: 1.3 }}>{it.desc}</div>
                  {it.badge && it.available && <div style={{ marginTop: 6 }}>
                    <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10, padding: "2px 6px", borderRadius: 4, background: "var(--terra-soft)", color: "var(--terra)" }}>{it.badge}</span>
                  </div>}
                  {!it.available && (
                    <div style={{ marginTop: 8, padding: "6px 8px", borderRadius: 6, background: "var(--bg-2)", border: "1px dashed var(--line)", display: "inline-flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, color: "var(--copper)", letterSpacing: 0.04, textTransform: "uppercase" }}>● {it.reason}</span>
                    </div>
                  )}
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                  <span className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 12.5, color: it.available ? "var(--ink)" : "var(--ink-3)" }}>{CLP(it.price)}</span>
                  {it.available
                    ? <button style={{ width: 28, height: 28, borderRadius: 999, border: "none", background: "var(--ink)", color: "var(--paper)", fontSize: 16, cursor: "pointer" }}>+</button>
                    : <div style={{ width: 28, height: 28, borderRadius: 999, border: "1px dashed var(--line)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg width="12" height="12" viewBox="0 0 12 12"><path d="M3 3l6 6M3 9l6-6" stroke="var(--ink-3)" strokeWidth="1.4" strokeLinecap="round"/></svg>
                      </div>}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 14, padding: 10, borderRadius: 10, background: "var(--bg-2)", fontSize: 11.5, color: "var(--ink-3)", lineHeight: 1.4, fontFamily: "var(--ff-mono)" }}>
          ⓘ El barman marcó <b>IPA del Sur</b> y <b>Ceviche del día</b> como agotados. Tabby los oculta del pedido y avisa la hora estimada de vuelta cuando hay.
        </div>
      </div>
    </div>
  );
}

// ============================================================
// EDGE 2 — Payment failed (customer side)
// ============================================================
function EdgePaymentFailed() {
  return (
    <div className="tab-paper" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "16px 22px 0" }}>
        <div className="tab-note-tag" style={{ borderColor: "var(--copper)", color: "var(--copper)" }}>pago rechazado</div>
      </div>
      <div style={{ flex: 1, padding: "14px 22px", overflow: "auto" }}>
        <h1 className="t-display" style={{ fontSize: 30, lineHeight: 1.1, margin: "8px 0 6px" }}>
          No pudimos cobrar tu tarjeta.
        </h1>
        <div style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.45 }}>
          Tu pedido sigue activo. Tu garzón fue avisado para que se acerque a tu mesa.
        </div>

        <div className="tab-card" style={{ marginTop: 16, padding: 14, border: "1px solid oklch(0.85 0.07 45)", background: "oklch(0.97 0.025 45)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, alignItems: "baseline" }}>
            <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, color: "var(--copper)", letterSpacing: 0.05, textTransform: "uppercase" }}>intento 22:42</span>
            <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, color: "var(--ink-3)" }}>código 51</span>
          </div>
          <div style={{ fontSize: 14, lineHeight: 1.45, color: "var(--ink-2)" }}>
            Tu banco rechazó la transacción. Suele ser saldo insuficiente o un bloqueo temporal por monto inusual.
          </div>
          <div style={{ marginTop: 10, padding: 10, borderRadius: 8, background: "var(--paper)", border: "1px dashed var(--line)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5 }}>
              <span style={{ color: "var(--ink-3)" }}>Tarjeta •••• 4421 (Visa Carla)</span>
              <span className="t-num" style={{ fontFamily: "var(--ff-mono)" }}>{CLP(23183)}</span>
            </div>
          </div>
        </div>

        <div className="t-display" style={{ fontSize: 18, marginTop: 22, marginBottom: 8 }}>¿Qué querés hacer?</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <button className="tab-btn tab-btn-primary" style={{ width: "100%", height: 48, justifyContent: "space-between", padding: "0 16px" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 24, height: 24, borderRadius: 5, background: "var(--paper)", color: "var(--ink)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>↻</span>
              Reintentar con la misma tarjeta
            </span>
            <svg width="14" height="14" viewBox="0 0 14 14"><path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <button className="tab-btn tab-btn-ghost" style={{ width: "100%", height: 48, justifyContent: "flex-start", padding: "0 16px" }}>
            Probar con otra tarjeta
          </button>
          <button className="tab-btn tab-btn-ghost" style={{ width: "100%", height: 48, justifyContent: "flex-start", padding: "0 16px" }}>
            Pagar con otro método (efectivo, transferencia)
          </button>
          <button className="tab-btn tab-btn-ghost" style={{ width: "100%", height: 48, justifyContent: "flex-start", padding: "0 16px", color: "var(--ink-2)" }}>
            Llamar al garzón
          </button>
        </div>

        <div className="tab-note" style={{ marginTop: 18, textAlign: "center", lineHeight: 1.5 }}>
          Tu cuenta sigue abierta hasta que algún medio funcione.<br/>
          Nadie del bar puede ver tu número de tarjeta.
        </div>
      </div>
    </div>
  );
}

// ============================================================
// EDGE 3 — Tab merge / split (staff)
// ============================================================
function EdgeTabMerge() {
  const accounts = [
    { id: "s1", name: "Carla",  initial: "C", color: "var(--terra)",  total: 21075, items: 4, selected: true },
    { id: "s2", name: "Javi",   initial: "J", color: "var(--copper)", total: 12700, items: 3, selected: true },
    { id: "s3", name: "Pau",    initial: "P", color: "var(--plum)",   total: 18900, items: 5, selected: false },
    { id: "s4", name: "Tomás",  initial: "T", color: "var(--sage)",   total:  9300, items: 2, selected: false },
  ];
  const merging = accounts.filter(a => a.selected);
  const total   = merging.reduce((s,a) => s + a.total, 0);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      <div style={{ padding: "14px 22px", borderBottom: "1px solid var(--line)", background: "var(--paper)", display: "flex", alignItems: "center", gap: 12 }}>
        <a href="#" style={{ fontSize: 13, color: "var(--ink-3)", textDecoration: "none" }}>← Mesa 7</a>
        <div style={{ flex: 1 }}>
          <div className="t-display" style={{ fontSize: 22, lineHeight: 1.1 }}>Combinar sub-cuentas</div>
          <div style={{ fontSize: 11.5, color: "var(--ink-3)", fontFamily: "var(--ff-mono)" }}>
            Mesa 7 · Cumpleaños Pau · {accounts.length} sub-cuentas activas
          </div>
        </div>
        <button className="tab-btn tab-btn-ghost" style={{ height: 36, fontSize: 12.5 }}>Cancelar</button>
      </div>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 380px", minHeight: 0 }}>
        <div style={{ padding: "20px 22px", overflow: "auto" }}>
          <div style={{ fontSize: 12.5, color: "var(--ink-2)", marginBottom: 12, lineHeight: 1.5, maxWidth: 560 }}>
            Elegí qué sub-cuentas combinar. Los ítems compartidos se reasignan automáticamente al snapshot original — Tabby no rompe la matemática del split.
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {accounts.map(a => (
              <div key={a.id} className="tab-card" style={{
                padding: 14, display: "flex", alignItems: "center", gap: 14,
                border: a.selected ? "2px solid var(--terra)" : "1px solid var(--line)",
                background: a.selected ? "var(--terra-soft)" : "var(--paper)",
                cursor: "pointer",
              }}>
                <div style={{
                  width: 22, height: 22, borderRadius: 6,
                  border: a.selected ? "none" : "1.5px solid var(--ink-3)",
                  background: a.selected ? "var(--terra)" : "transparent",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {a.selected && <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2.5 6.5l2.5 2.5L9.5 4" stroke="white" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                </div>
                <div style={{ width: 36, height: 36, borderRadius: 999, background: a.color, color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--ff-display)", fontSize: 16 }}>{a.initial}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 500 }}>{a.name}</div>
                  <div style={{ fontSize: 11, color: "var(--ink-3)", fontFamily: "var(--ff-mono)" }}>{a.items} ítems propios · activa</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="t-num t-display" style={{ fontFamily: "var(--ff-display)", fontSize: 20 }}>{CLP(a.total)}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 18, padding: 12, borderRadius: 10, background: "var(--bg-2)", border: "1px dashed var(--line)", fontSize: 12, color: "var(--ink-3)", lineHeight: 1.5, fontFamily: "var(--ff-mono)" }}>
            ⓘ Combinar es reversible hasta cobrar. Se mantiene el orden de envío y los timestamps de cada ítem.
          </div>
        </div>

        {/* preview side */}
        <div style={{ borderLeft: "1px solid var(--line)", background: "var(--paper)", display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "16px 18px", borderBottom: "1px solid var(--line)" }}>
            <div className="t-display" style={{ fontSize: 18 }}>Resultado</div>
            <div style={{ fontSize: 11, color: "var(--ink-3)", fontFamily: "var(--ff-mono)" }}>preview en vivo</div>
          </div>

          <div style={{ flex: 1, overflow: "auto", padding: "14px 18px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              {merging.map((a, i) => (
                <div key={a.id} style={{ width: 32, height: 32, borderRadius: 999, background: a.color, color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--ff-display)", fontSize: 14, marginLeft: i === 0 ? 0 : -10, border: "2px solid var(--paper)" }}>{a.initial}</div>
              ))}
              <span style={{ fontSize: 12.5, color: "var(--ink-2)", marginLeft: 4 }}>{merging.map(a => a.name).join(" + ")}</span>
            </div>

            <div className="tab-card" style={{ padding: 14, background: "var(--bg-2)" }}>
              <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, color: "var(--ink-3)", letterSpacing: 0.05, textTransform: "uppercase" }}>nueva sub-cuenta</div>
              <div className="t-display" style={{ fontSize: 17, marginTop: 4 }}>{merging.map(a => a.name).join(" + ")}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 14 }}>
                <span style={{ fontSize: 12.5, color: "var(--ink-3)" }}>Total combinado</span>
                <span className="t-display t-num" style={{ fontSize: 28 }}>{CLP(total)}</span>
              </div>
              <hr className="tab-rule" style={{ margin: "10px 0" }}/>
              <div style={{ fontSize: 11.5, color: "var(--ink-3)", lineHeight: 1.45 }}>
                {merging.reduce((s,a) => s + a.items, 0)} ítems propios · partes de 4 ítems compartidos sin cambios.
              </div>
            </div>

            <button className="tab-btn tab-btn-terra" style={{ width: "100%", marginTop: 14, height: 46 }}>
              Combinar y cobrar juntas
            </button>
            <button className="tab-btn tab-btn-ghost" style={{ width: "100%", marginTop: 8, height: 40, fontSize: 13 }}>
              Combinar sin cobrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { EdgeCustomerSoldOut, EdgePaymentFailed, EdgeTabMerge });
