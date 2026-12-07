(function () {
  var root = document.documentElement;
  var nav = document.getElementById('nav');
  var btn = document.getElementById('menuBtn');
  var menu = document.getElementById('menu');
  root.classList.add('js');
  document.getElementById('year').textContent = new Date().getFullYear();

  // Sticky nav style
  function onScroll() { nav.classList.toggle('solid', window.scrollY > 24); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  function setMenu(open) {
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  btn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Scroll reveal
  var items = [].slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Active nav link
  var links = [].slice.call(menu.querySelectorAll('a:not(.pill)'));
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['about', 'services', 'contact'].forEach(function (id) { spy.observe(document.getElementById(id)); });
  }

  // Contact form: validates, then opens the visitor's email app (no server needed)
  var form = document.getElementById('form');
  var status = document.getElementById('status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, ok = true;
    ['name', 'email', 'message'].forEach(function (n) {
      var v = f[n].value.trim();
      var bad = !v || (n === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v));
      f[n].classList.toggle('invalid', bad);
      if (bad) ok = false;
    });
    status.className = 'status';
    if (!ok) { status.classList.add('err'); status.textContent = 'Please complete all fields with a valid email address.'; return; }
    var body = 'Name: ' + f.name.value + '\nEmail: ' + f.email.value + '\n\n' + f.message.value;
    window.location.href = 'mailto:hello@maxime.example?subject=' + encodeURIComponent('Project enquiry from ' + f.name.value) + '&body=' + encodeURIComponent(body);
    status.textContent = 'Thank you. Your email app should open with your message ready to send.';
    form.reset();
  });
})();
