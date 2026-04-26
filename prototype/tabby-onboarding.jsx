// tabby-onboarding.jsx — Owner first-run wizard (tablet/desktop)
const { CLP } = window.TabbyData;

function OwnerOnboarding() {
  const steps = [
    { i: 1, l: "Tu bar",    done: true },
    { i: 2, l: "Mesas",     done: true },
    { i: 3, l: "Carta",     done: false, active: true },
    { i: 4, l: "Equipo",    done: false },
    { i: 5, l: "Imprimir QR", done: false },
  ];
  return (
    <div className="tab-paper" style={{ height: "100%", display: "flex", overflow: "hidden" }}>
      {/* left rail */}
      <aside style={{ width: 240, padding: 24, borderRight: "1px solid var(--line)", background: "var(--bg)", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 28 }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, background: "var(--ink)", color: "var(--paper)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--ff-display)", fontSize: 14 }}>t</div>
          <span className="t-display" style={{ fontSize: 17 }}>tabby</span>
        </div>
        <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10, letterSpacing: 0.05, textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 10 }}>Configuración</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {steps.map(s => (
            <div key={s.i} style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "8px 10px", borderRadius: 8, fontSize: 13,
              background: s.active ? "var(--paper)" : "transparent",
              border: s.active ? "1px solid var(--line)" : "1px solid transparent",
              color: s.done ? "var(--ink-3)" : "var(--ink)",
            }}>
              <div style={{
                width: 20, height: 20, borderRadius: 999,
                background: s.done ? "var(--sage)" : s.active ? "var(--ink)" : "transparent",
                border: s.done ? "none" : s.active ? "none" : "1px dashed var(--line)",
                color: s.done || s.active ? "white" : "var(--ink-3)",
                fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "var(--ff-mono)",
              }}>{s.done ? "✓" : s.i}</div>
              <span style={{ fontWeight: s.active ? 500 : 400 }}>{s.l}</span>
            </div>
          ))}
        </div>
        <div style={{ flex: 1 }}/>
        <div className="tab-note" style={{ marginTop: 12 }}>
          Listo en menos de 10 minutos. Podés volver más tarde — todo se guarda.
        </div>
      </aside>

      {/* main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ padding: "20px 32px", borderBottom: "1px solid var(--line)" }}>
          <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, letterSpacing: 0.06, textTransform: "uppercase", color: "var(--terra)" }}>paso 3 de 5</div>
          <h2 className="t-display" style={{ margin: "4px 0 4px", fontSize: 30 }}>Armemos tu carta</h2>
          <div style={{ fontSize: 13.5, color: "var(--ink-2)" }}>Empezá con una plantilla, importá un CSV, o agregá productos a mano. Podés cambiarlo cuando quieras.</div>
        </div>

        <div style={{ flex: 1, overflow: "auto", padding: 32, display: "flex", flexDirection: "column", gap: 22 }}>
          {/* template options */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
            {[
              { l: "Plantilla \u00abBar Chileno Clásico\u00bb", d: "32 productos: tragos, cervezas, picoteo, postres. Editable.", tag: "recomendado", sel: true },
              { l: "Importar desde CSV", d: "Subí un archivo con nombre, precio, categoría y destino.", tag: null },
              { l: "Empezar de cero", d: "Agregá productos uno por uno. Ideal si tu carta es corta.", tag: null },
            ].map(o => (
              <div key={o.l} style={{
                padding: 16, borderRadius: 14, cursor: "pointer",
                background: o.sel ? "var(--terra-soft)" : "var(--paper)",
                border: o.sel ? "1.5px solid var(--terra)" : "1px solid var(--line)",
              }}>
                {o.tag && <span className="tab-note-tag" style={{ marginBottom: 8, display: "inline-block" }}>{o.tag}</span>}
                <div className="t-display" style={{ fontSize: 18, marginTop: o.tag ? 4 : 0 }}>{o.l}</div>
                <div style={{ fontSize: 12.5, color: "var(--ink-2)", marginTop: 6, lineHeight: 1.4 }}>{o.d}</div>
              </div>
            ))}
          </div>

          {/* preview of template */}
          <div className="tab-card" style={{ padding: 18 }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 12 }}>
              <span className="t-display" style={{ fontSize: 20 }}>Vista previa</span>
              <span style={{ fontFamily: "var(--ff-mono)", fontSize: 11, color: "var(--ink-3)" }}>32 productos · podrás editar todo</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
              {[
                ["Pisco Sour clásico", 5500, "tragos"],
                ["Mojito (jarra 1L)", 12900, "tragos"],
                ["Terremoto", 4900, "tragos"],
                ["Kunstmann Torobayo", 4200, "cervezas"],
                ["Ceviche del día", 8900, "picoteo"],
                ["Tabla de quesos", 11900, "picoteo"],
              ].map(([n, p, c]) => (
                <div key={n} style={{ padding: 10, borderRadius: 10, border: "1px solid var(--line-2)", display: "flex", alignItems: "center", gap: 10 }}>
                  <ImgPlaceholder w={36} h={36} label="" hue={c==="tragos"?32:c==="cervezas"?80:50} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{n}</div>
                    <div style={{ fontFamily: "var(--ff-mono)", fontSize: 10.5, color: "var(--ink-3)" }}>{c}</div>
                  </div>
                  <span className="t-num" style={{ fontFamily: "var(--ff-mono)", fontSize: 12 }}>{CLP(p)}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 10, textAlign: "center", fontSize: 11.5, color: "var(--ink-3)", fontFamily: "var(--ff-mono)" }}>+ 26 productos más…</div>
          </div>
        </div>

        {/* footer cta */}
        <div style={{ padding: "14px 32px", borderTop: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 10 }}>
          <button className="tab-btn tab-btn-ghost" style={{ height: 36, fontSize: 12.5 }}>← Atrás</button>
          <div style={{ flex: 1 }}/>
          <button className="tab-btn tab-btn-ghost" style={{ height: 36, fontSize: 12.5 }}>Saltar este paso</button>
          <button className="tab-btn tab-btn-terra" style={{ height: 36, fontSize: 13, padding: "0 20px" }}>Usar plantilla y continuar →</button>
        </div>
      </div>
    </div>
  );
}

// QR generation step preview
function OwnerQRSheet() {
  const tables = ["M1","M2","M3","M4","M5","M6","M7","B1","B2","B3"];
  return (
    <div className="tab-paper" style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "baseline", gap: 12 }}>
        <h2 className="t-display" style={{ margin: 0, fontSize: 26 }}>QR para imprimir</h2>
        <span style={{ fontSize: 12, color: "var(--ink-3)" }}>10 puntos de servicio · A4</span>
        <div style={{ flex: 1 }}/>
        <button className="tab-btn tab-btn-ghost" style={{ height: 32, fontSize: 12 }}>Regenerar tokens</button>
        <button className="tab-btn tab-btn-primary" style={{ height: 32, fontSize: 12 }}>↓ Descargar PDF</button>
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: 28, background: "var(--bg-2)", display: "flex", justifyContent: "center" }}>
        {/* paper sheet */}
        <div style={{
          width: 540, padding: 28, background: "var(--paper)",
          boxShadow: "var(--sh-2)", borderRadius: 4,
          display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16,
        }}>
          {tables.map(label => (
            <div key={label} style={{
              padding: 14, border: "1.5px dashed var(--line)",
              borderRadius: 8, textAlign: "center",
            }}>
              <div className="t-display" style={{ fontSize: 22, marginBottom: 4 }}>{label}</div>
              <div style={{ display: "flex", justifyContent: "center", margin: "6px 0" }}>
                <QRBox size={86} />
              </div>
              <div style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 4 }}>Escaneá para pedir</div>
              <div style={{ fontFamily: "var(--ff-mono)", fontSize: 9.5, color: "var(--ink-3)", marginTop: 2 }}>tabby.bar/c/{label.toLowerCase()}x77</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { OwnerOnboarding, OwnerQRSheet });
