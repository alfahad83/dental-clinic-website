{
  const C = window.CLINIC;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  /* بيانات التواصل من config.js */
  $$("[data-c]").forEach((e) => (e.textContent = C[e.dataset.c]));
  $$("[data-tel]").forEach((e) => (e.href = "tel:" + C.phone.replace(/\s/g, "")));
  $$("[data-mail]").forEach((e) => (e.href = "mailto:" + C.email));
  $$("[data-map]").forEach((e) => (e.href = C.map));

  /* قائمة الجوال */
  const burger = $(".burger"), nav = $("#nav");
  const menu = (open) => { nav.classList.toggle("on", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => menu(!nav.classList.contains("on")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("on")) { menu(false); burger.focus(); } });

  /* الوقت الآن في الرياض */
  const now = () => new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Riyadh" }));
  const hourText = (h) => new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-arab", { hour: "numeric", minute: "2-digit" }).format(new Date(2026, 0, 1, Math.floor(h), (h % 1) * 60));
  const n = now(), [from, to] = C.hours[n.getDay()], h = n.getHours() + n.getMinutes() / 60, open = h >= from && h < to;
  $$("[data-open]").forEach((e) => {
    e.hidden = false;
    e.classList.toggle("on", open);
    e.textContent = open ? `مفتوح الآن حتى ${hourText(to)}` : h < from ? `مغلق الآن، نفتح اليوم ${hourText(from)}` : `مغلق الآن، نفتح غداً ${hourText(C.hours[(n.getDay() + 1) % 7][0])}`;
  });

  /* خريطة الأسنان */
  const pick = (id) => {
    $$("[data-t]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.t === id));
    $$(".info").forEach((i) => (i.hidden = i.id !== "i-" + id));
    $$(".t").forEach((t) => t.classList.toggle("on", t.dataset.g === id));
  };
  $$("[data-t]").forEach((b) => b.addEventListener("click", () => pick(b.dataset.t)));
  $$(".t").forEach((t) => t.addEventListener("click", () => pick(t.dataset.g)));
  if ($(".mouth")) pick("incisor");

  /* الحجز */
  const f = $("#f");
  if (f) {
    const { s: S, d: D } = window.DATA, q = new URLSearchParams(location.search);
    const fs = $("#f-s"), fd = $("#f-d"), date = $("#f-date"), slots = $("#f-t");
    let time = "";
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const day = () => { const [y, m, d] = date.value.split("-"); return new Date(y, m - 1, d); };
    const doc0 = D.find((d) => d.id === q.get("doctor"));
    fs.append(...S.map((s) => new Option(s.n, s.id)));
    fs.value = S.some((s) => s.id === q.get("service")) ? q.get("service") : doc0 ? doc0.does[0] : S[0].id;
    const fillDocs = (keep) => {
      fd.replaceChildren(new Option("أول طبيب متاح", ""), ...D.filter((d) => d.does.includes(fs.value)).map((d) => new Option(d.n, d.id)));
      if (keep && [...fd.options].some((o) => o.value === keep)) fd.value = keep;
    };
    date.min = iso(now());
    const fillTimes = () => {
      time = "";
      if (!date.value || date.value < date.min) return slots.replaceChildren(Object.assign(document.createElement("p"), { className: "small", textContent: "اختر اليوم أولاً لتظهر الأوقات." }));
      const doc = D.find((d) => d.id === fd.value);
      if (doc && !doc.wd.includes(day().getDay())) return slots.replaceChildren(Object.assign(document.createElement("p"), { className: "small", textContent: `لا مواعيد لدى ${doc.n} في هذا اليوم. أيام الدوام: ${doc.days}.` }));
      const [a, b] = C.hours[day().getDay()], t = now(), cur = date.value === iso(t) ? t.getHours() + 1 : 0, out = [];
      for (let x = a; x < b; x++) if (x >= cur) {
        const btn = Object.assign(document.createElement("button"), { type: "button", textContent: hourText(x) });
        btn.setAttribute("aria-pressed", "false");
        btn.onclick = () => { time = hourText(x); slots.querySelectorAll("button").forEach((o) => o.setAttribute("aria-pressed", o === btn)); sum(); };
        out.push(btn);
      }
      slots.replaceChildren(...(out.length ? out : [Object.assign(document.createElement("p"), { className: "small", textContent: "انتهت مواعيد هذا اليوم، اختر يوماً آخر." })]));
    };
    const rows = () => [
      ["الخدمة", fs.selectedOptions[0].text], ["الطبيب", fd.selectedOptions[0].text],
      ["اليوم", date.value ? day().toLocaleDateString("ar-SA-u-ca-gregory-nu-arab", { weekday: "long", day: "numeric", month: "long" }) : ""],
      ["الوقت", time], ["الاسم", $("#f-n").value.trim()], ["الجوال", $("#f-p").value.trim()],
    ];
    const sum = () => {
      $("#done").hidden = true;
      $("#sum").replaceChildren(...rows().map(([k, v]) => {
        const r = document.createElement("div"), a = document.createElement("dt"), b = document.createElement("dd");
        a.textContent = k; b.textContent = v || "لم يُحدد"; b.className = v ? "" : "no"; if (k === "الجوال" && v) b.dir = "ltr";
        r.append(a, b); return r;
      }));
    };
    fs.onchange = () => { fillDocs(fd.value); fillTimes(); sum(); };
    fd.onchange = () => { fillTimes(); sum(); };
    date.onchange = () => { fillTimes(); sum(); };
    f.addEventListener("input", sum);
    fillDocs(doc0?.id); sum();
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const digits = $("#f-p").value.replace(/[٠-٩]/g, (c) => "٠١٢٣٤٥٦٧٨٩".indexOf(c)).replace(/[^\d]/g, "");
      const bad = !date.value || date.value < date.min ? ["اختر يوماً من اليوم فصاعداً.", date]
        : !time ? ["اختر وقت الموعد.", slots.querySelector("button") || date]
        : !$("#f-n").value.trim() ? ["اكتب اسمك.", $("#f-n")]
        : !/^(05|9665|009665)\d{8}$/.test(digits) ? ["اكتب رقم جوال سعودي صحيح يبدأ بـ 05.", $("#f-p")] : null;
      $("#err").hidden = !bad;
      if (bad) { $("#err").textContent = bad[0]; bad[1].focus(); return; }
      const note = $("#f-m").value.trim();
      const text = [`طلب موعد في ${C.name}`, ...rows().map((r) => r.join(": ")), ...(note ? ["ملاحظة: " + note] : [])].join("\n");
      const done = $("#done"), p = document.createElement("p"), b = document.createElement(C.whatsapp ? "a" : "button");
      b.className = "btn";
      if (C.whatsapp) {
        p.textContent = "طلبك جاهز. أرسله عبر واتساب ليؤكده الاستقبال.";
        b.textContent = "أرسل عبر واتساب"; b.href = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`; b.target = "_blank"; b.rel = "noopener";
      } else {
        p.textContent = "طلبك جاهز ولم يُرسل بعد. انسخه أو اتصل بالاستقبال لتأكيد الموعد.";
        b.type = "button"; b.textContent = "انسخ الطلب";
        b.onclick = async () => { try { await navigator.clipboard.writeText(text); b.textContent = "نُسخ الطلب"; } catch { p.textContent = text; p.style.whiteSpace = "pre-line"; } };
      }
      done.replaceChildren(p, b); done.hidden = false;
      done.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
    });
  }
}
