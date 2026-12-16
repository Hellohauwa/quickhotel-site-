import "@fontsource-variable/plus-jakarta-sans";

/* ------------------------------------------------------------------
   Everything you are likely to change is in this block.
------------------------------------------------------------------- */
const DEMO = "https://demo.quickhotel.app";
const WHATSAPP = "2349069315982";
const DEMO_PASSWORD = "QuickHotelDemo1";

const DESIGNS = [
  { key: "showcase", name: "Showcase", note: "Your colour beside a full-height photo, with big room pictures." },
  { key: "modern", name: "Modern", note: "Bold opening picture with the booking form on top." },
  { key: "classic", name: "Classic", note: "Calm and traditional, with rooms as cards." },
  { key: "minimal", name: "Minimal", note: "Words first. Fast, even on a slow connection." },
];

const CORE = [
  ["Rooms and rates", "Room types, room numbers, weekday, weekend and seasonal rates."],
  ["Reservations", "Phone, walk-in, website, agent and company bookings on one calendar."],
  ["Front desk", "Check-in, check-out, room moves and extensions, with ID kept on file."],
  ["Guest bills", "Room charges posted nightly, payments, refunds, receipts and invoices."],
  ["Reports", "Occupancy, average rate, takings by cashier, arrivals, departures, room status."],
  ["Staff logins", "Each person signs in as themselves and sees only what their job needs."],
];
const EXTRA = [
  ["Restaurant and bar till", "Tables, kitchen tickets, split payments, charge to room."],
  ["Stock and purchasing", "Store, requisitions, purchase orders, stock counts and recipes."],
  ["Housekeeping", "Rooms to clean, who is cleaning them, lost and found."],
  ["Maintenance", "Faults reported, assigned and closed, with a record per room."],
  ["Staff and payroll", "Staff records, attendance, shifts, leave and monthly pay."],
  ["Events and halls", "Hall bookings, deposits and balances."],
  ["Laundry, pool, gym and spa", "Sell services to guests and visitors, on the bill or paid at once."],
  ["Expenses and suppliers", "What you spend, who you owe and what has been approved."],
  ["Hotel website", "Rooms, photos, menu and online booking under your own name."],
];

const PACKS = [
  {
    name: "Starter",
    key: "starter",
    price: "₦800,000",
    plans: { monthly: 35000, quarterly: 100000, yearly: 350000, setup: 150000, once: 800000 },
    for: "Guest houses and small hotels that need the front desk in order.",
    has: ["Rooms, rates and reservations", "Check-in, check-out and guest bills", "Reports and staff logins", "Your hotel website with online booking"],
  },
  {
    name: "Standard",
    key: "standard",
    price: "₦1,700,000",
    plans: { monthly: 65000, quarterly: 185000, yearly: 650000, setup: 200000, once: 1700000 },
    for: "Hotels with a restaurant or bar and a store to control.",
    has: ["Everything in Starter", "Restaurant and bar till", "Stock and purchasing", "Housekeeping and maintenance", "Expenses and suppliers"],
    pick: true,
  },
  {
    name: "Full",
    key: "full",
    price: "₦3,000,000",
    plans: { monthly: 100000, quarterly: 285000, yearly: 1000000, setup: 300000, once: 3000000 },
    for: "Hotels that want every department on one system.",
    has: ["Everything in Standard", "Staff records and payroll", "Events and halls", "Laundry, pool, gym and spa", "Company accounts for corporate guests"],
  },
];

/* How a hotel can pay. Subscription prices are for hotels of up to 30 rooms; larger hotels pay 1.5 times. */
const BILLING = [
  { key: "monthly", label: "Monthly", unit: "a month", note: "Billed every month. 12-month minimum." },
  { key: "quarterly", label: "Every 3 months", unit: "every 3 months", note: "Billed every three months. About 5% off monthly." },
  { key: "yearly", label: "Yearly", unit: "a year", note: "Billed once a year. Two months free.", save: "2 months free" },
  { key: "once", label: "One-time", unit: "one-time set-up", note: "Pay once and own it. Hosting and support from ₦150,000 a year." },
];
const naira = (n) => "₦" + n.toLocaleString("en-NG");

const FAQ = [
  ["Can we pay monthly instead of all at once?", "Yes. Every package can be paid monthly, every three months or yearly, plus a one-time set-up and training fee. Yearly is the best value: you get two months free. Monthly plans run for at least 12 months."],
  ["What does the set-up fee cover?", "We load your rooms, rates, menu, staff and logo, set up your website, and train your team on site. Your hotel is ready to use within 24 hours of payment and your details."],
  ["What if our hotel has more than 30 rooms?", "Monthly, quarterly and yearly prices are for hotels of up to 30 rooms. Hotels with 31 rooms or more pay one and a half times those prices. The one-time prices stay the same."],
  ["Can I really use the demo before paying anything?", "Yes. Choose a package above and the demo opens straight away, with no sign-up. It is the same system your hotel would get, filled with sample guests and bookings."],
  ["Is our hotel's information kept separate from other hotels?", "Yes. Every hotel gets its own system, its own database and its own web address. Nothing is shared between hotels."],
  ["Do we need the internet?", "For most things it is best to be online, but the system keeps working when the internet drops. The front desk can check guests in and out, take payments and mark rooms clean, and the restaurant and bar till keeps selling. Everything is saved on the device and sent when the internet is back."],
  ["What do staff use it on?", "Any phone, tablet or computer with a browser. You can also add it to the home screen so it opens like an app."],
  ["Can it be changed to fit how we work?", "Yes. Parts can be switched on or off for your hotel, and anything special you need is quoted separately."],
  ["Who looks after it once we are live?", "We do. Your system is hosted and supported for you, and your team is trained before you start."],
];

/* ------------------------------------------------------------------ */
const $ = (id) => document.getElementById(id);
const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
};
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const wa = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href = wa(a.dataset.wa);
  a.target = "_blank";
  a.rel = "noopener";
});
$("year").textContent = new Date().getFullYear();

/* Room board: an illustration that changes one room at a time. */
const STATES = ["occupied", "occupied", "occupied", "arriving", "clean", "clean", "dirty"];
const NEXT = { arriving: "occupied", occupied: "dirty", dirty: "clean", clean: "arriving" };
const rack = $("rack");
const rooms = [];
for (let floor = 1; floor <= 4; floor++)
  for (let n = 1; n <= 5; n++) {
    const state = STATES[(floor * 3 + n * 5) % STATES.length];
    const cell = el("div", `room s-${state}`, `<b>${floor}0${n}</b>`);
    cell.dataset.state = state;
    rack.appendChild(cell);
    rooms.push(cell);
  }
const count = () => {
  const busy = rooms.filter((r) => r.dataset.state === "occupied").length;
  $("rack-count").textContent = `${busy} of ${rooms.length} occupied`;
};
count();
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let i = 0;
  setInterval(() => {
    const cell = rooms[(i = (i + 7) % rooms.length)];
    const state = NEXT[cell.dataset.state];
    cell.className = `room s-${state} flip`;
    cell.dataset.state = state;
    count();
  }, 2200);
}

/* Demo: one doorway per package. The link signs the visitor in to that package's demo account. */
const demoLink = (p) =>
  `${DEMO}/auth#email=${encodeURIComponent(`demo.${p.key}@quickhotel.app`)}&password=${encodeURIComponent(DEMO_PASSWORD)}`;
for (const p of PACKS) {
  $("roles").appendChild(
    el(
      "article",
      "role",
      `<h3>${esc(p.name)}</h3><p class="price">From ${esc(naira(p.plans.monthly))} <span>a month, or ${esc(p.price)} one-time</span></p><p>${esc(p.for)}</p>
       <a class="btn btn-amber" href="${demoLink(p)}" target="_blank" rel="noopener">Open the ${esc(p.name)} demo</a>`,
    ),
  );
}

/* Website designs: each preview is the real demo website, loaded when it scrolls into view. */
for (const d of DESIGNS) {
  const url = `${DEMO}/?design=${d.key}`;
  const card = el(
    "article",
    "design",
    `<a class="shot" href="${url}" target="_blank" rel="noopener" aria-label="Open the ${esc(d.name)} design">
       <iframe title="${esc(d.name)} design preview" data-src="${url}" loading="lazy" tabindex="-1" aria-hidden="true"></iframe>
     </a>
     <div class="design-text"><h3>${esc(d.name)}</h3><p>${esc(d.note)}</p>
     <a class="link" href="${url}" target="_blank" rel="noopener">Open this design</a></div>`,
  );
  $("design-list").appendChild(card);
}
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries)
      if (e.isIntersecting) {
        const f = e.target.querySelector("iframe");
        if (f && !f.src) f.src = f.dataset.src;
        io.unobserve(e.target);
      }
  },
  { rootMargin: "300px" },
);
document.querySelectorAll(".design").forEach((d) => io.observe(d));

/* What's inside */
const fill = (id, list) =>
  list.forEach(([t, d]) => $(id).appendChild(el("div", "", `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`)));
fill("core", CORE);
fill("extra", EXTRA);

/* Packages, with a switch for how the hotel wants to pay. Yearly is shown first: it is the best value. */
let billing = "yearly";
const switcher = $("billing");
for (const b of BILLING) {
  const btn = el("button", "", `${esc(b.label)}${b.save ? ` <em>${esc(b.save)}</em>` : ""}`);
  btn.type = "button";
  btn.setAttribute("role", "radio");
  btn.dataset.key = b.key;
  btn.addEventListener("click", () => { billing = b.key; drawPacks(); });
  switcher.appendChild(btn);
}
function drawPacks() {
  const b = BILLING.find((x) => x.key === billing);
  for (const btn of switcher.children) btn.setAttribute("aria-checked", String(btn.dataset.key === billing));
  $("billing-note").textContent = b.note + (billing === "once" ? "" : " Prices are for hotels of up to 30 rooms; larger hotels pay 1.5 times.");
  $("packs").replaceChildren(
    ...PACKS.map((p) => {
      const amount = p.plans[billing];
      const setup = billing === "once" ? "" : `<p class="setup">+ ${esc(naira(p.plans.setup))} one-time set-up and on-site training</p>`;
      const ask = billing === "once" ? `${p.name} package (${naira(amount)} one-time)` : `${p.name} package, paid ${b.label.toLowerCase()} (${naira(amount)} ${b.unit} + ${naira(p.plans.setup)} set-up)`;
      return el(
        "article",
        `pack${p.pick ? " pack-pick" : ""}`,
        `${p.pick ? '<p class="pick">Our suggestion for most hotels</p>' : ""}<h3>${esc(p.name)}</h3>
         <div><p class="price">${esc(naira(amount))} <span>${esc(b.unit)}</span></p>${setup}</div><p class="pack-for">${esc(p.for)}</p>
         <ul>${p.has.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
         <a class="btn ${p.pick ? "btn-ink" : "btn-line-ink"}" href="${demoLink(p)}" target="_blank" rel="noopener">Open the ${esc(p.name)} demo</a>
         <a class="link" href="${wa(`Hello, I am interested in the QuickHotel ${ask}.`)}" target="_blank" rel="noopener">Ask about ${esc(p.name)} on WhatsApp</a>`,
      );
    }),
  );
}
drawPacks();
for (const p of PACKS) $("pack-select").appendChild(el("option", "", esc(p.name)));
for (const b of BILLING) $("pay-select").appendChild(el("option", "", esc(b.label)));
$("pay-select").value = "Yearly";
$("pack-select").appendChild(el("option", "", "Not sure yet"));
$("pack-select").value = "Standard";

/* Questions */
for (const [q, a] of FAQ) $("faq").appendChild(el("details", "", `<summary>${esc(q)}</summary><p>${esc(a)}</p>`));

/* Enquiry: builds a WhatsApp message from the form. */
$("enquiry").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.currentTarget);
  const lines = [
    `Hello, I am ${f.get("name")} from ${f.get("hotel")}.`,
    f.get("city") && `We are in ${f.get("city")}.`,
    f.get("rooms") && `We have ${f.get("rooms")} rooms.`,
    `Package: ${f.get("pack")}, paid ${String(f.get("pay")).toLowerCase()}.`,
    f.get("note"),
    "Please send me the next steps for QuickHotel.",
  ].filter(Boolean);
  window.open(wa(lines.join("\n")), "_blank", "noopener");
});

/* Scale each design preview to the width of its frame. */
const fit = () =>
  document.querySelectorAll(".shot").forEach((s) => s.style.setProperty("--k", s.clientWidth / 1280));
fit();
addEventListener("resize", fit);
