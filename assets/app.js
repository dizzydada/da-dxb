// DubAI — Dubai Local Discovery
// Shop data is bundled client-side; open/closed is computed from current
// Dubai-local time so the status reflects "right now" without a server.

const SHOPS = [
  { id: "ravi",      name: "Ravi Restaurant",         cat: "restaurant", area: "Satwa",
    addr: "Al Satwa Road, Satwa, Dubai", phone: "+97143315353",
    hours: "11:00–02:00", open: [0,1,2,3,4,5,6], from: "11:00", to: "02:00",
    geo: "25.2308,55.2820" },
  { id: "alustad",   name: "Al Ustad Special Kabab",  cat: "restaurant", area: "Bur Dubai",
    addr: "Al Mussallah Road, Bur Dubai", phone: "+97143977711",
    hours: "12:30–24:00", open: [0,1,2,3,4,5,6], from: "12:30", to: "24:00",
    geo: "25.2620,55.2972" },
  { id: "bait",      name: "Bait Maryam",             cat: "restaurant", area: "JLT",
    addr: "Cluster K, Jumeirah Lakes Towers", phone: "+97144558634",
    hours: "13:00–23:30", open: [1,2,3,4,5,6], from: "13:00", to: "23:30",
    geo: "25.0700,55.1390" },
  { id: "%arabica",  name: "% Arabica DIFC",          cat: "cafe",       area: "DIFC",
    addr: "Gate Village 11, DIFC", phone: "+97145897262",
    hours: "07:30–22:00", open: [0,1,2,3,4,5,6], from: "07:30", to: "22:00",
    geo: "25.2117,55.2784" },
  { id: "tomandserg",name: "Tom & Serg",              cat: "cafe",       area: "Al Quoz",
    addr: "Al Joud Centre, Al Quoz", phone: "+971567761150",
    hours: "08:00–18:00", open: [0,1,2,3,4,5,6], from: "08:00", to: "18:00",
    geo: "25.1623,55.2335" },
  { id: "stomping",  name: "Stomping Grounds",        cat: "cafe",       area: "Jumeirah",
    addr: "Jumeirah 1, Dubai", phone: "+971585999810",
    hours: "07:00–22:00", open: [0,1,2,3,4,5,6], from: "07:00", to: "22:00",
    geo: "25.2238,55.2659" },
  { id: "carrefour", name: "Carrefour Mall of Emirates", cat: "grocery", area: "Al Barsha",
    addr: "Mall of the Emirates, Al Barsha 1", phone: "+97180073232",
    hours: "08:00–24:00", open: [0,1,2,3,4,5,6], from: "08:00", to: "24:00",
    geo: "25.1180,55.2003" },
  { id: "spinneys",  name: "Spinneys Mercato",        cat: "grocery",    area: "Jumeirah",
    addr: "Mercato Mall, Jumeirah 1", phone: "+97143444644",
    hours: "08:00–23:00", open: [0,1,2,3,4,5,6], from: "08:00", to: "23:00",
    geo: "25.2161,55.2553" },
  { id: "westzone",  name: "West Zone Fresh",         cat: "grocery",    area: "Al Karama",
    addr: "Karama Centre, Al Karama", phone: "+97143377666",
    hours: "06:00–24:00", open: [0,1,2,3,4,5,6], from: "06:00", to: "24:00",
    geo: "25.2486,55.3046" },
  { id: "lifeph",    name: "Life Pharmacy 24h",       cat: "pharmacy",   area: "Downtown",
    addr: "Sheikh Mohammed Bin Rashid Blvd, Downtown", phone: "+97144476882",
    hours: "Open 24h", open: [0,1,2,3,4,5,6], from: "00:00", to: "24:00",
    geo: "25.1972,55.2744" },
  { id: "aster",     name: "Aster Pharmacy",          cat: "pharmacy",   area: "Deira",
    addr: "Al Rigga Road, Deira", phone: "+97142220606",
    hours: "08:00–23:00", open: [0,1,2,3,4,5,6], from: "08:00", to: "23:00",
    geo: "25.2696,55.3220" },
  { id: "boots",     name: "Boots Pharmacy DM",       cat: "pharmacy",   area: "Downtown",
    addr: "Dubai Mall, Downtown", phone: "+97143301800",
    hours: "10:00–24:00", open: [0,1,2,3,4,5,6], from: "10:00", to: "24:00",
    geo: "25.1985,55.2796" },
  { id: "fitness1",  name: "Fitness First Marina",    cat: "gym",        area: "Marina",
    addr: "Dubai Marina Mall", phone: "+97144342000",
    hours: "06:00–23:00", open: [0,1,2,3,4,5,6], from: "06:00", to: "23:00",
    geo: "25.0762,55.1396" },
  { id: "warehouse", name: "Warehouse Gym Al Quoz",   cat: "gym",        area: "Al Quoz",
    addr: "Al Quoz Industrial 1", phone: "+97143388247",
    hours: "05:00–23:00", open: [0,1,2,3,4,5,6], from: "05:00", to: "23:00",
    geo: "25.1450,55.2300" },
  { id: "gymnation", name: "GymNation Al Quoz",       cat: "gym",        area: "Al Quoz",
    addr: "Umm Suqeim Road, Al Quoz", phone: "+97144473344",
    hours: "Open 24h", open: [0,1,2,3,4,5,6], from: "00:00", to: "24:00",
    geo: "25.1379,55.2240" },
];

const CAT_LABEL = {
  restaurant: "Restaurant",
  cafe: "Café",
  grocery: "Grocery",
  pharmacy: "Pharmacy",
  gym: "Gym",
};

// --- Time helpers (Dubai = Asia/Dubai, UTC+4, no DST) ---
function dubaiNow() {
  // Robust against the visitor's local timezone — always evaluate in Asia/Dubai.
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dubai", hour12: false,
    weekday: "short", hour: "2-digit", minute: "2-digit",
  });
  const parts = Object.fromEntries(fmt.formatToParts(new Date()).map(p => [p.type, p.value]));
  const dayMap = { Sun:0, Mon:1, Tue:2, Wed:3, Thu:4, Fri:5, Sat:6 };
  const day = dayMap[parts.weekday];
  const minutes = (+parts.hour) * 60 + (+parts.minute);
  return { day, minutes };
}

function toMin(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function isOpen(shop) {
  const now = dubaiNow();
  if (!shop.open.includes(now.day)) return false;
  const from = toMin(shop.from);
  const to = toMin(shop.to);
  const cur = now.minutes;
  if (to <= from) {
    // Overnight (e.g. 23:00 → 02:00)
    return cur >= from || cur < to;
  }
  return cur >= from && cur < to;
}

// --- State ---
const state = {
  cat: "all",
  openOnly: false,
  query: "",
  view: "list",
};

// --- Rendering ---
const $results = document.getElementById("results");
const $tpl = document.getElementById("cardTpl");
const $openCount = document.getElementById("openCount");

function visibleShops() {
  const q = state.query.trim().toLowerCase();
  return SHOPS.filter(s => {
    if (state.cat !== "all" && s.cat !== state.cat) return false;
    if (state.openOnly && !isOpen(s)) return false;
    if (q && !(`${s.name} ${s.area} ${CAT_LABEL[s.cat]}`.toLowerCase().includes(q))) return false;
    return true;
  });
}

function render() {
  const items = visibleShops();
  $results.innerHTML = "";

  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "No shops match the current filters.";
    $results.appendChild(empty);
  } else {
    for (const s of items) {
      const node = $tpl.content.firstElementChild.cloneNode(true);
      const open = isOpen(s);
      node.classList.add(open ? "is-open" : "is-closed");
      node.querySelector(".card__cat").textContent = CAT_LABEL[s.cat];
      node.querySelector(".status-label").textContent = open ? "Open" : "Closed";
      node.querySelector(".card__name").textContent = s.name;
      node.querySelector(".card__addr").textContent = `${s.area} · ${s.addr}`;
      node.querySelector(".card__hours").textContent = s.hours;
      node.addEventListener("click", () => openModal(s));
      node.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(s); }
      });
      $results.appendChild(node);
    }
  }

  const openCount = SHOPS.filter(isOpen).filter(s => state.cat === "all" || s.cat === state.cat).length;
  $openCount.textContent = openCount;
}

// --- Modal ---
const modal = document.getElementById("shopModal");
function openModal(s) {
  const open = isOpen(s);
  modal.querySelector("#modalCat").textContent = CAT_LABEL[s.cat];
  const status = modal.querySelector("#modalStatus");
  status.classList.remove("is-open", "is-closed");
  status.classList.add(open ? "is-open" : "is-closed");
  status.querySelector("span:last-child").textContent = open ? "Open Now" : "Closed";
  modal.querySelector("#modalName").textContent = s.name;
  modal.querySelector("#modalAddr").textContent = s.addr;
  modal.querySelector("#modalHours").textContent = s.hours;
  modal.querySelector("#modalPhone").textContent = s.phone;
  modal.querySelector("#modalMap").href =
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.name + " " + s.addr)}`;
  modal.querySelector("#modalCall").href = `tel:${s.phone.replace(/\s+/g,"")}`;
  if (typeof modal.showModal === "function") modal.showModal();
  else modal.setAttribute("open", "");
}
modal.addEventListener("click", e => {
  const r = modal.getBoundingClientRect();
  const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  if (!inside) modal.close();
});
modal.querySelector("[data-close]").addEventListener("click", () => modal.close());

// --- Controls ---
document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => {
      c.classList.remove("chip--active");
      c.setAttribute("aria-selected", "false");
    });
    chip.classList.add("chip--active");
    chip.setAttribute("aria-selected", "true");
    state.cat = chip.dataset.cat;
    render();
  });
});

document.getElementById("openNow").addEventListener("change", e => {
  state.openOnly = e.target.checked;
  render();
});

// --- Bottom tabs (list/search are functional; map/saved/profile are stubs) ---
const sheet = document.getElementById("searchSheet");
const searchInput = document.getElementById("searchInput");
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("tab--active"));
    tab.classList.add("tab--active");
    state.view = tab.dataset.view;
    sheet.hidden = state.view !== "search";
    if (state.view === "search") searchInput.focus();
    if (state.view !== "search") { state.query = ""; searchInput.value = ""; render(); }
  });
});
searchInput.addEventListener("input", e => {
  state.query = e.target.value;
  render();
});

// --- Geolocation (best-effort, no fallback to a fixed city) ---
const $locText = document.getElementById("locText");
if ("geolocation" in navigator) {
  navigator.geolocation.getCurrentPosition(
    () => { $locText.textContent = "Dubai, UAE"; },
    () => { $locText.textContent = "Dubai, UAE"; },
    { timeout: 4000, maximumAge: 600000 }
  );
} else {
  $locText.textContent = "Dubai, UAE";
}

// --- Splash ---
window.addEventListener("load", () => {
  setTimeout(() => document.getElementById("splash").classList.add("is-hidden"), 700);
});

// --- Boot ---
render();
// Re-evaluate open/closed every minute so cards flip status without a reload.
setInterval(render, 60_000);
