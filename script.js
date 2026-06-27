// Thandululo General Enterprise - UI interactions

// Preload critical images so pictures show immediately on first launch
(function preloadImages(){
  const srcs = [
    'images/Logo.jpg',
    'images/IMG-20260402-WA0042.jpg'
  ];
  srcs.forEach((src) => {
    const img = new Image();
    img.decoding = 'async';
    img.loading = 'eager';
    img.src = src;
  });
})();

// Mobile nav toggle
const hamburger = document.querySelector('[data-hamburger]');
const mobilePanel = document.querySelector('[data-mobile-panel]');


function setMobileOpen(open){
  if(!mobilePanel) return;
  mobilePanel.classList.toggle('open', open);
}

if(hamburger){
  hamburger.addEventListener('click', () => {
    const isOpen = mobilePanel?.classList.contains('open');
    setMobileOpen(!isOpen);
  });
}

// Close mobile menu on nav click
function wireNavClose(){
  document.querySelectorAll('a[data-nav]').forEach(a => {
    a.addEventListener('click', () => setMobileOpen(false));
  });
}
wireNavClose();

// Active link + reveal animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if(e.isIntersecting){
      e.target.classList.add('in');
      observer.unobserve(e.target);
    }
  });
},{threshold:0.14});

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Set active nav item based on scroll position
const sections = Array.from(document.querySelectorAll('section[data-section]'));
const navLinks = Array.from(document.querySelectorAll('[data-nav]'));

function setActiveById(id){
  navLinks.forEach(a => {
    const target = a.getAttribute('href') || '';
    const match = target === `#${id}`;
    a.classList.toggle('active', match);
  });
}

function initScrollSpy(){
  if(!sections.length) return;
  const onScroll = () => {
    const y = window.scrollY + 120;
    let current = sections[0].id;
    for(const s of sections){
      const top = s.offsetTop;
      if(top <= y) current = s.id;
    }
    setActiveById(current);
  };
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
}
initScrollSpy();

// Smooth scroll fallback for in-page links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if(!href || href === '#') return;
    const el = document.querySelector(href);
    if(!el) return;

    e.preventDefault();
    const top = el.getBoundingClientRect().top + window.scrollY - 78;
    window.scrollTo({top, behavior:'smooth'});
  });
});

