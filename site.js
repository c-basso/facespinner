/* facespinner.com — page behaviour (no dependencies) */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero wheel: segment i (0-based) is centred at (i + 0.5) * slice degrees clockwise from the pointer.
  var wheel = document.getElementById('spinWheel');
  var hub = document.getElementById('wheelSpin');
  var out = document.getElementById('wheelResult');
  if (wheel && hub) {
    var labels = wheel.querySelectorAll('.spin-wheel-label');
    var n = labels.length || 1;
    var turn = 0;
    var busy = false;
    var spin = function () {
      if (busy) return;
      busy = true;
      hub.disabled = true;
      var pick = Math.floor(Math.random() * n);
      var target = 360 - (pick + 0.5) * (360 / n);
      turn = turn - (turn % 360) + (reduce ? 360 : 360 * 6) + target;
      wheel.style.transform = 'rotate(' + turn + 'deg)';
      window.setTimeout(function () {
        busy = false;
        hub.disabled = false;
        if (out && labels[pick]) {
          out.textContent = labels[pick].textContent;
          out.parentNode.classList.add('has-result');
        }
      }, reduce ? 50 : 4600);
    };
    hub.addEventListener('click', spin);
  }

  // Mobile menu: the header nav collapses behind a toggle on small screens.
  var header = document.querySelector('.site-header');
  var toggle = header && header.querySelector('.nav-toggle');
  if (toggle) {
    var setMenu = function (open) {
      header.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', function () {
      setMenu(!header.classList.contains('is-open'));
    });
    header.querySelectorAll('.site-nav a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (header.classList.contains('is-open') && !header.contains(e.target)) setMenu(false);
    });
  }

  // Small screens: FAQ answers stay in the HTML (SEO) but collapse behind a button.
  if (!window.matchMedia) return;
  var mq = window.matchMedia('(max-width: 760px)');
  var items = document.querySelectorAll('.faq-list .faq-item');
  var done = false;
  function enhance() {
    if (done || !mq.matches || !items.length) return;
    done = true;
    Array.prototype.forEach.call(items, function (item, i) {
      var q = item.querySelector('.faq-q');
      var a = item.querySelector('.faq-a');
      if (!q || !a) return;
      a.id = a.id || 'faq-answer-' + (i + 1);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'faq-toggle';
      btn.setAttribute('aria-controls', a.id);
      while (q.firstChild) btn.appendChild(q.firstChild);
      q.appendChild(btn);
      item.classList.add('is-collapsible');
      var set = function (open) {
        item.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', String(open));
      };
      set(i === 0);
      btn.addEventListener('click', function () { set(!item.classList.contains('is-open')); });
    });
  }
  enhance();
  if (mq.addEventListener) mq.addEventListener('change', enhance);
})();
