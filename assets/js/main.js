/* Squirrel Appreciation Day — Cape Town · 29–30 January 2027
   Countdown, reveals, RSVP handling. No frameworks, no tracking. */
(function () {
  'use strict';

  /* ---------- countdown to the garden gates ---------- */
  var countdown = document.querySelector('[data-countdown]');
  if (countdown) {
    var target = new Date(countdown.getAttribute('data-target') || '2027-01-29T19:00:00+02:00');
    var cells = {
      days: countdown.querySelector('[data-cd="days"]'),
      hours: countdown.querySelector('[data-cd="hours"]'),
      minutes: countdown.querySelector('[data-cd="minutes"]'),
      seconds: countdown.querySelector('[data-cd="seconds"]')
    };
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var tick = function () {
      var diff = target.getTime() - Date.now();
      if (diff <= 0) {
        cells.days.textContent = '00';
        cells.hours.textContent = '00';
        cells.minutes.textContent = '00';
        cells.seconds.textContent = '00';
        var label = countdown.querySelector('.countdown__label');
        if (label) label.textContent = 'The gates are open — see you in the garden';
        clearInterval(timer);
        return;
      }
      var s = Math.floor(diff / 1000);
      cells.days.textContent = pad(Math.floor(s / 86400));
      cells.hours.textContent = pad(Math.floor((s % 86400) / 3600));
      cells.minutes.textContent = pad(Math.floor((s % 3600) / 60));
      cells.seconds.textContent = pad(s % 60);
    };
    var timer = setInterval(tick, 1000);
    tick();
  }

  /* ---------- gentle reveals ---------- */
  var revealables = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealables.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- nav shadow ---------- */
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('nav--scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- ticket tier preselection ---------- */
  var tierSelect = document.getElementById('f-tier');
  document.querySelectorAll('[data-tier]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (tierSelect) tierSelect.value = btn.getAttribute('data-tier');
      var panel = document.getElementById('rsvp');
      if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ---------- RSVP form ---------- */
  var form = document.getElementById('rsvp-form');
  var success = document.getElementById('rsvp-success');

  var setErr = function (key, msg) {
    var el = form.querySelector('[data-err="' + key + '"]');
    var field = form.querySelector('#f-' + key);
    if (el) el.textContent = msg || '';
    if (field) field.closest('.field').classList.toggle('field--error', !!msg);
  };

  if (form && success) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();

      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var phone = form.phone.value.trim();
      var tier = form.tier.value;
      var guests = form.guests.value;
      var note = form.note.value.trim();

      var ok = true;
      if (!name) { setErr('name', 'We would love a name for the guest list.'); ok = false; } else setErr('name');
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setErr('email', 'That email looks off — one more try?');
        ok = false;
      } else setErr('email');
      if (!ok) return;

      try {
        var all = JSON.parse(localStorage.getItem('sqday-rsvps') || '[]');
        all.push({ name: name, email: email, phone: phone, tier: tier, guests: guests, note: note, at: new Date().toISOString() });
        localStorage.setItem('sqday-rsvps', JSON.stringify(all));
      } catch (e) { /* private mode — the RSVP still shows its happy face */ }

      var copy = document.getElementById('success-copy');
      if (copy) copy.textContent = 'Thank you, ' + name + '. Your seat is pencilled in — the Quicket link and guest-only details will land in your inbox first.';

      var body = 'RSVP — Squirrel Appreciation Day 2027%0A%0AName: ' + encodeURIComponent(name) +
        '%0AEmail: ' + encodeURIComponent(email) +
        '%0APhone: ' + encodeURIComponent(phone || '—') +
        '%0ATicket: ' + encodeURIComponent(tier) +
        '%0AGuests: ' + encodeURIComponent(guests) +
        '%0ANote: ' + encodeURIComponent(note || '—');
      var mail = document.getElementById('success-mail');
      if (mail) mail.href = 'mailto:team@businesshustle.co.za?subject=' + encodeURIComponent('RSVP — ' + name) + '&body=' + body;

      form.hidden = true;
      success.hidden = false;
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
})();
