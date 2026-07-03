/* ============================================================
   Dada Haber — UI Davranışları (dh-ui.js)
   Bağımlılıksız vanilla JS. Arayüz prototipi: gerçek ses/veri yok.
   ============================================================ */
(function () {
  "use strict";

  var doc = document;

  /* ---------- Yardımcılar ---------- */
  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }

  function store(key, value) {
    try {
      if (arguments.length === 1) {
        var raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
      }
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { return null; }
  }

  var toastEl = null;
  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = doc.createElement("div");
      toastEl.className = "dh-toast";
      toastEl.setAttribute("role", "status");
      doc.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2600);
  }

  /* ---------- Tema (koyu tema tam uygulaması Faz 2) ---------- */
  var savedTheme = store("dh-theme");
  if (savedTheme === "dark") {
    doc.documentElement.setAttribute("data-theme", "dark");
  }

  function initTheme() {
    $$("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var html = doc.documentElement;
        var isDark = html.getAttribute("data-theme") === "dark";
        if (isDark) {
          html.removeAttribute("data-theme");
          store("dh-theme", "light");
          toast("Açık temaya geçildi");
        } else {
          html.setAttribute("data-theme", "dark");
          store("dh-theme", "dark");
          toast("Koyu tema ön izleme — tam uygulama Faz 2'de");
        }
      });
    });
  }

  /* ---------- Mobil menü çekmecesi ---------- */
  function initDrawer() {
    var drawer = $("[data-drawer]");
    if (!drawer) return;

    function setOpen(open) {
      drawer.classList.toggle("is-open", open);
      doc.body.style.overflow = open ? "hidden" : "";
      $$("[data-drawer-open]").forEach(function (b) {
        b.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    $$("[data-drawer-open]").forEach(function (btn) {
      btn.addEventListener("click", function () { setOpen(true); });
    });
    $$("[data-drawer-close]", drawer).forEach(function (el) {
      el.addEventListener("click", function () { setOpen(false); });
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  /* ---------- Sticky header küçülme ---------- */
  function initHeaderShrink() {
    var header = $("[data-header]");
    if (!header) return;
    var ticking = false;
    function update() {
      header.classList.toggle("is-compact", window.scrollY > 24);
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* ---------- Son dakika şeridi: duraklat ---------- */
  function initTicker() {
    $$("[data-ticker-pause]").forEach(function (btn) {
      var strip = btn.closest(".dh-breaking");
      if (!strip) return;
      btn.addEventListener("click", function () {
        var paused = strip.classList.toggle("is-paused");
        btn.setAttribute("aria-pressed", paused ? "true" : "false");
      });
    });
  }

  /* ---------- Yatay carousel okları ---------- */
  function initCarousels() {
    $$("[data-carousel]").forEach(function (wrap) {
      var track = $("[data-carousel-track]", wrap);
      if (!track) return;
      var prev = $("[data-carousel-prev]", wrap);
      var next = $("[data-carousel-next]", wrap);
      if (!prev || !next) return;

      function step() {
        var item = track.firstElementChild;
        return item ? item.getBoundingClientRect().width + 16 : 320;
      }
      function updateState() {
        var max = track.scrollWidth - track.clientWidth - 4;
        prev.disabled = track.scrollLeft <= 4;
        next.disabled = track.scrollLeft >= max;
      }
      prev.addEventListener("click", function () {
        track.scrollBy({ left: -step() * 2, behavior: "smooth" });
      });
      next.addEventListener("click", function () {
        track.scrollBy({ left: step() * 2, behavior: "smooth" });
      });
      track.addEventListener("scroll", updateState, { passive: true });
      window.addEventListener("resize", updateState);
      updateState();
    });
  }

  /* ---------- Gündemini Seç ---------- */
  function initTopics() {
    var chips = $$("[data-topic]");
    var saved = store("dh-topics") || [];

    // Kategori bloklarında "İlgini çekebilir" rozetleri
    function flagBlocks(topics) {
      $$("[data-cat-block]").forEach(function (block) {
        var flag = $(".dh-interest-flag", block);
        if (!flag) return;
        var on = topics.indexOf(block.getAttribute("data-cat-block")) !== -1;
        flag.classList.toggle("is-visible", on);
      });
    }

    if (chips.length) {
      chips.forEach(function (chip) {
        var key = chip.getAttribute("data-topic");
        var on = saved.indexOf(key) !== -1;
        chip.classList.toggle("is-on", on);
        chip.setAttribute("aria-pressed", on ? "true" : "false");

        chip.addEventListener("click", function () {
          var topics = store("dh-topics") || [];
          var idx = topics.indexOf(key);
          if (idx === -1) { topics.push(key); } else { topics.splice(idx, 1); }
          store("dh-topics", topics);
          var nowOn = idx === -1;
          chip.classList.toggle("is-on", nowOn);
          chip.setAttribute("aria-pressed", nowOn ? "true" : "false");
          flagBlocks(topics);

          var note = $("[data-topics-note]");
          if (note) {
            note.classList.add("is-saved");
            note.textContent = topics.length
              ? "Seçimin kaydedildi — " + topics.length + " kategori takipte. Sana özel vurgular aşağıda."
              : "Seçim yapmadın. Kategorilere dokunarak gündemini kişiselleştir.";
          }
        });
      });
    }

    flagBlocks(saved);
  }

  /* ---------- Okuma ilerleme çubuğu ---------- */
  function initProgress() {
    var bar = $("[data-progress]");
    var target = $("[data-progress-target]");
    if (!bar || !target) return;

    function update() {
      var rect = target.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var done = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      bar.style.width = (total > 0 ? (done / total) * 100 : 0) + "%";
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- Sesli oynatıcı UI durumu (gerçek ses yok) ---------- */
  var ICON_PLAY = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.5v11l9-5.5-9-5.5z"/></svg>';
  var ICON_PAUSE = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2h3v12H4zM9 2h3v12H9z"/></svg>';

  function initPlayers() {
    $$("[data-player]").forEach(function (player) {
      var btn = $("[data-player-btn]", player);
      var fill = $("[data-player-fill]", player);
      var timeEl = $("[data-player-time]", player);
      if (!btn) return;

      var duration = parseInt(player.getAttribute("data-duration") || "300", 10);
      var elapsed = 0;
      var timer = null;

      function fmt(s) {
        var m = Math.floor(s / 60);
        var sec = s % 60;
        return m + ":" + (sec < 10 ? "0" : "") + sec;
      }
      function render() {
        if (fill) fill.style.width = Math.min((elapsed / duration) * 100, 100) + "%";
        if (timeEl) timeEl.textContent = fmt(elapsed);
      }
      function stop() {
        clearInterval(timer);
        timer = null;
        player.classList.remove("is-playing");
        btn.innerHTML = ICON_PLAY;
        btn.setAttribute("aria-label", "Oynat (örnek arayüz)");
      }

      btn.addEventListener("click", function () {
        if (timer) { stop(); return; }
        player.classList.add("is-playing");
        btn.innerHTML = ICON_PAUSE;
        btn.setAttribute("aria-label", "Duraklat");
        timer = setInterval(function () {
          elapsed += 1;
          if (elapsed >= duration) { elapsed = 0; stop(); }
          render();
        }, 1000);
      });

      btn.innerHTML = ICON_PLAY;
      render();
    });

    // Kart üzerindeki küçük "Dinle" butonları — yalnız UI durumu
    $$("[data-listen]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        var on = btn.classList.toggle("is-playing");
        var label = $("span", btn);
        if (label) label.textContent = on ? "Duraklat" : "Dinle";
        if (on) toast("Örnek arayüz — bu prototipte ses dosyası yok");
      });
    });
  }

  /* ---------- Makale araçları ---------- */
  function initArticleTools() {
    var article = $("[data-progress-target]");

    $$("[data-font-size]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!article) return;
        var cur = parseFloat(article.style.getPropertyValue("--article-scale") || "1");
        var dir = btn.getAttribute("data-font-size") === "up" ? 0.08 : -0.08;
        var next = Math.min(1.32, Math.max(0.84, cur + dir));
        article.style.setProperty("--article-scale", next.toFixed(2));
      });
    });

    $$("[data-share]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var url = window.location.href;
        if (navigator.share) {
          navigator.share({ title: doc.title, url: url }).catch(function () {});
        } else if (navigator.clipboard) {
          navigator.clipboard.writeText(url).then(function () {
            toast("Bağlantı panoya kopyalandı");
          });
        }
      });
    });

    $$("[data-save]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var on = btn.classList.toggle("is-saved");
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        toast(on ? "Kaydedilenlere eklendi (örnek)" : "Kaydedilenlerden çıkarıldı");
      });
    });
  }

  /* ---------- Bülten formu (örnek) ---------- */
  function initNewsletter() {
    $$("[data-newsletter]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        toast("Bu bir tasarım prototipi — kayıt alınmadı");
        form.reset();
      });
    });
  }

  /* ---------- Başlat ---------- */
  function init() {
    initTheme();
    initDrawer();
    initHeaderShrink();
    initTicker();
    initCarousels();
    initTopics();
    initProgress();
    initPlayers();
    initArticleTools();
    initNewsletter();
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
