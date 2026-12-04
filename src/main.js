import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";

/* ------------------------------------------------------------------
   Everything you are likely to change is in this block.
------------------------------------------------------------------- */
const DEMO = "https://hotel-management-hub-ruby.vercel.app";
const WHATSAPP = "2349069315982";
const DEMO_PASSWORD = "QuickHotelDemo1";

const ROLES = [
  {
    name: "Front desk",
    email: "demo.frontdesk@quickhotel.app",
    does: "Take a booking, check a guest in and out, print a bill and take payment.",
  },
  {
    name: "Manager",
    email: "demo.manager@quickhotel.app",
    does: "See today's occupancy and takings, approve a discount, read the reports.",
  },
  {
    name: "Restaurant and bar",
    email: "demo.waiter@quickhotel.app",
    does: "Open the till, take an order to a table, charge it to a room or take cash.",
  },
];

const DESIGNS = [
  { key: "signature", name: "Signature", note: "Full-photo opening, rooms to swipe through, dining and menu." },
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
    for: "Guest houses and small hotels that need the front desk in order.",
    has: ["Rooms, rates and reservations", "Check-in, check-out and guest bills", "Reports and staff logins", "Your hotel website with online booking"],
  },
  {
    name: "Standard",
    for: "Hotels with a restaurant or bar and a store to control.",
    has: ["Everything in Starter", "Restaurant and bar till", "Stock and purchasing", "Housekeeping and maintenance", "Expenses and suppliers"],
    pick: true,
  },
  {
    name: "Full",
    for: "Hotels that want every department on one system.",
    has: ["Everything in Standard", "Staff records and payroll", "Events and halls", "Laundry, pool, gym and spa", "Company accounts for corporate guests"],
  },
];

const FAQ = [
  ["Can I really use the demo before paying anything?", "Yes. Pick a job above and sign in. It is the same system your hotel would get, filled with sample guests and bookings."],
  ["Is our hotel's information kept separate from other hotels?", "Yes. Every hotel gets its own system, its own database and its own web address. Nothing is shared between hotels."],
  ["Do we need the internet?", "For most things, yes. The restaurant and bar till is the exception: it keeps taking cash sales when the internet drops and sends them when it is back."],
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

/* Demo sign-ins */
for (const r of ROLES) {
  const link = `${DEMO}/auth#email=${encodeURIComponent(r.email)}&password=${encodeURIComponent(DEMO_PASSWORD)}`;
  const card = el(
    "article",
    "role",
    `<h3>${esc(r.name)}</h3><p>${esc(r.does)}</p>
     <a class="btn btn-amber" href="${link}" target="_blank" rel="noopener">Enter as ${esc(r.name.toLowerCase())}</a>
     <p class="creds">${esc(r.email)}<br />Password: ${esc(DEMO_PASSWORD)}</p>`,
  );
  $("roles").appendChild(card);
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

/* Packages */
for (const p of PACKS) {
  $("packs").appendChild(
    el(
      "article",
      `pack${p.pick ? " pack-pick" : ""}`,
      `${p.pick ? '<p class="pick">Our suggestion for most hotels</p>' : ""}<h3>${esc(p.name)}</h3><p class="pack-for">${esc(p.for)}</p>
       <ul>${p.has.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
       <a class="btn ${p.pick ? "btn-ink" : "btn-line-ink"}" href="${wa(`Hello, please send me the price for the QuickHotel ${p.name} package.`)}" target="_blank" rel="noopener">Ask for the ${esc(p.name)} price</a>`,
    ),
  );
  $("pack-select").appendChild(el("option", "", esc(p.name)));
}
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
    `Package: ${f.get("pack")}.`,
    f.get("note"),
    "Please send me the price and next steps for QuickHotel.",
  ].filter(Boolean);
  window.open(wa(lines.join("\n")), "_blank", "noopener");
});

/* Scale each design preview to the width of its frame. */
const fit = () =>
  document.querySelectorAll(".shot").forEach((s) => s.style.setProperty("--k", s.clientWidth / 1280));
fit();
addEventListener("resize", fit);
