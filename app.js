(() => {
  const C = window.AGENCY_CONFIG, T = window.I18N, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  let lang = "fr", cat = "all";
  try { lang = localStorage.getItem("lang") || "fr"; } catch (e) {}
  if (!C.languages.includes(lang)) lang = C.defaultLang;
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cur = () => lang === "ar" ? "درهم" : C.currency;
  const rp = () => ({ min: C.rules.minAge, years: C.rules.licenseYears, deposit: C.rules.deposit, km: C.rules.mileage[lang] || C.rules.mileage.fr, cur: cur() });
  const t = (k, p = {}) => (T[lang]?.[k] ?? T.fr[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => p[x] ?? "");
  const money = n => new Intl.NumberFormat(lang === "en" ? "en-US" : "fr-FR").format(n) + " " + cur();
  const wa = txt => `https://wa.me/${C.whatsapp}` + (txt ? `?text=${encodeURIComponent(txt)}` : "");
  const car = id => C.cars.find(c => c.id === id), loc = id => C.locations.find(l => l.id === id);
  const fb = '<svg class="fb" viewBox="0 0 250 100"><path d="M12 74V62q2-6 14-8l32-5q14-20 40-22h50q22 2 36 22l30 6q12 4 14 14v6q0 4-6 4H12z" fill="#3a2f26"/><circle cx="62" cy="78" r="14" fill="#0A0806"/><circle cx="190" cy="78" r="14" fill="#0A0806"/></svg>';
  const days = () => { const a = new Date($("#from").value), b = new Date($("#to").value); return isNaN(a) || isNaN(b) ? 0 : Math.round((b - a) / 864e5); };
  const cols = () => innerWidth >= 1024 ? 3 : innerWidth >= 700 ? 2 : 1;
  const list = () => C.cars.filter(c => cat === "all" || c.category === cat);

  function applyLang() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n, rp()));
    $("#eyebrow").textContent = t("eyebrow");
    const sc = $("#script"); sc.textContent = t("script"); sc.classList.remove("wr"); void sc.offsetWidth; sc.classList.add("wr");
    $("#okText").textContent = t("ok_license", rp()); $("#note").textContent = t("note", rp());
    $("#termList").innerHTML = [1, 2, 3, 4].map(i => `<li>${t("t" + i, rp())}</li>`).join("");
    $("#faqList").innerHTML = [1, 2, 3, 4].map(i => `<details><summary>${t("q" + i)}</summary><p>${t("a" + i)}</p></details>`).join("");
    $("#lang").innerHTML = C.languages.map(l => `<button type="button" data-l="${l}" aria-pressed="${l === lang}">${l.toUpperCase()}</button>`).join("");
    $("#mq").innerHTML = ["tr1", "w1", "tr3", "w2", "tr2", "w3"].map(k => `<span>${t(k)}</span>`).join("").repeat(4);
    const kl = $("#loc").value, kc = $("#car").value;
    $("#loc").innerHTML = C.locations.map(l => `<option value="${l.id}">${esc(l[lang] || l.fr)}</option>`).join("");
    $("#car").innerHTML = `<option value="">${t("choose")}</option>` + C.cars.filter(c => c.available).map(c => `<option value="${c.id}">${esc(c.name)} — ${money(c.price)}</option>`).join("");
    if (kl) $("#loc").value = kl; if (kc) $("#car").value = kc;
    renderChips(); renderCars(); calc();
  }
  function renderChips() {
    $("#chips").innerHTML = ["all", ...new Set(C.cars.map(c => c.category))].map(c => `<button type="button" data-c="${c}" aria-pressed="${c === cat}">${t(c === "all" ? "f_all" : c)}</button>`).join("");
  }
  function renderCars() {
    const cs = list();
    $("#cars").innerHTML = cs.map((c, i) => `
      <article class="car ${c.available ? "" : "off"}">
        <div class="top"><small>${t(c.category)}</small><h3>${esc(c.name)}</h3><i class="ln"></i></div>
        <div class="ph"><img src="${esc(c.image)}" alt="${esc(c.name)}" loading="lazy"></div>
        <ul class="specs"><li>${t(c.transmission)}</li><li>${t(c.fuel)}</li><li>${t("seats", { n: c.seats })}</li></ul>
        <div class="bot"><div class="price"><strong>${money(c.price)}</strong><small>${t("per_day")}</small></div>
          <button class="btn ghost" type="button" data-book="${esc(c.id)}" ${c.available ? "" : "disabled"}>${c.available ? t("book") : t("unavailable")}</button></div>
      </article>`).join("") +
      `<article class="car more"><b>${t("more_t")}</b><p>${t("more_d")}</p><a class="btn" target="_blank" rel="noopener" href="${wa(t("more_msg"))}">${t("more_b")}</a></article>`;
    fit();
  }
  function fit() { const n = $$("#cars .car:not(.more)").length, c = cols(), r = n % c, m = $("#cars .more"); if (m) m.style.gridColumn = "span " + (n === 0 || r === 0 ? c : c - r); }
  function calc() {
    const c = car($("#car").value), l = loc($("#loc").value), n = days(), row = (k, v, cl = "") => `<div class="${cl}"><dt>${t(k)}</dt><dd>${v}</dd></div>`, ok = n > 0 && c;
    const fee = l?.quote ? t("fee_quote") : (l?.fee ? money(l.fee) : "");
    $("#sum").innerHTML = row("days", n > 0 ? t("days_n", { n }) : "—") + (fee && ok ? row("fee", fee) : "") + row("total", ok ? money(n * c.price + (l?.fee || 0)) : "—", "tot");
    return ok ? { c, n, l, fee, total: n * c.price + (l?.fee || 0) } : null;
  }
  document.addEventListener("click", e => {
    const q = s => e.target.closest(s);
    if (q("[data-l]")) { lang = q("[data-l]").dataset.l; try { localStorage.setItem("lang", lang); } catch (x) {} applyLang(); }
    if (q("[data-c]")) { cat = q("[data-c]").dataset.c; renderChips(); renderCars(); }
    if (q("[data-book]")) { $("#car").value = q("[data-book]").dataset.book; calc(); $("#book").scrollIntoView(); $("#form [name=name]").focus({ preventScroll: true }); }
  });
  ["#car", "#loc", "#from", "#to"].forEach(s => $(s).addEventListener("change", () => { if (s === "#from") $("#to").min = $("#from").value; $("#err").hidden = true; calc(); }));
  addEventListener("resize", fit);
  addEventListener("error", e => { if (e.target.matches?.(".car img")) e.target.outerHTML = fb; }, true);
  $("#form").addEventListener("submit", e => {
    e.preventDefault(); const f = e.target, r = calc(); if (!f.reportValidity()) return;
    if (!r) { $("#err").textContent = $("#car").value ? t("err_dates") : t("err_car"); $("#err").hidden = false; return; }
    const fd = Object.fromEntries(new FormData(f)), d = v => new Date(v).toLocaleDateString(lang === "en" ? "en-GB" : "fr-FR");
    const msg = [`*${C.name}* — ${t("wa_head")}`, "", `${t("wa_car")}: ${r.c.name}`, `${t("wa_pick")}: ${r.l[lang] || r.l.fr}`, `${t("wa_dates")}: ${d(fd.from)} → ${d(fd.to)}`, `${t("wa_days")}: ${t("days_n", { n: r.n })}`, r.fee ? `${t("wa_fee")}: ${r.fee}` : "", `${t("wa_total")}: ${money(r.total)}`, "", `${t("wa_client")}: ${fd.name.trim()}`, `${t("wa_tel")}: ${fd.phone.trim()}`].filter((x, i) => x !== "" || [1, 8].includes(i)).join("\n");
    window.Leads.save({ name: fd.name, phone: fd.phone, car: r.c.name, pickup: r.l[lang] || r.l.fr, date_from: fd.from, date_to: fd.to, days: r.n, total: r.total, lang });
    window.open(wa(msg), "_blank", "noopener");
  });

  // init
  $("#brand").insertAdjacentHTML("afterbegin", `<img class="logo" src="${esc(C.logo)}" alt="${esc(C.name)}">`);
  document.head.insertAdjacentHTML("beforeend", `<link rel="icon" href="${esc(C.logo)}">`);
  const word = (w, c) => `<span class="${c}">` + [...w].map((ch, i) => ch === " " ? " " : `<span class="lt" style="--i:${i}">${ch}</span>`).join("") + "</span>";
  $("#h1").innerHTML = word("HOUSE OF", "w1") + word("LARAKI", "w2");
  ["#fab", "#fWa"].forEach(s => $(s).href = wa()); $("#fWa").textContent = C.whatsappDisplay; $("#telLink").textContent = C.whatsappDisplay; $("#telLink").href = "tel:+" + C.whatsapp;
  $("#fName").textContent = "© " + new Date().getFullYear() + " " + C.name;
  ["#igBtn", "#fIg"].forEach(s => $(s).href = C.instagram); $("#mapBtn").href = C.map.url; $("#dirBtn").href = C.map.directions;
  const now = new Date(), today = new Date(now.getTime() - now.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); $("#from").min = $("#to").min = today;
  applyLang();
  // motion
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .12 });
  const watch = () => $$(".car:not(.seen),.rv:not(.seen)").forEach((el, i) => { el.classList.add("seen"); el.style.setProperty("--d", (i % 6) * 110 + "ms"); io.observe(el); });
  new MutationObserver(watch).observe($("#cars"), { childList: true }); watch();
  const nav = $("#nav"), onScroll = () => { nav.classList.toggle("sc", scrollY > 30); document.documentElement.style.setProperty("--sp", (scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)).toFixed(4)); };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $("#hero").addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", (e.clientX - r.left) + "px"); e.currentTarget.style.setProperty("--my", (e.clientY - r.top) + "px"); });
})();
