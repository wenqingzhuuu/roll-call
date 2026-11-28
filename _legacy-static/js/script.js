(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- subtle scroll parallax (translateY via --py) ---------- */
  var parallaxEls = document.querySelectorAll('[data-parallax]');
  if (!reduceMotion && parallaxEls.length) {
    var ticking = false;
    function update() {
      var vh = window.innerHeight;
      parallaxEls.forEach(function (el) {
        var speed = parseFloat(el.getAttribute('data-parallax') || '0');
        var rect = el.getBoundingClientRect();
        var offset = (rect.top + rect.height / 2 - vh / 2) * speed;
        el.style.setProperty('--py', offset.toFixed(1) + 'px');
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  }

  /* ---------- 2.5D stage tilt ---------- */
  var stage = document.getElementById('stage');
  var stageInner = document.getElementById('stageInner');
  if (stage && stageInner && !reduceMotion) {
    var raf = null;
    stage.addEventListener('mousemove', function (e) {
      var r = stage.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        stageInner.style.transform =
          'rotateY(' + (px * 10).toFixed(2) + 'deg) rotateX(' + (-py * 8).toFixed(2) + 'deg)';
      });
    });
    stage.addEventListener('mouseleave', function () {
      if (raf) cancelAnimationFrame(raf);
      stageInner.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  /* ---------- index floating hover image ---------- */
  var list = document.getElementById('indexList');
  var hoverImg = document.getElementById('hoverImg');
  var hoverImgEl = hoverImg ? hoverImg.querySelector('img') : null;
  if (list && hoverImg && hoverImgEl) {
    list.querySelectorAll('.index-item').forEach(function (item) {
      item.addEventListener('mouseenter', function () {
        var src = item.getAttribute('data-img');
        if (src) { hoverImgEl.src = src; hoverImg.classList.add('is-on'); }
      });
      item.addEventListener('mouseleave', function () {
        hoverImg.classList.remove('is-on');
      });
    });
    list.addEventListener('mousemove', function (e) {
      hoverImg.style.transform =
        'translate(' + (e.clientX + 24) + 'px,' + (e.clientY - 160) + 'px)';
    });
  }
})();
