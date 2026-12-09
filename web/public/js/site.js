/* Democracy Routes — progressive enhancement only. No storage, no network.
   Without this file every page is complete and static. */
(function () {
  var d = document;
  d.documentElement.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Language menu: close on Escape or on a click outside.
  var menu = d.querySelector('details.lang');
  if (menu) {
    d.addEventListener('click', function (e) {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
  }

  // Route spine: fills as the reader walks the four stops.
  var route = d.querySelector('[data-route]');
  if (route) {
    var steps = [].slice.call(route.querySelectorAll('[data-step]'));
    var queued = false;
    var update = function () {
      queued = false;
      var vh = window.innerHeight;
      var r = route.getBoundingClientRect();
      var p = Math.max(0, Math.min(1, (vh * 0.62 - r.top) / r.height));
      route.style.setProperty('--p', p.toFixed(4));
      steps.forEach(function (s) {
        s.classList.toggle('on', s.getBoundingClientRect().top < vh * 0.62);
      });
    };
    route.classList.add('live');
    window.addEventListener('scroll', function () {
      if (!queued) { queued = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  var copyStatus = d.querySelector('[data-copy-status]');
  function copied(button, ok) {
    button.textContent = ok ? button.dataset.copiedLabel : button.dataset.failedLabel;
    if (copyStatus) copyStatus.textContent = ok ? button.dataset.copiedLabel : button.dataset.failedLabel;
    window.setTimeout(function () { button.textContent = button.dataset.copyLabel; }, 1800);
  }
  function fallbackCopy(text) {
    var area = d.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    d.body.appendChild(area);
    area.select();
    var ok = d.execCommand('copy');
    area.remove();
    return ok;
  }
  [].forEach.call(d.querySelectorAll('[data-copy-source]'), function (button) {
    button.addEventListener('click', function () {
      var source = d.getElementById(button.dataset.copySource);
      if (!source) return;
      var text = source.textContent;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { copied(button, true); }, function () { copied(button, fallbackCopy(text)); });
      } else {
        copied(button, fallbackCopy(text));
      }
    });
  });

  // Scenes: each drawing assembles itself when it scrolls into view.
  var scenes = [].slice.call(d.querySelectorAll('[data-scene]'));
  if (reduce || !scenes.length || !('IntersectionObserver' in window) || !Element.prototype.animate) return;

  var ease = 'cubic-bezier(.2,.8,.2,1)';
  function play(scene) {
    scene.classList.remove('pending');
    [].forEach.call(scene.querySelectorAll('[data-a]'), function (el) {
      var o = { duration: 700, delay: +el.dataset.d || 0, easing: ease, fill: 'backwards' };
      switch (el.dataset.a) {
        case 'pop':
          el.animate([{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], o);
          break;
        case 'fade':
          el.animate([{ opacity: 0 }, { opacity: 1 }], o);
          break;
        case 'move':
          o.duration = 1500;
          el.animate([
            { transform: 'translate(' + el.dataset.dx + 'px,' + el.dataset.dy + 'px)', opacity: 0 },
            { opacity: 1, offset: 0.2 },
            { transform: 'translate(0,0)', opacity: 1 }
          ], o);
          break;
        case 'draw':
          var len = el.getTotalLength();
          el.style.strokeDasharray = len;
          o.duration = 1100;
          el.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], o);
          break;
        case 'wipe':
          o.duration = 1200;
          el.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], o);
          break;
      }
    });
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { io.unobserve(e.target); play(e.target); }
    });
  }, { threshold: 0.35 });
  scenes.forEach(function (s) {
    if (s.getBoundingClientRect().top > window.innerHeight * 0.85) s.classList.add('pending');
    io.observe(s);
  });
})();
