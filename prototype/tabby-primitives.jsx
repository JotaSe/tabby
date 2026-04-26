// tabby-primitives.jsx — small shared visual primitives

const Pill = ({ children, color = "var(--ink-2)", bg = "var(--bg-2)", border }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 5,
    height: 22, padding: "0 8px", borderRadius: 999,
    fontSize: 11, fontWeight: 500, letterSpacing: 0.01,
    color, background: bg,
    border: border ? `1px solid ${border}` : "1px solid transparent",
    fontVariantNumeric: "tabular-nums",
  }}>{children}</span>
);

const Dot = ({ c, size = 6 }) => (
  <span className="tab-dot" style={{ width: size, height: size, background: c }} />
);

const StatusPill = ({ status, mini }) => {
  const map = {
    sent:      { c: "var(--ink-3)",  bg: "var(--bg-2)",     l: "enviado"    },
    preparing: { c: "var(--copper)", bg: "var(--amber-soft)", l: "preparando" },
    ready:     { c: "var(--sage)",   bg: "var(--sage-soft)", l: "listo"      },
    served:    { c: "var(--ink-4)",  bg: "transparent",     l: "servido"    },
  };
  const m = map[status];
  if (!m) return null;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      fontSize: mini ? 10.5 : 11.5, color: m.c, background: m.bg,
      padding: mini ? "2px 7px" : "3px 9px", borderRadius: 999,
      letterSpacing: 0.01, fontWeight: 500,
    }}>
      <Dot c={m.c} />
      {m.l}
    </span>
  );
};

// striped image placeholder, with optional caption
const ImgPlaceholder = ({ w, h, label, hue = 38, radius = 10 }) => (
  <div style={{
    width: w, height: h, borderRadius: radius,
    backgroundImage:
      `repeating-linear-gradient(135deg, oklch(0.92 0.03 ${hue}) 0 6px, oklch(0.96 0.02 ${hue}) 6px 12px)`,
    border: "1px solid var(--line-2)",
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "oklch(0.55 0.04 " + hue + ")",
    fontFamily: "var(--ff-mono)", fontSize: 9.5, letterSpacing: 0.02,
    textAlign: "center", padding: 4, boxSizing: "border-box",
  }}>
    {label}
  </div>
);

const Avatar = ({ initial, color, size = 28, ring }) => (
  <div style={{
    width: size, height: size, borderRadius: 999,
    background: color, color: "white",
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    fontFamily: "var(--ff-display)", fontSize: size * 0.5, fontWeight: 400,
    boxShadow: ring ? `0 0 0 2px var(--paper), 0 0 0 3px ${color}` : "none",
    flexShrink: 0,
  }}>{initial}</div>
);

const SectionTitle = ({ kicker, children, after }) => (
  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
    <div>
      {kicker && <div style={{
        fontFamily: "var(--ff-mono)", fontSize: 10.5, letterSpacing: 0.08,
        textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 2,
      }}>{kicker}</div>}
      <h3 className="t-display" style={{ margin: 0, fontSize: 22, lineHeight: 1.05 }}>{children}</h3>
    </div>
    {after}
  </div>
);

// annotation block for English explainers
const Annotation = ({ tag = "note", children, w = 220 }) => (
  <div style={{ width: w, display: "flex", flexDirection: "column", gap: 6 }}>
    <span className="tab-note-tag">{tag}</span>
    <div className="tab-note">{children}</div>
  </div>
);

// faux progress bar
const Bar = ({ value, max, c = "var(--terra)", h = 4 }) => (
  <div style={{ height: h, background: "var(--bg-2)", borderRadius: 999, overflow: "hidden" }}>
    <div style={{ width: `${Math.min(100, (value / max) * 100)}%`, height: "100%", background: c, borderRadius: 999 }} />
  </div>
);

// QR placeholder
const QRBox = ({ size = 92 }) => {
  const cells = 21;
  const seed = "tabbyqr0177";
  const grid = [];
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      // finder patterns corners
      const isCorner = (r < 7 && c < 7) || (r < 7 && c >= cells - 7) || (r >= cells - 7 && c < 7);
      let on;
      if (isCorner) {
        const inEdge = r === 0 || c === 0 || r === 6 || c === 6 || (r >= cells-7 && (r === cells-7 || r === cells-1)) || (c >= cells-7 && (c === cells-7 || c === cells-1));
        const inDot = (r >= 2 && r <= 4 && c >= 2 && c <= 4) || (r >= 2 && r <= 4 && c >= cells-5 && c <= cells-3) || (r >= cells-5 && r <= cells-3 && c >= 2 && c <= 4);
        on = inEdge || inDot;
      } else {
        const k = (r * 17 + c * 31 + seed.charCodeAt((r + c) % seed.length)) % 7;
        on = k > 3;
      }
      if (on) grid.push(<rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="var(--ink)" />);
    }
  }
  return (
    <svg viewBox={`0 0 ${cells} ${cells}`} width={size} height={size} shapeRendering="crispEdges" style={{ display: "block" }}>
      <rect width={cells} height={cells} fill="var(--paper)" />
      {grid}
    </svg>
  );
};

Object.assign(window, { Pill, Dot, StatusPill, ImgPlaceholder, Avatar, SectionTitle, Annotation, Bar, QRBox });
