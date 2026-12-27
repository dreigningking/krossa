(function () {
  const D = window.KROSSA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, f) { try { return JSON.parse(localStorage.getItem(k)) ?? f; } catch { return f; } },
    set(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
  };
  const session = () => store.get("kx-session", null);
  const setSession = (v) => store.set("kx-session", v);
  const marketId = () => store.get("kx-market", "ng");
  const setMarket = (id) => store.set("kx-market", id);
  const marketSource = () => store.get("kx-market-source", "");
  const countryToMarket = { NG: "ng", BJ: "bj", TG: "tg", GH: "gh", CI: "ci" };
  const pinIcon = `<svg class="loc-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>`;
  const money = (cur, n) => cur + " " + Number(n).toLocaleString("en");
  const city = (id) => D.cities.find((c) => c.id === id) || { name: id, country: "" };
  const operator = (id) => D.operators.find((o) => o.id === id) || { name: id };
  const market = (id = marketId()) => D.markets.find((m) => m.id === id) || D.markets[0];
  const page = document.body.dataset.page || "";
  const inAdmin = location.pathname.includes("/admin/");
  const root = inAdmin ? ".." : ".";

  function navCurrent(href) {
    const file = location.pathname.split("/").pop() || "index.html";
    return file === href ? 'aria-current="page"' : "";
  }

  function header() {
    if (inAdmin) return;
    if (page === "account" && !session()) {
      setSession({ name: "Amina Yusuf", email: "amina@market.ng", phone: "+234 800 000 0000" });
    }
    const user = session();
    const loggedIn = !!user || page === "account";
    const m = market();
    const locLabel = store.get("kx-market", null) ? m.name : "Detecting…";
    const el = document.createElement("header");
    el.className = "site-header";
    el.innerHTML = `<div class="wrap header-row">
      <a class="logo" href="${root}/index.html"><b>KROSSA<i>.NG</i></b><span>BOOK · MOVE · TRADE</span></a>
      <nav class="desk-nav">
        <a href="${root}/index.html" ${navCurrent("index.html")}>Home</a>
        <a href="${root}/rides.html" ${navCurrent("rides.html")}>Ride</a>
        <a href="${root}/send.html" ${navCurrent("send.html")}>Send</a>
        <a href="${root}/market.html" ${navCurrent("market.html")}>Market</a>
      </nav>
      <div class="header-tools">
        <button type="button" class="loc-btn" id="kx-loc" aria-haspopup="dialog" aria-label="Change location">${pinIcon}<span>${locLabel}</span></button>
        <select class="lang hide-sm" id="kx-lang" aria-label="Language"><option>English</option><option>Français</option><option>Yorùbá</option><option>Hausa</option><option>Igbo</option></select>
        ${loggedIn ? `<a class="chip hide-sm" href="${root}/account.html#notifications">Alerts</a><a class="btn navy" href="${root}/account.html">${(user && user.name ? user.name : "Amina").split(" ")[0]}</a>` : `<a class="ghost auth-link" href="${root}/signin.html">Sign in</a><a class="btn auth-link hide-sm" href="${root}/signup.html">Sign up</a>`}
      </div>
    </div>`;
    document.body.prepend(el);
    $("#kx-loc").onclick = openLocationModal;
  }

  function openLocationModal() {
    if ($("#kx-loc-modal")) return;
    const current = market();
    const detected = marketSource() === "ip";
    const overlay = document.createElement("div");
    overlay.id = "kx-loc-modal";
    overlay.className = "modal-back";
    overlay.innerHTML = `<div class="modal panel" role="dialog" aria-modal="true" aria-labelledby="kx-loc-title">
      <div class="modal-head">
        <h2 id="kx-loc-title">Change location</h2>
        <button type="button" class="icon-btn" id="kx-loc-close" aria-label="Close">✕</button>
      </div>
      <p class="muted">${detected ? "We detected " + current.name + " from your connection. You can change it." : "Choose the country market you want to use."}</p>
      <div class="loc-list">${D.markets.map((x) => `
        <button type="button" class="loc-choice" data-id="${x.id}" aria-pressed="${x.id === current.id}">
          ${pinIcon}<span>${x.name}</span><small>${x.currency}</small>
        </button>`).join("")}</div>
    </div>`;
    document.body.append(overlay);
    const close = () => overlay.remove();
    overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
    $("#kx-loc-close").onclick = close;
    overlay.querySelectorAll(".loc-choice").forEach((btn) => {
      btn.onclick = () => {
        setMarket(btn.dataset.id);
        store.set("kx-market-source", "user");
        location.reload();
      };
    });
  }

  async function lookupCountryCode() {
    const tries = [
      async () => {
        const data = await (await fetch("https://ipwho.is/")).json();
        return data.success === false ? "" : (data.country_code || "");
      },
      async () => {
        const data = await (await fetch("https://get.geojs.io/v1/ip/country.json")).json();
        return data.country || "";
      }
    ];
    for (const run of tries) {
      try {
        const code = (await run()).toUpperCase();
        if (code) return code;
      } catch { /* try the next lookup */ }
    }
    return "";
  }

  async function detectMarket() {
    if (store.get("kx-market", null)) return;
    const id = countryToMarket[await lookupCountryCode()];
    setMarket(id || "ng");
    store.set("kx-market-source", id ? "ip" : "fallback");
  }

  function footer() {
    if (inAdmin) return;
    const el = document.createElement("footer");
    el.className = "site-footer";
    el.innerHTML = `<div class="wrap foot-grid">
      <div><a class="logo" href="${root}/index.html"><b>KROSSA<i>.NG</i></b><span>BOOK · MOVE · TRADE</span></a><p>Rides, cargo, and wholesale trade across Nigeria, Benin, Togo, Ghana, and Côte d’Ivoire.</p></div>
      <div class="stack"><b>Travel</b><a href="${root}/rides.html">Find a trip</a><a href="${root}/rides.html#places">Places</a><a href="${root}/rides.html#upcoming">Upcoming trips</a><a href="${root}/drive.html">Drive with Krossa</a></div>
      <div class="stack"><b>Trade</b><a href="${root}/market.html">See goods</a><a href="${root}/market.html#requests">Buyer Requests</a><a href="${root}/post.html">Post goods</a><a href="${root}/send.html">Send goods</a><a href="${root}/agents.html">Become an agent</a></div>
      <div class="stack"><b>Company</b><a href="${root}/about.html">About</a><a href="${root}/how-it-works.html">How it works</a><a href="${root}/help.html">Help</a><a href="${root}/contact.html">Contact</a><a href="${root}/legal.html">Legal</a><a href="${root}/admin/index.html">Admin</a></div>
    </div>`;
    document.body.append(el);
    const bar = document.createElement("nav");
    bar.className = "bottom-nav";
    bar.innerHTML = `
      <a href="${root}/index.html" ${navCurrent("index.html")}>Home</a>
      <a href="${root}/rides.html" ${navCurrent("rides.html")}>Ride</a>
      <a href="${root}/send.html" ${navCurrent("send.html")}>Send</a>
      <a href="${root}/market.html" ${navCurrent("market.html")}>Market</a>
      <a href="${root}/account.html" ${navCurrent("account.html")}>Account</a>`;
    document.body.append(bar);
  }

  function adminNav() {
    if (!inAdmin || page === "admin-login") return;
    const side = document.createElement("aside");
    side.className = "admin-side";
    const links = [
      ["dashboard.html", "Dashboard"], ["users.html", "Users"], ["sellers.html", "Sellers"],
      ["operators.html", "Drivers & Inspections"], ["agents.html", "Agents"], ["listings.html", "Goods"],
      ["requests.html", "Requests & Offers"], ["trips.html", "Trips"], ["shipments.html", "Shipments"],
      ["orders.html", "Orders"], ["disputes.html", "Disputes"], ["feedback.html", "Feedback"],
      ["settings.html", "Settings"]
    ];
    side.innerHTML = `<a class="logo" href="dashboard.html" style="margin-bottom:16px"><b style="color:#fff">KROSSA<i>.NG</i></b><span style="color:#ffb067;margin-top:6px">ADMIN</span></a>` +
      links.map(([h, t]) => `<a href="${h}" ${navCurrent(h)}>${t}</a>`).join("") +
      `<a href="../index.html">Back to site</a>`;
    const shell = $(".admin-shell");
    if (shell) shell.prepend(side);
  }

  const ORDER_PAGE_SIZE = 4;
  const orderKind = (type) => {
    const t = String(type || "").toLowerCase();
    if (t === "ride" || t === "rides") return "ride";
    if (t === "send" || t === "package" || t === "packages") return "package";
    return "goods";
  };
  const orderKindLabel = (kind) => kind === "ride" ? "Ride" : kind === "package" ? "Package" : "Goods";
  const orderStatusClass = (status) => {
    if (status === "Cancelled") return "bad";
    if (status === "Paid" || status === "Delivered" || status === "On the road") return "ok";
    return "warn";
  };
  const collectOrders = () => store.get("kx-orders", []).concat(D.orders);
  const orderHref = (o) => "order.html?id=" + encodeURIComponent(o.id);

  function rideCard(o) {
    const route = (o.from && o.to) ? o.from + " → " + o.to : o.title;
    return `<a class="card order-card" href="${orderHref(o)}">
      <div class="row"><span class="tag">Ride</span><span class="tag ${orderStatusClass(o.status)}">${o.status}</span></div>
      <p class="order-route">${route}</p>
      <h3>${o.operator || o.title}</h3>
      <p class="muted">${o.date}${o.time ? " · " + o.time : ""}${o.pickup ? " · Pickup " + o.pickup : ""}</p>
      <p class="muted">${o.vehicle ? o.vehicle + " · " : ""}${o.pax ? o.pax + (o.pax === 1 ? " passenger" : " passengers") : "Seat hold"}</p>
      <p class="price">${o.amount}</p>
    </a>`;
  }

  function goodsCard(o) {
    return `<a class="card order-card" href="${orderHref(o)}">
      <div class="row"><span class="tag">Goods</span><span class="tag ${orderStatusClass(o.status)}">${o.status}</span></div>
      <h3>${o.item || o.title}</h3>
      <p class="muted">${[o.qty, o.seller, o.city].filter(Boolean).join(" · ") || o.title}</p>
      <p class="muted">${o.delivery || "Market order"} · ${o.date}</p>
      <p class="price">${o.amount}</p>
    </a>`;
  }

  function packageCard(o) {
    const route = (o.from && o.to) ? o.from + " → " + o.to : o.title;
    return `<a class="card order-card" href="${orderHref(o)}">
      <div class="row"><span class="tag">Package</span><span class="tag ${orderStatusClass(o.status)}">${o.status}</span></div>
      <h3>${o.pack || o.title}</h3>
      <p class="order-route">${route}</p>
      <p class="muted">${o.checkpoint || o.status}${o.recipient ? " · To " + o.recipient : ""}</p>
      <p class="muted">${o.date}</p>
      <p class="price">${o.amount}</p>
    </a>`;
  }

  const orderCard = (o) => {
    const kind = orderKind(o.type);
    if (kind === "ride") return rideCard(o);
    if (kind === "package") return packageCard(o);
    return goodsCard(o);
  };

  function pagerHtml(page, pages, total, size) {
    if (!total) return "";
    const from = (page - 1) * size + 1;
    const to = Math.min(page * size, total);
    return `<div class="pager">
      <p class="muted">Showing ${from}–${to} of ${total}</p>
      <div class="row">
        <button type="button" class="ghost" data-page-dir="-1" ${page <= 1 ? "disabled" : ""}>Previous</button>
        <span class="muted">Page ${page} of ${pages}</span>
        <button type="button" class="ghost" data-page-dir="1" ${page >= pages ? "disabled" : ""}>Next</button>
      </div>
    </div>`;
  }

  function mountOrderTabs(root, options = {}) {
    if (!root) return;
    const size = options.pageSize || ORDER_PAGE_SIZE;
    const tabs = [
      ["ride", "Rides"],
      ["goods", "Goods"],
      ["package", "Packages"]
    ];
    const pages = { ride: 1, goods: 1, package: 1 };
    let tab = options.tab || "ride";
    const hashTab = (location.hash || "").replace("#", "");
    if (tabs.some(([id]) => id === hashTab || id + "s" === hashTab || (id === "package" && hashTab === "packages"))) {
      tab = hashTab === "rides" ? "ride" : hashTab === "packages" ? "package" : hashTab === "goods" ? "goods" : hashTab;
    }
    const all = collectOrders();
    const grouped = {
      ride: all.filter((o) => orderKind(o.type) === "ride"),
      goods: all.filter((o) => orderKind(o.type) === "goods"),
      package: all.filter((o) => orderKind(o.type) === "package")
    };

    root.innerHTML = `
      <div class="tabs order-tabs" id="${root.id || "order"}-tabs">
        ${tabs.map(([id, label]) => `<button type="button" data-order-tab="${id}" aria-pressed="${id === tab}">${label} <span class="tab-count">${grouped[id].length}</span></button>`).join("")}
      </div>
      <p class="lead" id="${root.id || "order"}-lead"></p>
      <div class="stack" id="${root.id || "order"}-list"></div>
      <div id="${root.id || "order"}-pager"></div>`;

    const leadCopy = {
      ride: "Coach seats, pickup parks, and departure times for your trips.",
      goods: "Market buys with seller, quantity, and how you will collect the goods.",
      package: "Cartons and sacks with route, last checkpoint, and recipient."
    };

    const draw = () => {
      const items = grouped[tab];
      const pageCount = Math.max(1, Math.ceil(items.length / size) || 1);
      pages[tab] = Math.min(Math.max(1, pages[tab]), pageCount);
      const start = (pages[tab] - 1) * size;
      const slice = items.slice(start, start + size);
      root.querySelectorAll("[data-order-tab]").forEach((btn) => btn.setAttribute("aria-pressed", btn.dataset.orderTab === tab));
      const lead = root.querySelector("[id$='-lead']");
      const list = root.querySelector("[id$='-list']");
      const pager = root.querySelector("[id$='-pager']");
      lead.textContent = leadCopy[tab];
      list.innerHTML = slice.length ? slice.map(orderCard).join("") : `<div class="panel">No ${orderKindLabel(tab).toLowerCase()} orders yet.</div>`;
      pager.innerHTML = pagerHtml(pages[tab], pageCount, items.length, size);
      pager.querySelectorAll("[data-page-dir]").forEach((btn) => {
        btn.onclick = () => {
          pages[tab] += Number(btn.dataset.pageDir);
          draw();
          root.scrollIntoView({ behavior: "smooth", block: "start" });
        };
      });
      if (options.syncHash !== false) {
        const nextHash = "#" + (tab === "ride" ? "rides" : tab === "package" ? "packages" : "goods");
        if (location.hash !== nextHash) history.replaceState(null, "", location.pathname.split("/").pop() + location.search + nextHash);
      }
    };

    root.querySelectorAll("[data-order-tab]").forEach((btn) => {
      btn.onclick = () => { tab = btn.dataset.orderTab; draw(); };
    });
    draw();
  }

  window.KX = { D, $, $$, store, session, setSession, marketId, setMarket, money, city, operator, market, orderKind, orderKindLabel, orderStatusClass, collectOrders, orderCard, mountOrderTabs };

  document.addEventListener("DOMContentLoaded", async () => {
    header(); footer(); adminNav();
    if (!inAdmin && !store.get("kx-market", null)) {
      const label = $("#kx-loc span");
      if (label) label.textContent = "Detecting…";
      await detectMarket();
      if (label) label.textContent = market().name;
    }
    if (typeof window.pageInit === "function") window.pageInit(window.KX);
  });
})();
