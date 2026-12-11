/* Divit site — canlı deneme alanı, renk barı ve sakin görünmeler. */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var alan = document.querySelector('[data-dene]');
  var sayac = document.querySelector('[data-kelime]');
  var bar = document.querySelector('[data-renkbar]');
  var ingilizce = document.documentElement.lang === 'en';

  /* ------------------------------------------------- canlı yazma: kelime sayısı */
  function bosMu() {
    return alan.innerText.replace(/​/g, '').trim() === '';
  }

  function sayaciGuncelle() {
    if (!alan || !sayac) return;
    alan.classList.toggle('bos', bosMu());
    var metin = alan.innerText.replace(/\s+/g, ' ').trim();
    var n = metin ? metin.split(' ').length : 0;
    var birim;
    if (ingilizce) birim = n === 1 ? 'word' : 'words';
    else birim = 'kelime';
    sayac.textContent = n + ' ' + birim;
  }

  if (alan) {
    alan.addEventListener('input', sayaciGuncelle);
    sayaciGuncelle();

    /* ------------------------------------------------------- seçimde renk barı */
    var barGuncelle = function () {
      if (!bar) return;
      var sel = window.getSelection();
      if (!sel || sel.rangeCount === 0 || sel.isCollapsed) {
        bar.classList.remove('gorunur');
        return;
      }
      var aralik = sel.getRangeAt(0);
      if (!alan.contains(aralik.commonAncestorContainer)) {
        bar.classList.remove('gorunur');
        return;
      }
      var r = aralik.getBoundingClientRect();
      if (r.width < 1 && r.height < 1) {
        bar.classList.remove('gorunur');
        return;
      }
      bar.classList.add('gorunur');
      var bw = bar.offsetWidth;
      var bh = bar.offsetHeight;
      var x = r.left + r.width / 2 - bw / 2;
      var y = r.top - bh - 10;
      if (y < 12) y = r.bottom + 10;
      x = Math.max(12, Math.min(x, window.innerWidth - bw - 12));
      bar.style.left = Math.round(x) + 'px';
      bar.style.top = Math.round(y) + 'px';
    };

    var bekleyen = null;
    document.addEventListener('selectionchange', function () {
      if (bekleyen) cancelAnimationFrame(bekleyen);
      bekleyen = requestAnimationFrame(barGuncelle);
    });
    window.addEventListener('scroll', barGuncelle, { passive: true });
    window.addEventListener('resize', barGuncelle);

    if (bar) {
      /* odak ve seçim kaybolmasın */
      var koru = function (e) { e.preventDefault(); };
      bar.addEventListener('mousedown', koru);
      bar.addEventListener('touchstart', koru, { passive: false });

      bar.addEventListener('click', function (e) {
        var b = e.target.closest('[data-renk]');
        if (!b) return;
        e.preventDefault();
        var renk = b.getAttribute('data-renk');
        document.execCommand('styleWithCSS', false, true);
        document.execCommand('foreColor', false, renk === 'sil' ? '#1B1A17' : renk);
        sayaciGuncelle();
        barGuncelle();
      });
    }
  }

  /* ------------------------------------------------------------- görünmeler */
  var hareketAz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ogeler = document.querySelectorAll('[data-beliren]');

  if (hareketAz || !('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(ogeler, function (el) {
      el.classList.add('gorunur');
    });
  } else {
    var gozcu = new IntersectionObserver(
      function (girisler) {
        girisler.forEach(function (g) {
          if (g.isIntersecting) {
            g.target.classList.add('gorunur');
            gozcu.unobserve(g.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
    );
    Array.prototype.forEach.call(ogeler, function (el) {
      gozcu.observe(el);
    });
    /* klavyeyle gelen odak, görünmeyen bir öğeye düşmesin */
    document.addEventListener('focusin', function (e) {
      var kap = e.target.closest && e.target.closest('[data-beliren]');
      if (kap && !kap.classList.contains('gorunur')) {
        kap.style.transition = 'none';
        kap.classList.add('gorunur');
        gozcu.unobserve(kap);
      }
    });
  }
})();
