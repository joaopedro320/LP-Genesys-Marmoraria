(function () {
  var cfg = window.QH4_CONFIG;

  var top = document.querySelector(".top");
  function onScroll() { if (top) top.classList.toggle("solid", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var bg = document.querySelector(".hero-bg");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (bg && !reduce) {
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      if (y < window.innerHeight) bg.style.transform = "translate3d(0," + (y * 0.25) + "px,0)";
    }, { passive: true });
  }

  (function () {
    var hero = document.querySelector(".hero");
    var slides = document.querySelectorAll(".hs-slide");
    var bars = document.querySelectorAll(".hs-bars button");
    var num = document.querySelector(".hs-num"), txt = document.querySelector(".hs-txt");
    if (!slides.length) return;
    var cur = 0, timer = null, DUR = 6500;
    function go(i) {
      slides[cur].classList.remove("is-on");
      bars.forEach(function (b, k) { b.classList.remove("is-on"); b.classList.toggle("done", k < i); });
      cur = (i + slides.length) % slides.length;
      if (cur === 0) bars.forEach(function (b) { b.classList.remove("done"); });
      slides[cur].classList.add("is-on");
      void bars[cur].offsetWidth;
      bars[cur].classList.add("is-on");
      txt.style.opacity = 0;
      setTimeout(function () {
        num.textContent = "0" + (cur + 1);
        txt.textContent = bars[cur].getAttribute("aria-label");
        txt.style.opacity = 1;
      }, 300);
      restart();
    }
    function restart() { clearTimeout(timer); if (!reduce) timer = setTimeout(function () { go(cur + 1); }, DUR); }
    bars.forEach(function (b, i) { b.addEventListener("click", function () { if (i !== cur) go(i); }); });
    document.addEventListener("visibilitychange", function () { if (document.hidden) clearTimeout(timer); else restart(); });
    restart();
  })();

  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = window.qh4WaLink();
    a.target = "_blank";
    a.rel = "noopener";
    a.addEventListener("click", function () {
      window.qh4Track("whatsapp_click", { wa_local: a.getAttribute("data-wa") });
    });
  });

  var rv = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add("in"); }); }

  document.querySelectorAll(".know-item button").forEach(function (b) {
    b.addEventListener("click", function () {
      var it = b.closest(".know-item");
      var open = !it.classList.contains("open");
      it.classList.toggle("open", open);
      b.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  var track = document.querySelector(".track");
  function step(dir) {
    if (!track) return;
    var card = track.querySelector(".shot");
    var w = card ? card.getBoundingClientRect().width + 16 : 300;
    track.scrollBy({ left: dir * w, behavior: reduce ? "auto" : "smooth" });
  }
  var prev = document.querySelector("[data-prev]"), next = document.querySelector("[data-next]");
  if (prev) prev.addEventListener("click", function () { step(-1); });
  if (next) next.addEventListener("click", function () { step(1); });
  if (track) track.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });

  var form = document.getElementById("orcamento-form");
  if (!form) return;
  var btn = form.querySelector("button[type=submit]");
  var tel = form.querySelector("#f-whats");
  var started = false;

  if (tel) tel.addEventListener("input", function () {
    var d = tel.value.replace(/\D/g, "").slice(0, 11);
    var out = d;
    if (d.length > 2) out = "(" + d.slice(0, 2) + ") " + d.slice(2);
    if (d.length > 7) out = "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
    tel.value = out;
  });

  function check() { btn.disabled = !form.checkValidity(); }
  form.addEventListener("input", function () {
    if (!started) { started = true; window.qh4Track("form_start", { form_id: "orcamento" }); }
    check();
  });
  form.addEventListener("change", check);
  check();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var v = function (id) { var el = form.querySelector(id); return el ? el.value.trim() : ""; };
    var dados = {
      nome: v("#f-nome"), whatsapp: v("#f-whats"), cidade: v("#f-cidade"),
      ambiente: v("#f-ambiente"), material: v("#f-material"), detalhes: v("#f-msg")
    };
    var msg = "Olá, vim pelo site da Gênesys e quero um orçamento.\n\n" +
      "Nome: " + dados.nome + "\n" +
      "WhatsApp: " + dados.whatsapp + "\n" +
      "Cidade: " + dados.cidade + "\n" +
      "Ambiente: " + dados.ambiente + "\n" +
      "Material de interesse: " + dados.material +
      (dados.detalhes ? "\nDetalhes: " + dados.detalhes : "");

    window.qh4Track("generate_lead", { form_id: "orcamento", cidade: dados.cidade, ambiente: dados.ambiente, material: dados.material });
    btn.disabled = true;
    btn.textContent = "Enviando...";

    var destino = cfg.webhook ? cfg.mensagemObrigado : msg;
    try { sessionStorage.setItem("qh4_wa_msg", destino); } catch (err) {}

    function go() { window.location.href = "obrigado.html"; }
    if (cfg.webhook) {
      var body = new URLSearchParams(Object.assign({ origem: "LP Genesys", pagina: location.href }, dados));
      fetch(cfg.webhook, { method: "POST", mode: "no-cors", body: body }).then(go, go);
      setTimeout(go, 2500);
    } else { go(); }
  });
})();

(function () {
  var imgs = Array.prototype.slice.call(document.querySelectorAll("main img:not(.hs-img)"));
  if (!imgs.length) return;
  var icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
  var lb = document.createElement("div");
  lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Imagem ampliada");
  lb.innerHTML = '<div class="lb-stage"><button class="lb-close" type="button" aria-label="Fechar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    '<button class="lb-prev" type="button" aria-label="Imagem anterior"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg></button>' +
    '<img alt=""><button class="lb-next" type="button" aria-label="Próxima imagem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button></div>' +
    '<div class="lb-bar"><span class="lb-cap"></span><span class="lb-count"></span></div>';
  document.body.appendChild(lb);
  var big = lb.querySelector("img"), cap = lb.querySelector(".lb-cap"), count = lb.querySelector(".lb-count");
  var cur = 0, lastFocus = null;

  function caption(img) {
    var fig = img.closest("figure");
    var fc = fig && fig.querySelector("figcaption");
    var h = img.closest(".mat") && img.closest(".mat").querySelector("h3");
    return (fc && fc.textContent) || (h && h.textContent) || img.alt || "";
  }
  function show(i) {
    cur = (i + imgs.length) % imgs.length;
    var src = imgs[cur];
    big.classList.remove("ready");
    big.onload = function () { big.classList.add("ready"); };
    big.src = src.currentSrc || src.src;
    big.alt = src.alt;
    if (big.complete) big.classList.add("ready");
    cap.textContent = caption(src);
    count.textContent = (cur + 1) + " de " + imgs.length;
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    lb.classList.add("open");
    document.documentElement.style.overflow = "hidden";
    lb.querySelector(".lb-close").focus();
    if (window.qh4Track) window.qh4Track("image_expand", { image: imgs[cur].getAttribute("src") });
  }
  function close() {
    lb.classList.remove("open");
    document.documentElement.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  imgs.forEach(function (img, i) {
    img.classList.add("zoomable");
    img.setAttribute("tabindex", "0");
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", "Ampliar imagem: " + (img.alt || "foto"));
    var host = img.closest(".mat") || img.parentElement;
    if (host && !host.querySelector(".zoom-hint")) {
      if (!img.closest(".mat")) {
        var w = document.createElement("span"); w.className = "zoom-wrap"; w.style.display = "block";
        img.parentNode.insertBefore(w, img); w.appendChild(img); host = w;
      }
      host.insertAdjacentHTML("beforeend", '<span class="zoom-hint" aria-hidden="true">' + icon + "</span>");
    }
    var trigger = img.closest(".mat") || img;
    trigger.addEventListener("click", function (e) {
      if (e.target.closest("a,button")) return;
      open(i);
    });
    if (trigger !== img) trigger.classList.add("zoomable");
    img.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); } });
  });

  lb.querySelector(".lb-close").addEventListener("click", close);
  lb.querySelector(".lb-prev").addEventListener("click", function () { show(cur - 1); });
  lb.querySelector(".lb-next").addEventListener("click", function () { show(cur + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb-stage")) close(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(cur + 1);
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "Tab") {
      var f = lb.querySelectorAll("button"), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  var sx = null;
  lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
  });
})();
