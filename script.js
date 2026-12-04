// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'Close' : 'Menu';
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
    toggle.textContent = 'Menu';
  }));
}

// Contact form: opens the visitor's email app with the message filled in.
// (GitHub Pages can't process forms on its own; swap for Formspree or similar if needed.)
document.querySelectorAll('.contact-form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.first.checkValidity()) { form.first.reportValidity(); return; }
    const email = form.email.value.trim();
    if (!email || !form.email.checkValidity()) {
      form.email.focus();
      form.email.reportValidity();
      return;
    }
    const name = [form.first.value, form.last.value].filter(Boolean).join(' ').trim();
    const subject = `Website inquiry${name ? ' from ' + name : ''}`;
    const body = `Name: ${name || '-'}\nEmail: ${email}\n\n${form.message.value}`;
    const note = form.querySelector('.form-note');
    if (note) note.textContent = 'Opening your email app… If nothing happens, write to info@iecindustries.net';
    window.location.href = `mailto:info@iecindustries.net?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});

// Fade sections in as they scroll into view
const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 }) : null;
document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('visible'));

// Header shadow once the page scrolls
const header = document.querySelector('.site-header');
const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
