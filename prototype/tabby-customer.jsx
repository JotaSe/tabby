// tabby-customer.jsx — Customer (QR) flow screens
// Built to live INSIDE an IOSDevice frame at 390×844 viewport.

const { BAR, MENU_CATEGORIES, MENU, SUBS, ITEMS, CLP, STATUS_LABEL } = window.TabbyData;

// ---------- shared header ----------
function CustomerHeader({ subtitle, name = "Carla", total, onBack }) {
  return (
    <div style={{
      padding: "10px 18px 12px", display: "flex", alignItems: "center",
      gap: 10, borderBottom: "1px solid var(--line-2)",
      background: "var(--paper)", position: "sticky", top: 0, zIndex: 5,
    }}>
      {onBack && (
        <button onClick={onBack} style={{
          width: 32, height: 32, borderRadius: 999, border: "1px solid var(--line)",
          background: "var(--paper)", color: "var(--ink)", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14"><path d="M9 2 4 7l5 5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <span className="t-display" style={{ fontSize: 20, lineHeight: 1 }}>{BAR.name}</span>
          <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, color: "var(--ink-3)" }}>· {BAR.spot}</span>
        </div>
        <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>{subtitle || `Hola, ${name}`}</div>
      </div>
      {total !== undefined && (
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: "var(--ff-mono)", fontSize: 9.5, color: "var(--ink-3)", letterSpacing: 0.06, textTransform: "uppercase" }}>tu cuenta</div>
          <div className="t-num" style={{ fontFamily: "var(--ff-display)", fontSize: 22, lineHeight: 1 }}>{CLP(total)}</div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// 1. ENTRY — QR resolved, returning customer welcome
// ============================================================
function CustomerEntry() {
  return (
    <div className="tab-paper" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "28px 22px 0" }}>
        <div className="tab-note-tag">mesa 7 · bar de cami</div>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 22px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
          <Avatar initial="C" color="var(--terra)" size={56} />
          <div>
            <div style={{ fontSize: 12, color: "var(--ink-3)" }}>Hola de nuevo,</div>
            <div className="t-display" style={{ fontSize: 38, lineHeight: 1 }}>Carla.</div>
          </div>
        </div>

        <div className="tab-card" style={{ padding: 14, marginBottom: 14 }}>
          <div style={{ fontSize: 11, color: "var(--ink-3)", marginBottom: 6, fontFamily: "var(--ff-mono)", letterSpacing: 0.04, textTransform: "uppercase" }}>Lo de siempre</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <ImgPlaceholder w={42} h={42} label="" />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 500 }}>Pisco Sour clásico</div>
              <div style={{ fontSize: 11.5, color: "var(--ink-3)" }}>Tu favorito · 14 visitas</div>
            </div>
            <span className="tab-chip" style={{ height: 24, fontSize: 11 }}>Agregar</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <button className="tab-btn tab-btn-primary" style={{ width: "100%" }}>Soy yo, abrir cuenta</button>
          <button className="tab-btn tab-btn-ghost" style={{ width: "100%" }}>Soy otra persona</button>
        </div>

        <div className="tab-note" style={{ textAlign: "center", marginTop: 14, padding: "0 12px" }}>
          Sin descargar app. Sin cuenta. Tu nombre y favoritos quedan en este teléfono.
        </div>
      </div>

      {/* table awareness footer */}
      <div style={{ padding: "12px 22px 24px", borderTop: "1px dashed var(--line)", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex" }}>
          {SUBS.slice(1).map((s, i) => (
            <div key={s.id} style={{ marginLeft: i === 0 ? 0 : -8 }}><Avatar initial={s.initial} color={s.color} size={22} ring /></div>
          ))}
        </div>
        <div style={{ fontSize: 11.5, color: "var(--ink-3)" }}>3 amigos ya están en esta mesa</div>
      </div>
    </div>
  );
}

// ============================================================
// 2. MENU — browsing
// ============================================================
function CustomerMenu({ cartCount = 2 }) {
  const cat = "tragos";
  const products = MENU.filter(m => m.cat === cat);
  return (
    <div className="tab-paper" style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <CustomerHeader subtitle="Mesa 7 · 4 personas" total={28800} />

      {/* search */}
      <div style={{ padding: "10px 18px 6px" }}>
        <div style={{
          height: 38, borderRadius: 999, background: "var(--bg-2)",
          display: "flex", alignItems: "center", gap: 8, padding: "0 14px",
          border: "1px solid var(--line-2)",
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14"><circle cx="6" cy="6" r="4.5" stroke="var(--ink-3)" fill="none" strokeWidth="1.4"/><path d="M9.5 9.5 13 13" stroke="var(--ink-3)" strokeWidth="1.4" strokeLinecap="round"/></svg>
          <span style={{ fontSize: 13, color: "var(--ink-4)" }}>Buscar en la carta…</span>
        </div>
      </div>

      {/* category pills */}
      <div className="tab-noscroll" style={{ display: "flex", gap: 6, padding: "6px 18px 12px", overflowX: "auto" }}>
        {MENU_CATEGORIES.map(c => (
          <span key={c.id} style={{
            flexShrink: 0,
            height: 30, padding: "0 14px", borderRadius: 999,
            display: "inline-flex", alignItems: "center",
            fontSize: 12.5, fontWeight: 500,
            background: c.id === cat ? "var(--ink)" : "transparent",
            color:      c.id === cat ? "var(--paper)" : "var(--ink-2)",
            border:     c.id === cat ? "none" : "1px solid var(--line)",
          }}>{c.label}</span>
        ))}
      </div>

      {/* product list */}
      <div style={{ flex: 1, overflow: "auto", padding: "0 18px 90px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {products.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </div>

      {/* floating cart */}
      {cartCount > 0 && (
        <div style={{ position: "absolute", left: 18, right: 18, bottom: 18, zIndex: 6 }}>
          <div style={{
            background: "var(--ink)", color: "var(--paper)",
            borderRadius: 14, padding: "12px 14px 12px 16px",
            display: "flex", alignItems: "center", gap: 10,
            boxShadow: "0 14px 40px -10px rgba(60,40,20,.4)",
          }}>
            <div style={{
              width: 26, height: 26, borderRadius: 999,
              background: "var(--terra)", color: "white",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 600, fontSize: 12,
            }}>{cartCount}</div>
            <div style={{ flex: 1, fontSize: 13.5 }}>{cartCount} ítems pendientes · {CLP(11400)}</div>
            <span style={{ fontSize: 13.5, fontWeight: 500 }}>Enviar pedido →</span>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductCard({ p }) {
  const hue = p.cat === "tragos" ? 32 : p.cat === "cervezas" ? 80 : p.cat === "picoteo" ? 50 : 20;
  return (
    <div style={{
      display: "flex", gap: 12, padding: 10, borderRadius: 14,
      background: "var(--paper)", border: "1px solid var(--line-2)",
    }}>
      <ImgPlaceholder w={72} h={72} label={p.tag ? "compartir" : "foto"} hue={hue} />
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
            <div className="t-display" style={{ fontSize: 17, lineHeight: 1.1 }}>{p.name}</div>
            <div className="t-num" style={{ fontSize: 14, fontFamily: "var(--ff-mono)" }}>{CLP(p.price)}</div>
          </div>
          <div style={{ fontSize: 11.5, color: "var(--ink-3)", lineHeight: 1.35, marginTop: 3 }}>{p.desc}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 6 }}>
          {p.tag ? <Pill bg="var(--terra-soft)" color="var(--terra)">para compartir</Pill> : <span/>}
          <button style={{
            width: 30, height: 30, borderRadius: 999, border: "none",
            background: "var(--ink)", color: "var(--paper)", fontSize: 16, cursor: "pointer",
          }}>+</button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 3. PRODUCT SHEET — adding shared mojito
// ============================================================
function CustomerProductSheet() {
  return (
    <div className="tab-paper" style={{ height: "100%", display: "flex", flexDirection: "column", position: "relative" }}>
      {/* dim backdrop */}
      <div style={{
        position: "absolute", inset: 0, background: "rgba(20,15,10,0.45)", zIndex: 1,
      }}/>

      {/* sheet */}
      <div style={{
        position: "absolute", left: 0, right: 0, bottom: 0,
        background: "var(--paper)", borderRadius: "20px 20px 0 0",
        padding: "10px 20px 22px", zIndex: 2,
        boxShadow: "0 -10px 40px -8px rgba(40,25,15,.25)",
      }}>
        <div style={{ width: 36, height: 4, borderRadius: 4, background: "var(--line)", margin: "4px auto 14px" }}/>
        <ImgPlaceholder w="100%" h={140} label="Mojito 1L · foto del producto" hue={75} radius={12} />
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginTop: 14, gap: 8 }}>
          <div className="t-display" style={{ fontSize: 26, lineHeight: 1.05 }}>Mojito (jarra 1L)</div>
          <div className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 18 }}>{CLP(12900)}</div>
        </div>
        <div style={{ fontSize: 12.5, color: "var(--ink-3)", marginTop: 4, lineHeight: 1.4 }}>Ron Havana 3 años, menta fresca, lima de Pica, soda. Rinde para 3–4 personas.</div>

        {/* shared toggle */}
        <div style={{
          marginTop: 14, padding: 12, background: "var(--terra-soft)",
          borderRadius: 12, border: "1px solid oklch(0.85 0.06 38)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36, height: 22, borderRadius: 999, background: "var(--terra)",
              padding: 2, position: "relative",
            }}>
              <div style={{ width: 18, height: 18, borderRadius: 999, background: "white", marginLeft: 14 }}/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13.5, fontWeight: 500, color: "var(--ink)" }}>Compartido con la mesa</div>
              <div style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 1 }}>Se divide entre las 4 personas activas</div>
            </div>
          </div>
          <div style={{ display: "flex", marginTop: 10, gap: 4 }}>
            {SUBS.map(s => (
              <span key={s.id} style={{
                flex: 1, fontSize: 10.5, fontFamily: "var(--ff-mono)",
                padding: "4px 6px", borderRadius: 6, background: "var(--paper)",
                border: "1px solid var(--line-2)", textAlign: "center",
                color: "var(--ink-2)",
              }}>{s.name} · {CLP(12900/4)}</span>
            ))}
          </div>
        </div>

        {/* qty */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 14 }}>
          <div style={{ fontSize: 13, color: "var(--ink-2)" }}>Cantidad</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <button style={{ width: 32, height: 32, borderRadius: 999, border: "1px solid var(--line)", background: "var(--paper)", cursor: "pointer", fontSize: 16 }}>−</button>
            <span className="t-num" style={{ fontSize: 18, fontFamily: "var(--ff-display)" }}>1</span>
            <button style={{ width: 32, height: 32, borderRadius: 999, border: "none", background: "var(--ink)", color: "var(--paper)", cursor: "pointer", fontSize: 16 }}>+</button>
          </div>
        </div>

        {/* CTA */}
        <button className="tab-btn tab-btn-terra" style={{ width: "100%", marginTop: 16, height: 48 }}>
          Agregar al pedido · {CLP(12900)}
        </button>
      </div>
    </div>
  );
}

// ============================================================
// 4. MI CUENTA — the centerpiece (split view)
// ============================================================
function CustomerMiCuenta() {
  // Carla's view
  const me = "s1";
  const myItems    = ITEMS.filter(i => i.sub === me);
  const sharedAll  = ITEMS.filter(i => i.shared_among && i.shared_among.includes(me));

  const myTotalPersonal = myItems.reduce((s,i) => s + i.price * i.qty, 0);
  const myTotalShared   = sharedAll.reduce((s,i) => s + (i.price * i.qty) / i.shared_among.length, 0);
  const subtotal = myTotalPersonal + myTotalShared;
  const tip = Math.round(subtotal * 0.10);
  const total = subtotal + tip;

  return (
    <div className="tab-paper" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CustomerHeader subtitle={`${BAR.spot} · 4 personas activas`} />

      <div className="tab-noscroll" style={{ flex: 1, overflow: "auto", padding: "12px 18px 100px" }}>

        {/* top summary */}
        <div style={{
          padding: 14, borderRadius: 16,
          background: "linear-gradient(180deg, var(--terra-soft) 0%, var(--paper) 100%)",
          border: "1px solid oklch(0.88 0.05 40)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <div className="t-display" style={{ fontSize: 16 }}>Tu cuenta</div>
            <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, color: "var(--ink-3)" }}>22:38 · {BAR.spot}</span>
          </div>
          <div className="t-display t-num" style={{ fontSize: 44, lineHeight: 1, marginTop: 6 }}>{CLP(total)}</div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 12, color: "var(--ink-2)", fontFamily: "var(--ff-mono)" }}>
            <span>personal {CLP(myTotalPersonal)}</span>
            <span>·</span>
            <span>compartido {CLP(myTotalShared)}</span>
            <span>·</span>
            <span>propina {CLP(tip)}</span>
          </div>
        </div>

        {/* my items */}
        <h4 className="t-display" style={{ fontSize: 18, marginTop: 22, marginBottom: 8, display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <span>Mis ítems</span>
          <span style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--ink-3)", letterSpacing: 0.04 }}>{myItems.length} · {CLP(myTotalPersonal)}</span>
        </h4>
        <div className="tab-card" style={{ overflow: "hidden" }}>
          {myItems.map((it, i) => (
            <div key={it.id} style={{
              padding: "10px 12px", display: "flex", alignItems: "center", gap: 10,
              borderTop: i === 0 ? "none" : "1px dashed var(--line-2)",
            }}>
              <span style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--ink-3)", width: 18 }}>{it.qty}×</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5 }}>{it.name}</div>
                <div style={{ marginTop: 4 }}><StatusPill status={it.status} mini /></div>
              </div>
              <span className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 13 }}>{CLP(it.price * it.qty)}</span>
            </div>
          ))}
        </div>

        {/* shared section — the centerpiece visualization */}
        <h4 className="t-display" style={{ fontSize: 18, marginTop: 22, marginBottom: 4, display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <span>Compartido con la mesa</span>
          <span style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--ink-3)" }}>tu parte: {CLP(myTotalShared)}</span>
        </h4>
        <div style={{ fontSize: 11, color: "var(--ink-3)", marginBottom: 8, fontFamily: "var(--ff-mono)" }}>
          {/* legend of who is at the table */}
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            {SUBS.map(s => (
              <span key={s.id} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <span style={{ width: 7, height: 7, borderRadius: 999, background: s.color }}/>
                <span style={{ color: s.isMe ? "var(--ink)" : "var(--ink-3)", fontWeight: s.isMe ? 600 : 400 }}>{s.name}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="tab-card" style={{ padding: 0, overflow: "hidden" }}>
          {sharedAll.map((it, i) => {
            const share = (it.price * it.qty) / it.shared_among.length;
            return (
              <div key={it.id} style={{
                padding: "11px 12px", borderTop: i === 0 ? "none" : "1px dashed var(--line-2)",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--ink-3)", width: 18 }}>{it.qty}×</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13.5 }}>{it.name}</div>
                  </div>
                  <span className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 12, color: "var(--ink-3)" }}>{CLP(it.price * it.qty)}</span>
                </div>
                {/* split bar visualization */}
                <div style={{ marginTop: 8, marginLeft: 28, display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ flex: 1, display: "flex", height: 6, borderRadius: 999, overflow: "hidden", background: "var(--bg-2)" }}>
                    {SUBS.map((s, idx) => {
                      const inSplit = it.shared_among.includes(s.id);
                      const isMine = s.id === me;
                      if (!inSplit) return <div key={s.id} style={{ flex: 1 }}/>;
                      return (
                        <div
                          key={s.id}
                          className={`tab-split-seg ${isMine ? "is-mine" : ""}`}
                          style={{
                            flex: 1, background: s.color,
                            "--seg-opacity": isMine ? 1 : 0.45,
                            borderRight: "1px solid var(--paper)",
                            animationDelay: `${i * 120 + idx * 90}ms`,
                          }}
                        />
                      );
                    })}
                  </div>
                  <span style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, color: "var(--ink-2)", whiteSpace: "nowrap" }}>
                    ÷ {it.shared_among.length} → <span className="tab-split-share-num" style={{ color: "var(--terra)", fontWeight: 600, animationDelay: `${i * 120 + 400}ms` }}>{CLP(share)}</span>
                  </span>
                </div>
                <div style={{ marginTop: 6, marginLeft: 28 }}>
                  <StatusPill status={it.status} mini />
                </div>
              </div>
            );
          })}
        </div>

        {/* tip + receipt */}
        <div className="tab-card" style={{ marginTop: 18, padding: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
            <span style={{ color: "var(--ink-2)" }}>Subtotal</span>
            <span className="t-num" style={{ fontFamily: "var(--ff-mono)" }}>{CLP(subtotal)}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginTop: 8 }}>
            <span style={{ color: "var(--ink-2)", display: "flex", alignItems: "center", gap: 6 }}>
              Propina (10%)
              <span className="tab-chip" style={{ height: 20, fontSize: 10 }}>sugerida</span>
            </span>
            <span className="t-num" style={{ fontFamily: "var(--ff-mono)" }}>{CLP(tip)}</span>
          </div>
          <hr className="tab-rule" style={{ margin: "10px 0" }}/>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span className="t-display" style={{ fontSize: 18 }}>Total a pagar</span>
            <span className="t-display t-num" style={{ fontSize: 26 }}>{CLP(total)}</span>
          </div>
        </div>

      </div>

      {/* sticky CTA */}
      <div style={{ position: "absolute", left: 18, right: 18, bottom: 18, zIndex: 6 }}>
        <button className="tab-btn tab-btn-terra" style={{ width: "100%", height: 50 }}>
          Pedir mi cuenta al garzón
        </button>
      </div>
    </div>
  );
}

// ============================================================
// 5. CART / SEND CONFIRMATION
// ============================================================
function CustomerCart() {
  const items = [
    { id: "p1", name: "Mojito (jarra 1L)", qty: 1, price: 12900, shared: true },
    { id: "p2", name: "Pisco Sour clásico", qty: 1, price: 5500, shared: false },
    { id: "p3", name: "Papas bravas", qty: 1, price: 5400, shared: true },
  ];
  const total = items.reduce((s,i) => s + i.price * i.qty, 0);
  return (
    <div className="tab-paper" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CustomerHeader subtitle="Revisá tu pedido antes de enviarlo" />
      <div className="tab-noscroll" style={{ flex: 1, overflow: "auto", padding: "14px 18px 100px" }}>
        <div className="tab-card" style={{ padding: 0, overflow: "hidden" }}>
          {items.map((it, i) => (
            <div key={it.id} style={{
              padding: "12px 14px", display: "flex", alignItems: "center", gap: 10,
              borderTop: i === 0 ? "none" : "1px dashed var(--line-2)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, border: "1px solid var(--line)", borderRadius: 999, padding: "2px 6px" }}>
                <button style={{ width: 22, height: 22, borderRadius: 999, border: "none", background: "transparent", fontSize: 14, color: "var(--ink-2)" }}>−</button>
                <span className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 13 }}>{it.qty}</span>
                <button style={{ width: 22, height: 22, borderRadius: 999, border: "none", background: "var(--ink)", color: "var(--paper)", fontSize: 13 }}>+</button>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5 }}>{it.name}</div>
                {it.shared && <div style={{ marginTop: 3 }}><Pill bg="var(--terra-soft)" color="var(--terra)">compartido · ÷4</Pill></div>}
              </div>
              <span className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 13 }}>{CLP(it.price * it.qty)}</span>
            </div>
          ))}
        </div>

        <div className="tab-card" style={{ padding: 14, marginTop: 14 }}>
          <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, letterSpacing: 0.04, color: "var(--ink-3)", textTransform: "uppercase", marginBottom: 6 }}>Notas para la cocina (opcional)</div>
          <div style={{ fontSize: 12.5, color: "var(--ink-4)" }}>Sin cilantro en las papas, gracias.</div>
        </div>

        <div style={{ marginTop: 14, padding: 14, borderRadius: 12, background: "var(--bg-2)", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontSize: 12.5, color: "var(--ink-2)" }}>Total a enviar</span>
          <span className="t-display t-num" style={{ fontSize: 24 }}>{CLP(total)}</span>
        </div>
      </div>

      <div style={{ position: "absolute", left: 18, right: 18, bottom: 18, zIndex: 6, display: "flex", flexDirection: "column", gap: 8 }}>
        <button className="tab-btn tab-btn-terra" style={{ width: "100%", height: 50, fontSize: 14 }}>Enviar pedido a la cocina · {CLP(total)}</button>
        <div style={{ fontSize: 10.5, color: "var(--ink-3)", textAlign: "center", fontFamily: "var(--ff-mono)" }}>
          ⚡ llega a la cocina en ~2 segundos
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 6. THANK YOU + IDENTITY CAPTURE (post-cobro)
// ============================================================
function CustomerThanks() {
  return (
    <div className="tab-paper" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "20px 22px 0" }}>
        <div className="tab-note-tag">cuenta cerrada · 22:41</div>
      </div>
      <div style={{ flex: 1, overflow: "auto", padding: "16px 22px 22px" }}>
        <h1 className="t-display" style={{ fontSize: 36, lineHeight: 1.05, margin: "8px 0 4px" }}>
          ¡Gracias por venir, <span style={{ fontStyle: "italic", color: "var(--terra)" }}>Carla</span>!
        </h1>
        <div style={{ fontSize: 13, color: "var(--ink-2)", marginBottom: 14 }}>
          Pagaste <b className="t-num">{CLP(23183)}</b> · el garzón viene en seguida.
        </div>

        <div className="tab-card" style={{ padding: 16, background: "var(--terra-soft)", border: "1px solid oklch(0.85 0.06 38)" }}>
          <div className="t-display" style={{ fontSize: 20, lineHeight: 1.15 }}>¿Te recordamos para la próxima?</div>
          <div style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 4, lineHeight: 1.45 }}>
            Guardamos tu nombre y favorito. La próxima vez que vengas, escaneás y todo está listo.
          </div>

          <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
            <div>
              <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10, letterSpacing: 0.06, color: "var(--ink-3)", textTransform: "uppercase", marginBottom: 4 }}>Nombre</div>
              <div style={{ background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 10, padding: "11px 12px", fontSize: 14 }}>Carla</div>
            </div>
            <div>
              <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10, letterSpacing: 0.06, color: "var(--ink-3)", textTransform: "uppercase", marginBottom: 4 }}>WhatsApp</div>
              <div style={{ background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 10, padding: "11px 12px", fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ color: "var(--ink-3)" }}>+56 9</span>
                <span className="t-num">5544 1289</span>
              </div>
            </div>
            <label style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 12, color: "var(--ink-2)", lineHeight: 1.4 }}>
              <span style={{ width: 18, height: 18, borderRadius: 5, border: "1.5px solid var(--ink)", background: "var(--paper)", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 5l2 2 4-5" stroke="var(--ink)" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              Quiero recibir noticias del bar (eventos, novedades). Independiente del consentimiento de identidad.
            </label>
          </div>
        </div>

        <button className="tab-btn tab-btn-primary" style={{ width: "100%", marginTop: 14, height: 48 }}>Sí, guárdenme</button>
        <button className="tab-btn tab-btn-ghost" style={{ width: "100%", marginTop: 8, height: 42, fontSize: 13 }}>No, gracias</button>

        <div className="tab-note" style={{ marginTop: 14, textAlign: "center" }}>
          Podés borrarte cuando quieras desde tu cuenta. Ley 19.628.
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 7. OFFLINE STATE
// ============================================================
function CustomerOffline() {
  return (
    <div className="tab-paper" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CustomerHeader subtitle="Mesa 7 · sin conexión" total={28800} />
      <div style={{ padding: "10px 18px", background: "var(--amber-soft)", borderBottom: "1px solid oklch(0.85 0.07 75)", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 8, height: 8, borderRadius: 999, background: "var(--copper)" }}/>
        <div style={{ flex: 1, fontSize: 12, color: "var(--ink-2)", lineHeight: 1.35 }}>
          Sin conexión. Tu pedido se enviará al reconectar.
        </div>
        <span style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--copper)" }}>2 en cola</span>
      </div>
      <div style={{ flex: 1, padding: "16px 18px", overflow: "auto" }}>
        <div className="t-display" style={{ fontSize: 18, marginBottom: 8 }}>Outbox</div>
        {[
          { name: "1× Pisco Sour clásico", time: "22:35", price: 5500 },
          { name: "1× Papas bravas (compartido)", time: "22:36", price: 5400 },
        ].map((o, i) => (
          <div key={i} className="tab-card" style={{ padding: 12, marginBottom: 8, display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 26, height: 26, borderRadius: 999, background: "var(--bg-2)", border: "1px dashed var(--copper)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="12" height="12" viewBox="0 0 12 12"><circle cx="6" cy="6" r="4.5" stroke="var(--copper)" fill="none" strokeWidth="1.4" strokeDasharray="2 2"/></svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13 }}>{o.name}</div>
              <div style={{ fontSize: 10.5, color: "var(--ink-3)", fontFamily: "var(--ff-mono)" }}>añadido {o.time} · esperando red</div>
            </div>
            <span className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 12 }}>{CLP(o.price)}</span>
          </div>
        ))}

        <div className="t-display" style={{ fontSize: 18, margin: "20px 0 8px" }}>Carta (cacheada)</div>
        <div style={{ fontSize: 12, color: "var(--ink-3)", marginBottom: 8 }}>Disponible offline desde tu última conexión.</div>
        <div className="tab-card" style={{ padding: 12, opacity: 0.85 }}>
          <div style={{ fontSize: 13.5, fontWeight: 500 }}>Mojito (jarra 1L)</div>
          <div style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 2 }}>{CLP(12900)} · agregar al outbox</div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  CustomerEntry, CustomerMenu, CustomerProductSheet, CustomerMiCuenta,
  CustomerCart, CustomerThanks, CustomerOffline,
});
