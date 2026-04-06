/*!
 * webflow.js  —  Detha site interactions
 * Mirrors Webflow IX2 (Interactions 2.0) pattern:
 *   - Custom cursor via requestAnimationFrame loop
 *   - Scroll-triggered "appear" interactions (IntersectionObserver → .tge-ix2-appear--in)
 *   - Navbar scroll state
 *   - Loader / preloader
 *   - Text cycle animation
 *   - Counter animations
 */
;(function () {
  'use strict';

  /* ─────────────────────────────────────────
     Webflow-style namespace + ready helper
  ───────────────────────────────────────── */
  var Webflow = window.Webflow = window.Webflow || {};
  Webflow.require = function (mod) { return Webflow[mod] || {}; };
  Webflow.push    = function (fn)  { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); };

  /* ─────────────────────────────────────────
     1. Loader / Preloader  (mirrors Webflow page-load interaction)
  ───────────────────────────────────────── */
  Webflow.push(function () {
    var loader = document.querySelector('.tge-loader');
    if (!loader) return;
    window.addEventListener('load', function () {
      setTimeout(function () {
        loader.classList.add('tge-loader--hidden');
      }, 1800);
    });
  });

  /* ─────────────────────────────────────────
     2. Custom Cursor  (mirrors Webflow IX2 mouse-move trigger)
  ───────────────────────────────────────── */
  Webflow.push(function () {
    var dot  = document.querySelector('.tge-cursor');
    var ring = document.querySelector('.tge-cursor-ring');
    if (!dot || !ring) return;

    var mx = 0, my = 0;
    var rx = 0, ry = 0;

    document.addEventListener('mousemove', function (e) {
      mx = e.clientX;
      my = e.clientY;
    });

    (function rafLoop() {
      dot.style.left = mx + 'px';
      dot.style.top  = my + 'px';
      rx += (mx - rx) * 0.13;
      ry += (my - ry) * 0.13;
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(rafLoop);
    }());
  });

  /* ─────────────────────────────────────────
     3. Navbar scroll state  (mirrors Webflow scroll-into-view)
  ───────────────────────────────────────── */
  Webflow.push(function () {
    var nav = document.querySelector('.tge-navbar');
    if (!nav) return;
    window.addEventListener('scroll', function () {
      if (window.scrollY > 30) {
        nav.classList.add('tge-navbar--scrolled');
      } else {
        nav.classList.remove('tge-navbar--scrolled');
      }
    }, { passive: true });
  });

  /* ─────────────────────────────────────────
     4. Scroll-reveal  (mirrors Webflow IX2 "Appear" interaction)
     Elements with .tge-ix2-appear gain .tge-ix2-appear--in on viewport entry.
  ───────────────────────────────────────── */
  Webflow.push(function () {
    var targets = document.querySelectorAll('.tge-ix2-appear');
    if (!targets.length) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('tge-ix2-appear--in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    targets.forEach(function (el) { io.observe(el); });
  });

  /* ─────────────────────────────────────────
     5. Text cycle — "redefine / reconstruct / reconfigure"
     Mirrors Webflow IX2 loop interaction on a text element.
  ───────────────────────────────────────── */
  Webflow.push(function () {
    var el = document.querySelector('.tge-features__cycle-word');
    if (!el) return;

    var words = ['redefine', 'reconstruct', 'reconfigure'];
    var idx   = 0;

    el.style.transition = 'opacity .28s';

    setInterval(function () {
      el.style.opacity = '0';
      setTimeout(function () {
        idx = (idx + 1) % words.length;
        el.textContent = words[idx];
        el.style.opacity = '1';
      }, 280);
    }, 2200);
  });

  /* ─────────────────────────────────────────
     6. Counter animation  (mirrors Webflow IX2 number-count utility)
  ───────────────────────────────────────── */
  Webflow.push(function () {
    var s1 = document.getElementById('tge-stat-1');
    var s2 = document.getElementById('tge-stat-2');
    if (!s1 || !s2) return;

    var fired = false;

    function countUp(el, target, duration) {
      var start = 0;
      var step  = target / (duration / 16);
      var timer = setInterval(function () {
        start = Math.min(start + step, target);
        el.textContent = Math.round(start);
        if (start >= target) clearInterval(timer);
      }, 16);
    }

    var section = document.querySelector('.tge-section-access');
    if (!section) return;

    var statsObs = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting && !fired) {
        fired = true;
        countUp(s1, 100, 2000);
        countUp(s2, 47,  2000);
      }
    }, { threshold: 0.3 });

    statsObs.observe(section);
  });

}());
