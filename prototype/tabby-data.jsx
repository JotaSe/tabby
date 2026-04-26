// tabby-data.jsx — shared mock data for the prototype
// Scenario: 4 friends at Mesa 7, "Bar de Cami" (Valdivia, CL).

const BAR = {
  name: "Bar de Cami",
  location: "Valdivia",
  slug: "bardecami",
  spot: "Mesa 7",
  guests: 4,
  openedAt: "21:14",
  now: "22:38",
};

const MENU_CATEGORIES = [
  { id: "destacados", label: "Destacados" },
  { id: "tragos",     label: "Tragos" },
  { id: "cervezas",   label: "Cervezas" },
  { id: "picoteo",    label: "Picoteo" },
  { id: "platos",     label: "Platos" },
  { id: "postres",    label: "Postres" },
];

const MENU = [
  { id: "moj",  cat: "tragos",     name: "Mojito (jarra 1L)", desc: "Ron, menta, lima, soda.", price: 12900, dest: "bar", tag: "para compartir" },
  { id: "psour", cat: "tragos",    name: "Pisco Sour clásico", desc: "Pisco Alto del Carmen, limón de Pica.", price: 5500, dest: "bar" },
  { id: "term", cat: "tragos",     name: "Terremoto",          desc: "Pipeño, helado de piña, granadina.", price: 4900, dest: "bar" },
  { id: "neg",  cat: "tragos",     name: "Negroni",            desc: "Campari, gin, vermouth rosso.", price: 6500, dest: "bar" },
  { id: "kun",  cat: "cervezas",   name: "Kunstmann Torobayo", desc: "Schop 500cc.", price: 4200, dest: "bar" },
  { id: "ipa",  cat: "cervezas",   name: "IPA del Sur",        desc: "Botella 330cc, lúpulo cítrico.", price: 4500, dest: "bar" },
  { id: "ceb",  cat: "picoteo",    name: "Ceviche del día",    desc: "Reineta, cebolla morada, cilantro.", price: 8900, dest: "kitchen" },
  { id: "pap",  cat: "picoteo",    name: "Papas bravas",       desc: "Alioli ahumado, salsa picante.", price: 5400, dest: "kitchen" },
  { id: "que",  cat: "picoteo",    name: "Tabla de quesos",    desc: "Tres quesos del sur, miel, frutos secos.", price: 11900, dest: "kitchen" },
  { id: "lom",  cat: "platos",     name: "Lomo a lo pobre",    desc: "Filete, papas, cebolla, dos huevos.", price: 12500, dest: "kitchen" },
  { id: "mer",  cat: "platos",     name: "Merluza austral",    desc: "Mantequilla de hierbas, puré rústico.", price: 11200, dest: "kitchen" },
  { id: "tres", cat: "postres",    name: "Tres leches",        desc: "Casero, con frambuesas.", price: 4900, dest: "kitchen" },
];

// our four friends
const SUBS = [
  { id: "s1", name: "Carla",   color: "var(--terra)",  initial: "C", isMe: true,  status: "active" },
  { id: "s2", name: "Javi",    color: "var(--copper)", initial: "J", isMe: false, status: "active" },
  { id: "s3", name: "Pau",     color: "var(--plum)",   initial: "P", isMe: false, status: "active" },
  { id: "s4", name: "Tomás",   color: "var(--sage)",   initial: "T", isMe: false, status: "active" },
];

// items on Mesa 7's tab — mix of personal + shared (snapshot algorithm)
// "shared_among" holds the set of sub-account ids at moment of creation.
const ITEMS = [
  { id: "i1", productId: "moj", name: "Mojito (jarra 1L)",  qty: 1, price: 12900, sub: null,  shared_among: ["s1","s2","s3","s4"], status: "served",    sentAt: "21:22", origin: "customer_app", pickup: 41 },
  { id: "i2", productId: "que", name: "Tabla de quesos",    qty: 1, price: 11900, sub: null,  shared_among: ["s1","s2","s3","s4"], status: "served",    sentAt: "21:24", origin: "customer_app" },
  { id: "i3", productId: "psour",name:"Pisco Sour clásico", qty: 1, price:  5500, sub: "s1",  shared_among: null,                  status: "served",    sentAt: "21:30", origin: "customer_app" },
  { id: "i4", productId: "kun", name: "Kunstmann Torobayo", qty: 1, price:  4200, sub: "s2",  shared_among: null,                  status: "served",    sentAt: "21:30", origin: "customer_app", pickup: 42 },
  { id: "i5", productId: "neg", name: "Negroni",            qty: 1, price:  6500, sub: "s3",  shared_among: null,                  status: "served",    sentAt: "21:32", origin: "customer_app", pickup: 43 },
  { id: "i6", productId: "term",name: "Terremoto",          qty: 1, price:  4900, sub: "s4",  shared_among: null,                  status: "served",    sentAt: "21:32", origin: "customer_app", pickup: 44 },
  { id: "i7", productId: "ceb", name: "Ceviche del día",    qty: 1, price:  8900, sub: null,  shared_among: ["s1","s2","s3","s4"], status: "served",    sentAt: "21:55", origin: "staff" },
  { id: "i8", productId: "pap", name: "Papas bravas",       qty: 1, price:  5400, sub: null,  shared_among: ["s1","s2","s3","s4"], status: "ready",     sentAt: "22:30", origin: "customer_app" },
  { id: "i9", productId: "moj", name: "Mojito (jarra 1L)",  qty: 1, price: 12900, sub: null,  shared_among: ["s1","s2","s3","s4"], status: "preparing", sentAt: "22:34", origin: "customer_app", pickup: 47 },
  { id: "i10",productId: "psour",name:"Pisco Sour clásico", qty: 1, price:  5500, sub: "s1",  shared_among: null,                  status: "preparing", sentAt: "22:35", origin: "customer_app", pickup: 48 },
  { id: "i11",productId: "tres",name: "Tres leches",        qty: 1, price:  4900, sub: "s3",  shared_among: null,                  status: "sent",      sentAt: "22:37", origin: "customer_app" },
];

// kitchen + bar live queue (subset of ITEMS in active states)
const QUEUE = ITEMS.filter(i => ["sent","preparing","ready"].includes(i.status));

// staff dashboard tabs (across the bar)
const TABS = [
  { id: "t1", spot: "Mesa 7", type: "table", guests: 4, total: 73500, status: "active",            opened: "21:14", label: "Cumpleaños Pau", requesting: false },
  { id: "t2", spot: "Mesa 4", type: "table", guests: 2, total: 18400, status: "requesting_close",  opened: "20:55", label: null,             requesting: true,  waitMin: 3 },
  { id: "t3", spot: "Mesa 2", type: "table", guests: 3, total:  9200, status: "active",            opened: "22:01", label: null,             requesting: false },
  { id: "t4", spot: "B1",     type: "bar",   guests: 1, total:  7800, status: "active",            opened: "22:14", label: "Polera roja",    requesting: false },
  { id: "t5", spot: "B2",     type: "bar",   guests: 1, total:  4500, status: "active",            opened: "22:25", label: null,             requesting: false },
  { id: "t6", spot: "Mesa 1", type: "table", guests: 0, total:     0, status: "free",              opened: null,    label: null,             requesting: false },
  { id: "t7", spot: "Mesa 3", type: "table", guests: 0, total:     0, status: "free",              opened: null,    label: null,             requesting: false },
  { id: "t8", spot: "Mesa 5", type: "table", guests: 0, total:     0, status: "free",              opened: null,    label: null,             requesting: false },
  { id: "t9", spot: "Mesa 6", type: "table", guests: 5, total: 41600, status: "active",            opened: "21:48", label: null,             requesting: false },
];

// owner dashboard mock
const SALES_TODAY = {
  revenue: 384700,
  orders: 47,
  avgTicket: 8185,
  appShare: 0.61,
  vsLastWeek: 0.18,
  hours: [
    { h: "18", v: 12 }, { h: "19", v: 26 }, { h: "20", v: 41 }, { h: "21", v: 78 },
    { h: "22", v: 94 }, { h: "23", v: 71 }, { h: "00", v: 38 }, { h: "01", v: 24 },
  ],
};
const TOP_PRODUCTS = [
  { name: "Mojito (jarra 1L)", units: 14, revenue: 180600 },
  { name: "Kunstmann Torobayo", units: 28, revenue: 117600 },
  { name: "Pisco Sour clásico", units: 19, revenue: 104500 },
  { name: "Ceviche del día",    units: 11, revenue:  97900 },
  { name: "Tabla de quesos",    units:  6, revenue:  71400 },
];
const CUSTOMERS = [
  { name: "Carla M.",  phone: "+56 9 5544 1289", visits: 14, spent: 184200, fav: "Pisco Sour", last: "hoy",        seg: "VIP" },
  { name: "Javier P.", phone: "+56 9 8221 7045", visits:  9, spent: 121400, fav: "Kunstmann",  last: "hoy",        seg: "VIP" },
  { name: "Pau R.",    phone: "+56 9 4109 8821", visits:  7, spent:  87600, fav: "Negroni",    last: "hoy",        seg: "Recurrente" },
  { name: "Tomás A.",  phone: "+56 9 6677 4012", visits:  3, spent:  42100, fav: "Terremoto",  last: "hoy",        seg: "Recurrente" },
  { name: "Sofía L.",  phone: "+56 9 3344 2218", visits:  6, spent:  73900, fav: "Mojito",     last: "hace 41 d.", seg: "En riesgo" },
  { name: "Diego V.",  phone: "+56 9 7788 1130", visits:  1, spent:   8400, fav: "—",          last: "hace 5 d.",  seg: "Nuevo" },
];

// helpers
const CLP = (n) => "$" + Math.round(n).toLocaleString("es-CL");
const STATUS_LABEL = {
  sent:      "enviado",
  preparing: "preparando",
  ready:     "listo",
  served:    "servido",
};

Object.assign(window, {
  TabbyData: { BAR, MENU_CATEGORIES, MENU, SUBS, ITEMS, QUEUE, TABS, SALES_TODAY, TOP_PRODUCTS, CUSTOMERS, CLP, STATUS_LABEL },
});
