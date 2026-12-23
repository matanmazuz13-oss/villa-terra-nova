/* וילה טרה נובה, יבנאל | אתר לדוגמה
   הטקסטים מהדפים של הווילה ב-Airbnb, ב-Booking וב-Weekend Villa; חוות הדעת מ-Airbnb ומ-Booking.
   הטלפון והמיקום מגוגל מפות. מקור כל תמונה: photo-sources.txt */

const photo = (k) => `img/photos/${k}.jpg`;
const thumb = (k) => `img/thumbs/${k}.jpg`;

// ---------- הגדרות ----------
const BIZ = {
  phone: "050-305-9306",          // מגוגל מפות
  wa: "972503059306",             // אותו מספר; לא אומת שיש בו וואטסאפ
  name: "וילה טרה נובה",
  lat: 32.71465, lng: 35.48881,   // מהסיכה בגוגל מפות
};

// שם קובץ: [רוחב, גובה, כיתוב לפי מה שרואים בתמונה]
const PHOTOS = {
  "pool-house": [1400, 933, "הבריכה והבית"],
  "pool-valley": [1400, 1051, "הבריכה, השמשייה והנוף לעמק"],
  "pool-along-house": [1400, 1051, "הבריכה לאורך הבית"],
  "pool-long": [1338, 900, "הבריכה ומיטות השיזוף"],
  "pool-sky": [1261, 900, "הבריכה, הדק והג'קוזי"],
  "pool-loungers": [1400, 853, "מיטות שיזוף על הדק"],
  "pool-fence": [1378, 900, "הבריכה המגודרת והנוף"],
  "pool-corner": [1350, 900, "פינת ישיבה מול הבריכה"],
  "pool-wine": [1280, 864, "שולחן ליד הבריכה"],
  "pool-table": [1292, 900, "שולחן ליד הבריכה"],
  "pool-tall": [1050, 1400, "הבריכה והבית"],
  "house-flowers": [1400, 989, "הבית, הבריכה המגודרת והפרחים"],
  "house-garden": [1400, 823, "הבית מהגינה"],
  "house-slope": [1400, 719, "הבית והגינה"],
  "house-valley": [1400, 890, "הבית והעמק"],
  "house-street": [1400, 820, "חזית הבית מהרחוב"],
  "entrance": [1400, 862, "הכניסה לבית"],
  "garden-path": [675, 900, "השביל לצד הבית"],
  "eve-house": [1350, 900, "הבית והבריכה בערב"],
  "eve-pool-front": [1350, 900, "הבריכה בערב"],
  "eve-pool": [1350, 900, "הבריכה והג'קוזי בערב"],
  "eve-garden": [1350, 900, "הבית מהגינה בערב"],
  "eve-stairs": [1350, 900, "הבית והחצר בערב"],
  "eve-jacuzzi": [1233, 900, "הג'קוזי בערב"],
  "eve-grill": [1350, 900, "המטבח החיצוני בערב"],
  "eve-barrel": [1350, 900, "המטבח החיצוני בערב"],
  "jacuzzi": [1400, 933, "ג'קוזי הספא"],
  "sauna": [1400, 874, "הסאונה היבשה"],
  "sauna-yard": [1400, 895, "הסאונה בחצר"],
  "yard-dining": [1400, 934, "פינת האוכל בחצר"],
  "yard-shade": [1251, 900, "פינת האוכל, הסאונה והמטבח החיצוני"],
  "yard-table": [1317, 900, "פינת האוכל בחצר"],
  "grill": [1400, 1105, "המטבח החיצוני"],
  "grill-stone": [1348, 900, "המטבח החיצוני"],
  "grill-above": [1348, 900, "המטבח החיצוני מלמעלה"],
  "barrels": [1400, 1051, "פינת ישיבה עם חביות"],
  "up-living-view": [1295, 900, "הסלון במפלס העליון"],
  "up-living": [1400, 967, "הסלון ופינת האוכל"],
  "up-open": [1400, 933, "הסלון, פינת האוכל והמטבח"],
  "up-beams": [1280, 853, "הסלון עם תקרת הקורות"],
  "up-dining": [1200, 899, "פינת האוכל"],
  "up-kitchen": [1400, 985, "המטבח במפלס העליון"],
  "up-kitchen-side": [1400, 1101, "המטבח במפלס העליון"],
  "up-balcony": [1350, 900, "המרפסת והנוף"],
  "up-balcony-in": [1348, 900, "המרפסת מהסלון"],
  "low-living": [1400, 934, "הסלון במפלס התחתון"],
  "low-sofa": [1400, 846, "הסלון במפלס התחתון"],
  "low-lounge": [1350, 900, "הסלון והמטבח"],
  "low-dining": [1280, 853, "פינת האוכל במפלס התחתון"],
  "low-kitchen": [1400, 822, "המטבח במפלס התחתון"],
  "low-hall": [1217, 899, "המטבח והסלון"],
  "suite": [1400, 933, "חדר שינה ביציאה לחצר"],
  "suite-wide": [1350, 900, "חדר שינה עם פינת ישיבה"],
  "suite-bed": [1342, 900, "חדר שינה עם פינת ישיבה"],
  "suite-kitchenette": [1350, 900, "חדר שינה עם מטבחון"],
  "kitchenette": [1280, 880, "המטבחון"],
  "bedroom": [1400, 933, "חדר שינה"],
  "bedroom-stone": [1370, 900, "חדר שינה"],
  "bedroom-tv": [1392, 900, "חדר שינה"],
  "bath": [1400, 1164, "חדר רחצה"],
  "bath-shower": [1400, 876, "חדר רחצה עם מקלחת"],
  "bath-tiles": [1280, 859, "חדר רחצה"],
  "laundry": [675, 900, "מכונת הכביסה והמייבש"],
  "espresso": [1280, 854, "קפה ממכונת האספרסו"],
};

// התמונות בחתך הבית
const RAILS = {
  up: ["up-living-view", "up-living", "up-kitchen", "up-dining", "up-balcony-in", "up-beams", "up-kitchen-side"],
  low: ["low-living", "suite", "low-dining", "low-sofa", "low-kitchen", "suite-wide", "suite-kitchenette", "laundry"],
  yard: ["jacuzzi", "grill", "sauna", "yard-dining", "barrels", "pool-valley", "grill-stone", "pool-loungers"],
};

// הגלריה: [שם, קבוצה]
const GALLERY = [
  ["pool-valley", "pool"], ["up-living", "in"], ["eve-house", "eve"], ["suite", "room"], ["grill", "yard"], ["pool-along-house", "pool"],
  ["bath", "bath"], ["house-flowers", "out"], ["up-kitchen", "in"], ["jacuzzi", "yard"], ["eve-garden", "eve"], ["pool-sky", "pool"],
  ["up-living-view", "in"], ["house-valley", "out"], ["sauna", "yard"], ["suite-wide", "room"], ["eve-jacuzzi", "eve"], ["pool-long", "pool"],
  ["barrels", "yard"], ["up-balcony", "in"], ["bedroom-stone", "room"], ["bath-shower", "bath"], ["pool-wine", "pool"], ["yard-dining", "yard"],
  ["up-open", "in"], ["eve-pool", "eve"], ["entrance", "out"], ["low-sofa", "in"], ["bedroom", "room"], ["pool-loungers", "pool"],
  ["yard-shade", "yard"], ["up-dining", "in"], ["eve-grill", "eve"], ["pool-tall", "pool"], ["up-beams", "in"], ["house-garden", "out"],
  ["suite-bed", "room"], ["grill-stone", "yard"], ["low-living", "in"], ["pool-corner", "pool"], ["bath-tiles", "bath"], ["eve-pool-front", "eve"],
  ["up-kitchen-side", "in"], ["yard-table", "yard"], ["house-street", "out"], ["low-dining", "in"], ["suite-kitchenette", "room"], ["pool-house", "pool"],
  ["grill-above", "yard"], ["low-lounge", "in"], ["eve-barrel", "eve"], ["pool-table", "pool"], ["bedroom-tv", "room"], ["sauna-yard", "yard"],
  ["up-balcony-in", "in"], ["house-slope", "out"], ["low-kitchen", "in"], ["eve-stairs", "eve"], ["pool-fence", "pool"], ["low-hall", "in"],
  ["kitchenette", "room"], ["garden-path", "out"], ["laundry", "bath"], ["espresso", "in"],
];
const GAL_TABS = [["all", "הכל"], ["pool", "הבריכה"], ["yard", "החצר"], ["eve", "בערב"], ["in", "סלונים ומטבחים"], ["room", "חדרי שינה"], ["bath", "רחצה וכביסה"], ["out", "הבית מבחוץ"]];

// חוות דעת, מילה במילה כפי שנכתבו בעברית
const REVIEWS = [
  ["שני", "Airbnb, אוקטובר 2024", "הייתה שהות מדהימה בטרה נובה!\nהגענו משפחה של 4 זוגות בוגרים. הבית מרוהט בצורה מהממת, החצר והבריכה מושלמים, יש מיטות נוחות ליד הבריכה, ממש אווירת ריזורט 😍\nהמים בבריכה היו בטמפרטורה ממש נוחה, יש ג׳קוזי וסאונה שווים ממש.\nהבית מבפנים מצויד בהכל, המיטות נוחות, יש מלא מגבות, יש שני מטבחים מלאים ויש המון מקום להכין אוכל.\nמטבח החוץ פשוט טירוף!! עשינו שם על האש פעמיים וזה אחד הטובים שהיינו בהם.\nגלית המארחת הייתה זמינה ונעימה, התעניינה בשלומנו, הייתה גמישה מאוד עם הצ׳ק אין והצ׳ק אאוט כי התאפשר לה, בלי להתחשבן.\nלסיכום- אחד המקומות הכי שווים שיצא לנו להיות בהם בארץ, נהנינו מכל רגע ובטוח שנחזור!!!"],
  ["Ziv", "Booking", "הוילה מדהימה עם נוף מטורף!\nהכל נקי ומתופח, תחזוקה ברמה הכי גבוה שיש\nנוח להגיע ונוח להיכנס\nהבריכה המחוממת פשוט מושלמת\nהיינו קבוצה של 8 חברים לסופ\"ש והיה לנו מדהים\nתודה רבה!"],
  ["רחל", "Airbnb, מאי 2026", "הוילה מעוצבת כמו בתמונות באופן מדוייק.\nמרווחת, יפה, מטופחת ומפנקת.\nבריכה נקיה וכייפית.\nנוף פתוח ומקסים מהמרפסת.\nגלית מאוד קשובה ועזרה בכל דבר שביקשנו.\nסביבה שקטה ורגועה.\nאם חסר משהו - במרחק נסיעה קצרה אפשר להגיע לכפר כמא ועוד קצת לכפר תבור.\nנהננו מאוד."],
  ["נטע", "Booking", "המקום מקסים, מעוצב מדהים, נוח רחב ידיים, סלון מטבח וחדרים מפנקים, גם המתקנים בחוץ: בריכה, ג'קוזי וסאונה נהדרים.\nמאובזר מקצה לקצה, מארחים מקסימים - פשוט נהנינו מכל רגע ורגע."],
  ["RonniG", "Airbnb, ספטמבר 2025", "התארחנו בוילה עם כל המשפחה המורחבת, 15 אנשים, והיה פשוט מושלם! הילדים נהנו מאוד מהבריכה, והגדולים נהנו מהחדרים, המטבחים והסלונים הגדולים שמחולקים היטב. מצד אחד היתה אפשרות לפרטיות ומצד שני היו אזורים נעימים להתאסף כולנו ביחד. הנוף עוצר נשימה, המיקום מצוין והאווירה כולה שקטה ושלווה.\nמבחינת האירוח, חשבו כאן על הכל: כלי אוכל וציוד למנגל, מצעים, מגבות, כריות ושמיכות, שפע של חדרי רחצה ומקלחות, טלוויזיות בכל חדר ובסלונים. הכל נקי, מסודר וברמת עיצוב יוקרתית ומזמינה.\nמקום שמעניק חוויית אירוח ברמה גבוהה, עם מחשבה על כל פרט קטן. ממליצים בחום ונשמח לחזור!"],
  ["Maor", "Airbnb, אוקטובר 2026", "הגענו 4 משפחות, 14 נפשות, נהננו מאוד"],
  ["Hagar", "Booking", "הבית מהמם, מרווח ויש לו מלא פינות ישיבה. המטבח מאובזר. מיטות ומקלחות נוחות. מים חמים בשפע. שעות יציאה וכניסה נוחות."],
  ["Tomer", "Airbnb, אוקטובר 2022", "הוילה ברמה מאוד גבוהה! היינו 8 מבוגרים, 2 ילדות קטנות ותינוק. הוילה היתה נקייה ומרווחת. גלית ענתה מהר על כל שאלה ועזרה כשצריך. הבריכה והג׳קוזי מפנקים."],
  ["Orit", "Booking", "וילה מהממת, מעוצבת בטוב טעם, מלא ספייס, מארחים נפלאים, תמיד זמינים לכל בעיה או שאלה"],
  ["Yurai", "Airbnb, מאי 2023", "סופ״ש 8 מבוגרים,בית מקסים ומתוחזק כראוי.\nגלית מארחת מצויינת הייתה זמינה לכל בקשה.\nמומלץ בחום!!"],
  ["Shir", "Booking", "היה נהדר! הוילה הייתה מאובזרת ונעימה, נראית בדיוק כמו בתמונות! מרווח ואידאלי למשפחה!"],
  ["Jacob", "Airbnb, נובמבר 2021", "פשוט מושלם! נהננו מאוד מהבית. נקי מאובזר מרווח. וגלית מארחת שדואגת להכל. תודה!"],
];
const FIRST_REVS = 6;

// ---------- עזרים ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = (text) => `https://wa.me/${BIZ.wa}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pic = (k, size = "") => { const [w, h, c] = PHOTOS[k]; return `<img src="${thumb(k)}" width="${w}" height="${h}" alt="${esc(c)}" loading="lazy" ${size}>`; };

$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-tel]").forEach((a) => { a.href = "tel:" + BIZ.phone.replace(/-/g, ""); });
$("#waze").href = `https://waze.com/ul?ll=${BIZ.lat},${BIZ.lng}&navigate=yes`;
$("#gmaps").href = `https://www.google.com/maps/search/?api=1&query=${BIZ.lat},${BIZ.lng}`;

// ---------- the title is written stroke by stroke ----------
// Every path in .pen is one pen stroke, in writing order. The other lines of the hero finish with it (--write).
let written = 0;
(() => {
  const root = document.documentElement, svg = $(".hero .hw"), nib = $(".nib", svg);
  const ps = $$(".pen path", svg);
  if (reduce) { document.body.classList.add("glassed"); return; }
  document.body.classList.add("intro-on");
  const L = ps.map((p) => p.getTotalLength());
  ps.forEach((p, i) => { p.style.strokeDasharray = `${L[i]} ${L[i] + 40}`; p.style.strokeDashoffset = L[i]; p.style.visibility = "hidden"; });
  root.classList.remove("hw-wait");
  const speed = L.reduce((a, b) => a + b, 0) / 0.8;        // the whole name in about 1.2 seconds
  let t = 0.15;
  const seg = ps.map((p, i) => { const d = Math.max(0.025, L[i] / speed), s = { p, len: L[i], t0: t, t1: t + d }; t += d + 0.005; return s; });
  written = t;
  document.body.style.setProperty("--write", t.toFixed(2) + "s");
  let start = null;
  const frame = (now) => {
    if (start === null) start = now;
    const s = (now - start) / 1000;
    let at = null;
    for (const g of seg) {
      if (s < g.t0) break;
      const k = Math.min(1, (s - g.t0) / (g.t1 - g.t0));
      g.p.style.visibility = "visible"; g.p.style.strokeDashoffset = g.len * (1 - k);
      at = g.p.getPointAtLength(g.len * k);
    }
    if (at) { nib.setAttribute("cx", at.x); nib.setAttribute("cy", at.y); }
    nib.setAttribute("opacity", 1);
    if (s < t + 0.05) return requestAnimationFrame(frame);
    nib.remove();
    ps.forEach((p) => p.removeAttribute("style"));
    document.body.classList.add("glassed");              // the light sets into glass
  };
  requestAnimationFrame(frame);
})();

// ---------- the same view, by day and in the evening ----------
// Evening falls once after the title is written; the two buttons switch it by hand and stop that.
(() => {
  const btns = $$("[data-sky]"), eve = $(".hero .eve"), theme = $("meta[name=theme-color]");
  let timer = null;
  const set = (v, slow) => {
    document.body.classList.toggle("slow", !!slow);
    document.body.classList.toggle("evening", v === "eve");
    btns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.sky === v));
    theme.content = v === "eve" ? "#1e2f45" : "#43586b";
  };
  btns.forEach((b) => (b.onclick = () => { clearTimeout(timer); timer = null; set(b.dataset.sky, false); }));
  if (reduce) return;
  timer = setTimeout(() => { const go = () => { if (timer) set("eve", true); }; eve.decode ? eve.decode().then(go, go) : go(); }, (written + 1.6) * 1000);
})();

// ---------- header + drawer ----------
const io = new IntersectionObserver(([e]) => document.body.classList.toggle("past-hero", !e.isIntersecting), { rootMargin: "-120px 0px 0px" });
io.observe($(".hero h1"));
const drawer = $(".drawer");
const openDrawer = (o) => { drawer.classList.toggle("open", o); document.body.classList.toggle("no-scroll", o); $(".burger").setAttribute("aria-expanded", o); if (o) $(".drawer .x").focus(); };
$(".burger").onclick = () => openDrawer(true);
$(".drawer .x").onclick = () => { openDrawer(false); $(".burger").focus(); };
drawer.addEventListener("click", (e) => { if (e.target === drawer || e.target.closest("a")) openDrawer(false); });
addEventListener("keydown", (e) => { if (e.key !== "Escape") return; if (drawer.classList.contains("open")) openDrawer(false); closeLb(); });

// ---------- liquid glass ----------
// The light on a glass button follows the mouse.
addEventListener("pointermove", (e) => {
  const g = e.pointerType === "mouse" && e.target.closest && e.target.closest(".btn,.glass,.drop");
  if (!g) return;
  const r = g.getBoundingClientRect();
  g.style.setProperty("--mx", e.clientX - r.left + "px"); g.style.setProperty("--my", e.clientY - r.top + "px");
}, { passive: true });
// Chrome on a computer can also bend the picture behind the glass, near its edge, like a real lens. Elsewhere the glass stays frosted.
(() => {
  const chromium = navigator.userAgentData && navigator.userAgentData.brands.some((b) => b.brand === "Chromium");
  if (!chromium || !matchMedia("(hover:hover) and (pointer:fine)").matches || matchMedia("(prefers-reduced-transparency:reduce)").matches) return;
  const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
  svg.setAttribute("width", 0); svg.setAttribute("height", 0); svg.setAttribute("aria-hidden", "true"); svg.style.position = "absolute";
  document.body.append(svg);
  const map = (w, h, rad, bezel) => {          // red and green say how far, and which way, each point is pushed
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const x = c.getContext("2d"), im = x.createImageData(w, h), d = im.data, R = Math.min(rad, w / 2, h / 2);
    for (let j = 0, i = 0; j < h; j++) for (let k = 0; k < w; k++, i += 4) {
      const px = k + 0.5 - w / 2, py = j + 0.5 - h / 2, qx = Math.abs(px) - (w / 2 - R), qy = Math.abs(py) - (h / 2 - R);
      const ox = Math.max(qx, 0), oy = Math.max(qy, 0), len = Math.hypot(ox, oy), dist = R - len - Math.min(Math.max(qx, qy), 0);
      let nx = 0, ny = 0;
      if (len > 0) { nx = (ox / len) * Math.sign(px); ny = (oy / len) * Math.sign(py); } else if (qx > qy) nx = Math.sign(px); else ny = Math.sign(py);
      const m = dist < bezel ? Math.pow(1 - Math.max(dist, 0) / bezel, 2.2) : 0;
      d[i] = 128 - nx * m * 127; d[i + 1] = 128 - ny * m * 127; d[i + 2] = 128; d[i + 3] = 255;
    }
    x.putImageData(im, 0, 0);
    return c.toDataURL();
  };
  $$("[data-lens]").forEach((el, n) => {
    let last = "";
    const make = () => {
      const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight), key = w + "x" + h;
      if (!w || !h || key === last) return;
      last = key;
      const cs = getComputedStyle(el), rad = parseFloat(cs.borderTopLeftRadius) || 0, big = h > 120;
      let f = $("#lens" + n, svg);
      if (!f) { f = document.createElementNS(NS, "filter"); f.id = "lens" + n; svg.append(f); }
      for (const [a, v] of [["filterUnits", "userSpaceOnUse"], ["x", 0], ["y", 0], ["width", w], ["height", h], ["color-interpolation-filters", "sRGB"]]) f.setAttribute(a, v);
      f.innerHTML = `<feImage href="${map(w, h, rad, big ? 34 : h * 0.42)}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="${big ? 9 : 2.5}" result="b"/><feDisplacementMap in="b" in2="m" scale="${big ? 70 : 46}" xChannelSelector="R" yChannelSelector="G"/>`;
      el.style.setProperty("--lens", `url(#lens${n})`);
      el.classList.add("lens");
    };
    new ResizeObserver(make).observe(el);
  });
})();

// ---------- photos in the house section ----------
$$(".rail").forEach((rail) => {
  const list = RAILS[rail.dataset.rail];
  rail.innerHTML = list.map((k, i) => `<figure><button type="button" data-i="${i}" aria-label="הגדלה: ${esc(PHOTOS[k][2])}">${pic(k)}</button><figcaption>${esc(PHOTOS[k][2])}</figcaption></figure>`).join("");
  const nav = document.createElement("div");
  nav.className = "rail-nav";
  nav.innerHTML = `<button type="button" class="drop" aria-label="לתמונות הקודמות"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></button><button type="button" class="drop" aria-label="לתמונות הבאות"><svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg></button>`;
  $(".lvl-txt", rail.parentNode).append(nav);
  const [prev, next] = $$("button", nav);
  const go = (d) => rail.scrollBy({ left: -d * rail.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });   // RTL: forward is negative
  prev.onclick = () => go(-1); next.onclick = () => go(1);
  const state = () => { const x = Math.abs(rail.scrollLeft), max = rail.scrollWidth - rail.clientWidth; prev.disabled = x < 4; next.disabled = x > max - 4; };
  rail.addEventListener("scroll", state, { passive: true }); addEventListener("resize", state); state();
  rail.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) openLb(list, +b.dataset.i, b); });
});

// ---------- reviews ----------
(() => {
  const box = $(".revs"), more = $("#more-revs");
  box.innerHTML = REVIEWS.map(([n, src, t], i) => `<article ${i >= FIRST_REVS ? "hidden" : ""}><p>${esc(t)}</p><footer><b>${esc(n)}</b><span>${esc(src)}</span></footer></article>`).join("");
  // on phones a long review opens in full with a tap
  const fold = () => $$("article:not([hidden]):not([data-ok])", box).forEach((a) => {
    const p = $("p", a); a.dataset.ok = "";
    if (p.scrollHeight <= p.clientHeight + 4) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "rd"; b.textContent = "להמשך קריאה";
    b.onclick = () => { a.classList.add("open"); b.remove(); };
    p.after(b);
  });
  document.fonts.ready.then(fold);
  more.onclick = () => { const h = $$("article[hidden]", box); h.forEach((a) => (a.hidden = false)); more.parentElement.hidden = true; h[0].tabIndex = -1; h[0].focus({ preventScroll: true }); fold(); };
})();

// ---------- gallery + lightbox ----------
const gal = $(".gal"), FIRST = innerWidth <= 760 ? 8 : 12, tabs = $(".gal-tabs"), moreBtn = $("#more");
let shown = [], expanded = false;
tabs.innerHTML = GAL_TABS.map(([id, t], i) => `<button type="button" data-tab="${id}" aria-pressed="${i === 0}">${t}</button>`).join("");
const drawGal = (tab) => {
  shown = GALLERY.filter((g) => tab === "all" || g[1] === tab).map(([k]) => k);
  const cut = expanded || tab !== "all" ? shown.length : FIRST;
  gal.innerHTML = shown.map((k, i) => `<button type="button" data-i="${i}" ${i >= cut ? "hidden" : ""} aria-label="הגדלה: ${esc(PHOTOS[k][2])}">${pic(k)}</button>`).join("");
  moreBtn.parentElement.hidden = cut >= shown.length;
};
tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $$("button", tabs).forEach((x) => x.setAttribute("aria-pressed", x === b)); drawGal(b.dataset.tab); });
moreBtn.onclick = () => { expanded = true; $$(".gal [hidden]").forEach((b) => (b.hidden = false)); moreBtn.parentElement.hidden = true; };
drawGal("all");
gal.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) openLb(shown, +b.dataset.i, b); });

const lb = $(".lb"), lbImg = $(".lb img"), lbCap = $(".lb figcaption");
let lbList = [], li = 0, lbFrom = null;
function showLb(n) { li = (n + lbList.length) % lbList.length; const k = lbList[li]; lbImg.src = photo(k); lbImg.alt = PHOTOS[k][2]; lbCap.textContent = `${PHOTOS[k][2]} (${li + 1} מתוך ${lbList.length})`; }
function openLb(list, i, from) { lbList = list; lbFrom = from; showLb(i); lb.classList.add("open"); document.body.classList.add("no-scroll"); $(".lb .x").focus(); }
function closeLb() { if (!lb.classList.contains("open")) return; lb.classList.remove("open"); document.body.classList.remove("no-scroll"); lbFrom && lbFrom.focus(); }
$(".lb .x").onclick = closeLb;
$(".lb .pv").onclick = () => showLb(li - 1);
$(".lb .nx").onclick = () => showLb(li + 1);
lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") closeLb(); });
addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "ArrowLeft") showLb(li + 1); if (e.key === "ArrowRight") showLb(li - 1); });
let lx = null;
lb.addEventListener("touchstart", (e) => (lx = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => { if (lx === null) return; const dx = e.changedTouches[0].clientX - lx; if (Math.abs(dx) > 40) showLb(li + (dx > 0 ? 1 : -1)); lx = null; });

// ---------- date picker for the contact form (opens on click) ----------
const DAY = 864e5;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const parse = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
const heDate = (d) => d.split("-").reverse().join(".");
(() => {
  const dp = $(".dp"), root = $(".dp-box", dp), months = $(".cal-months", root), sum = $(".cal-sum", root);
  const ok = $(".dp-ok", root), clr = $(".cal-clear", root);
  const MONTHS = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
  const now = new Date(), first = iso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const last = iso(Date.UTC(now.getFullYear() + 1, now.getMonth(), now.getDate()));
  let y = +first.slice(0, 4), m = +first.slice(5, 7) - 1, cin = null, cout = null, lastFocus, closeT;
  const count = () => (innerWidth <= 700 ? 1 : 2);
  const monthHtml = (yy, mm) => {
    const start = Date.UTC(yy, mm, 1), days = new Date(Date.UTC(yy, mm + 1, 0)).getUTCDate(), pad = new Date(start).getUTCDay();
    let h = `<div class="cal-m"><h3>${MONTHS[mm]} ${yy}</h3><div class="cal-g"><b>א</b><b>ב</b><b>ג</b><b>ד</b><b>ה</b><b>ו</b><b>ש</b>${"<span></span>".repeat(pad)}`;
    for (let i = 0; i < days; i++) {
      const d = iso(start + i * DAY), cls = [], out = d < first || d > last;
      const canOut = cin && !cout && d > cin;
      if (out) cls.push("off");
      if (canOut) cls.push("can-out");
      if (d === cin) cls.push("cin"); if (d === cout) cls.push("cout");
      if (cin && cout && d > cin && d < cout) cls.push("mid");
      h += `<button type="button" data-d="${d}" class="${cls.join(" ")}" ${out ? "disabled" : ""} aria-label="${heDate(d)}" aria-pressed="${d === cin || d === cout}">${i + 1}${d === cin ? "<em>הגעה</em>" : d === cout ? "<em>עזיבה</em>" : ""}</button>`;
    }
    return h + "</div></div>";
  };
  const fill = () => {
    $("#cin").value = cin || ""; $("#cout").value = cout || "";
    $$(".date-field").forEach((b) => {
      const v = b.dataset.dp === "cin" ? cin : cout;
      $("span", b).textContent = v ? heDate(v) : "בחרו תאריך";
      b.classList.toggle("has", !!v);
    });
  };
  const draw = () => {
    let h = "", yy = y, mm = m;
    for (let k = 0; k < count(); k++) { h += monthHtml(yy, mm); mm++; if (mm > 11) { mm = 0; yy++; } }
    months.innerHTML = h;
    $(".cal-prev", root).disabled = `${y}-${String(m + 1).padStart(2, "0")}` <= first.slice(0, 7);
    $(".cal-next", root).disabled = `${yy}-${String(mm + 1).padStart(2, "0")}` > last.slice(0, 7);
    const n = cin && cout ? (parse(cout) - parse(cin)) / DAY : 0;
    sum.innerHTML = !cin ? "" : !cout ? `הגעה: <b>${heDate(cin)}</b> · בחרו תאריך עזיבה`
      : `הגעה: <b>${heDate(cin)}</b> · עזיבה: <b>${heDate(cout)}</b> · ${n === 1 ? "לילה אחד" : n + " לילות"}`;
    ok.hidden = !(cin && cout); clr.hidden = !cin;
    const stIn = $(".st-in", root), stOut = $(".st-out", root);
    stIn.className = "st-in " + (cin ? "done" : "now");
    stOut.className = "st-out " + (cout ? "done" : cin ? "now" : "");
    $("small", stIn).textContent = cin ? heDate(cin) : "בחרו יום";
    $("small", stOut).textContent = cout ? heDate(cout) : cin ? "עכשיו בחרו יום" : "בחרו יום";
    root.classList.toggle("picking-out", !!(cin && !cout));
  };
  const open = (which, from) => {
    lastFocus = from; clearTimeout(closeT);
    if (which === "cin" && cin && cout) { cin = null; cout = null; }   // start over from the arrival day
    if (which === "cout" && cin) cout = null;
    const at = (which === "cout" && cin) || cin || first;
    y = +at.slice(0, 4); m = +at.slice(5, 7) - 1;
    draw(); fill();
    dp.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => dp.classList.add("open"));
    $(".dp-x", root).focus();
  };
  const close = () => {
    clearTimeout(closeT);
    if (cin && !cout) { cin = null; fill(); }   // an arrival day alone is not kept
    dp.classList.remove("open"); if ($(".bk").hidden) document.body.classList.remove("no-scroll");
    setTimeout(() => (dp.hidden = true), 250);
    lastFocus && lastFocus.focus();
  };
  $$(".date-field").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); open(b.dataset.dp, b); }));
  // the label text above each field opens it too
  $$(".form .lbl").forEach((l) => l.addEventListener("click", (e) => { if (!e.target.closest(".date-field")) $(".date-field", l).click(); }));
  months.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-d]"); if (!b || b.disabled) return;
    const d = b.dataset.d;
    if (cin && !cout && d > cin) { cout = d; fill(); draw(); closeT = setTimeout(close, 900); }
    else { cin = d; cout = null; fill(); draw(); const st = $(".st-out", root); st.classList.remove("pulse"); void st.offsetWidth; st.classList.add("pulse"); }
  });
  months.addEventListener("mouseover", (e) => {
    const b = e.target.closest("button[data-d]");
    $$(".pv", months).forEach((x) => x.classList.remove("pv"));
    if (!b || !cin || cout || !b.classList.contains("can-out")) return;
    $$("button[data-d]", months).forEach((x) => { if (x.dataset.d > cin && x.dataset.d <= b.dataset.d) x.classList.add("pv"); });
  });
  months.addEventListener("mouseleave", () => $$(".pv", months).forEach((x) => x.classList.remove("pv")));
  const step = (k) => { m += k * count(); while (m > 11) { m -= 12; y++; } while (m < 0) { m += 12; y--; } draw(); };
  $(".cal-prev", root).onclick = () => step(-1);
  $(".cal-next", root).onclick = () => step(1);
  clr.onclick = () => { clearTimeout(closeT); cin = null; cout = null; fill(); draw(); };
  ok.onclick = close;
  $(".dp-x", root).onclick = close;
  dp.addEventListener("click", (e) => { if (e.target === dp) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !dp.hidden) close(); });
  let w = innerWidth; addEventListener("resize", () => { if ((w <= 700) !== (innerWidth <= 700)) { w = innerWidth; if (!dp.hidden) draw(); } });
})();

// ---------- "בדיקת זמינות" opens the same form in a dialog ----------
(() => {
  const bk = $(".bk"), box = $(".bk-box", bk), form = $(".form-box"), home = $(".form-home");
  let from = null;
  const open = (a) => {
    from = a;
    home.style.minHeight = home.offsetHeight + "px";       // the page keeps its height while the form is away
    box.appendChild(form);
    bk.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => bk.classList.add("open"));
    $(".bk-x", bk).focus();
  };
  const close = () => {
    if (bk.hidden) return;
    bk.classList.remove("open"); document.body.classList.remove("no-scroll");
    setTimeout(() => { bk.hidden = true; home.appendChild(form); home.style.minHeight = ""; }, 250);
    from && from.focus();
  };
  $$("[data-book]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); open(a); }));
  $(".bk-x", bk).onclick = close;
  bk.addEventListener("click", (e) => { if (e.target === bk) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && $(".dp").hidden) close(); });
})();

// ---------- form -> WhatsApp ----------
$(".form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const lines = [`שלום, אשמח לבדוק זמינות ב${BIZ.name}`];
  if (f.get("name")) lines.push("שם: " + f.get("name"));
  if (f.get("cin")) lines.push(`תאריכים: ${heDate(f.get("cin"))}${f.get("cout") ? " עד " + heDate(f.get("cout")) : ""}`);
  if (f.get("adults")) lines.push("מבוגרים: " + f.get("adults"));
  if (f.get("kids")) lines.push("ילדים: " + f.get("kids"));
  if (f.get("msg")) lines.push(f.get("msg"));
  open(waLink(lines.join("\n")), "_blank", "noopener");
});

// ---------- cookie notice ----------
(() => {
  const c = $(".cookie"), KEY = "terra-nova-cookies";
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) return;
  document.body.classList.add("cookie-open");
  setTimeout(() => { c.hidden = false; requestAnimationFrame(() => c.classList.add("in")); }, 1200);
  const close = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} c.classList.remove("in"); document.body.classList.remove("cookie-open"); setTimeout(() => (c.hidden = true), 400); };
  $(".ok", c).onclick = () => close("yes");
  $(".no", c).onclick = () => close("no");
})();

// ---------- accessibility ----------
const a11y = $(".a11y");
$(".a11y-btn").onclick = () => { const o = a11y.classList.toggle("open"); $(".a11y-btn").setAttribute("aria-expanded", o); };
$$(".a11y [data-cls]").forEach((b) => (b.onclick = () => { const on = document.body.classList.toggle(b.dataset.cls); b.setAttribute("aria-pressed", on); }));

