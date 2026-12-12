
document.getElementById("year").textContent =
    new Date().getFullYear();
// 1. Scroll reveal
const revealItems = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    } else {
      entry.target.classList.remove('active');
    }
  });
}, { threshold: 0.15 });

revealItems.forEach((item) => observer.observe(item));

// 2. Typing effect
const words = ["Cybersecurity Enthusiast", "Aspiring Ethical Hacker", "Nmap Learner"];
const typingEl = document.querySelector('.typing');
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  if (!typingEl) return;
  const word = words[wordIndex];
  typingEl.textContent = word.substring(0, charIndex);
  charIndex += deleting ? -1 : 1;

  if (!deleting && charIndex > word.length) {
    deleting = true;
    setTimeout(type, 1200);
    return;
  }
  if (deleting && charIndex < 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    charIndex = 0;
  }
  setTimeout(type, deleting ? 50 : 100);
}
type();

// 3. Navbar shadow on scroll
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }
});
// ===== Terminal typing animation =====
const termBody = document.getElementById('termBody');

const termLines = [
  {
    cmd: "whoami",
    out: '<span class="t-name">Abdul Qadir</span>'
  },
  {
    cmd: "role",
    out: "Cybersecurity Student | Aspiring Ethical Hacker"
  },
  {
    cmd: "skills",
    out: '<span class="t-tag">Linux</span><span class="t-tag">Networking</span><span class="t-tag">Nmap</span><span class="t-tag">Python</span>'
  },
  {
    cmd: "tools",
    out: '<span class="t-tag">Wireshark</span><span class="t-tag">Kali Linux</span>'
  },

  {
    cmd: "status",
    out: '<span class="t-live"></span>Learning &amp; Building...'
  }
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runTerminal() {
  if (!termBody) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const speed = reduce ? 0 : 70;

  while (true) {
    termBody.innerHTML = '';

    for (const line of termLines) {
      const row = document.createElement('div');
      row.className = 't-row';
      row.innerHTML =
        '<span class="t-prompt">qadir@cyber:~$</span> ' +
        '<span class="t-cmd"></span><span class="t-cursor"></span>';
      termBody.appendChild(row);

      const cmdEl = row.querySelector('.t-cmd');
      for (const ch of line.cmd) {
        cmdEl.textContent += ch;
        await sleep(speed);
      }
      await sleep(250);
      row.querySelector('.t-cursor').remove();

      const out = document.createElement('div');
      out.className = 't-out';
      out.innerHTML = line.out;
      termBody.appendChild(out);
      await sleep(350);
    }

    const last = document.createElement('div');
    last.className = 't-row';
    last.innerHTML =
      '<span class="t-prompt">qadir@cyber:~$</span> <span class="t-cursor"></span>';
    termBody.appendChild(last);

    await sleep(4000);   // 4 second ruk kar dobara shuru
  }
}runTerminal();
// Mobile menu toggle
// ===== Mobile menu (animated) =====
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn && navLinks) {
  function setMenu(open) {
    navLinks.classList.toggle('open', open);
    menuBtn.classList.toggle('active', open);
    menuBtn.setAttribute('aria-expanded', open);
  }

  // button par click: khulna / band hona
  menuBtn.addEventListener('click', () => {
    setMenu(!navLinks.classList.contains('open'));
  });

  // kisi link par click: menu band
  navLinks.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => setMenu(false));
  });

  // menu ke bahar click: band
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
      setMenu(false);
    }
  });

  // Esc dabane par band
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });

  // screen bari ho jaye (laptop) to menu band
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) setMenu(false);
  });

  // scroll karne par current section ka link highlight
  const sections = document.querySelectorAll('section[id]');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.querySelectorAll('a').forEach((a) => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach((s) => spy.observe(s));
}