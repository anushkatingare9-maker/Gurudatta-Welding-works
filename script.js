// Cursor
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
document.addEventListener('mousemove', e => {
  dot.style.left = e.clientX + 'px';
  dot.style.top = e.clientY + 'px';
  ring.style.left = e.clientX + 'px';
  ring.style.top = e.clientY + 'px';
});
document.querySelectorAll('a,button').forEach(el => {
  el.addEventListener('mouseenter', () => { ring.style.transform = 'translate(-50%,-50%) scale(1.6)'; ring.style.borderColor = 'var(--ember)'; });
  el.addEventListener('mouseleave', () => { ring.style.transform = 'translate(-50%,-50%) scale(1)'; ring.style.borderColor = 'var(--fire)'; });
});

// Loader
window.addEventListener('load', () => {
  setTimeout(() => { document.getElementById('loader').classList.add('hidden'); }, 1500);
});

// Scroll header
window.addEventListener('scroll', () => {
  document.getElementById('mainHeader').classList.toggle('scrolled', window.scrollY > 50);
});

// Typing effect
const phrases = [
  'Your Trusted Welding Solutions Partner',
  'Precision Manufacturing in Maharashtra',
  'Quality Craftsmanship Since Day One',
];
let pi = 0, ci = 0, deleting = false;
function typeLoop() {
  const el = document.getElementById('typing-text');
  if (!el) return;
  const phrase = phrases[pi];
  if (!deleting) {
    el.textContent = phrase.slice(0, ++ci);
    if (ci === phrase.length) { deleting = true; setTimeout(typeLoop, 2000); return; }
  } else {
    el.textContent = phrase.slice(0, --ci);
    if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
  }
  setTimeout(typeLoop, deleting ? 30 : 55);
}
typeLoop();

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Contact form
// NEW - WhatsApp redirect
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const message = document.getElementById('message').value;

  const whatsappNumber = '918010837400'; // your number with country code, no + or spaces

  const text = `Hello Gurudatta Welding Work's! 👋

*Name:* ${name}
*Email:* ${email}
*Phone:* ${phone}

*Message:*
${message}`;

  const encodedText = encodeURIComponent(text);
  const whatsappURL = `https://wa.me/919561939366?text=$Hii%20Gurudatta%20Welding%20Work's!%20👋%0A%0A*Name:*%20${encodeURIComponent(name)}%0A*Email:*%20${encodeURIComponent(email)}%0A*Phone:*%20${encodeURIComponent(phone)}%0A%0A*Message:*%0A${encodedText}`;

  window.open(whatsappURL, '_blank');

  const msg = document.getElementById('formMessage');
  msg.textContent = `Thank you ${name}! Redirecting you to WhatsApp...`;
  msg.classList.add('show');
  this.reset();
  setTimeout(() => msg.classList.remove('show'), 5000);
});

// Ripple
document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const s = document.createElement('span');
    s.className = 'ripple';
    const d = Math.max(this.clientWidth, this.clientHeight);
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX-this.getBoundingClientRect().left-d/2}px;top:${e.clientY-this.getBoundingClientRect().top-d/2}px`;
    this.appendChild(s);
    setTimeout(() => s.remove(), 600);
  });
});