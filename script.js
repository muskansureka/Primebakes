/* Prime Bakes — interactivity & scroll animations */

// === Year ===
document.getElementById('year').textContent = new Date().getFullYear();

// === Sticky navbar ===
const navbar = document.getElementById('navbar');
const onScroll = () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// === Mobile nav toggle ===
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// === Menu data ===
const menuItems = [
  { img: 'assets/cake.jpg', title: 'Celebration Cakes', price: 'from ₹599', tag: 'Bestseller', desc: 'Custom designs for birthdays, weddings & every sweet milestone.' },
  { img: 'assets/pastries.jpg', title: 'Pastries & Macarons', price: 'from ₹89', tag: 'New', desc: 'Delicate French macarons, cupcakes and glazed indulgences.' },
  { img: 'assets/bread.jpg', title: 'Artisan Bread', price: 'from ₹49', tag: 'Daily Fresh', desc: 'Sourdough, brioche and country loaves baked at dawn.' },
  { img: 'assets/cookies.jpg', title: 'Cookies', price: 'from ₹29', tag: 'Loved', desc: 'Buttery, crisp and decorated with the prettiest royal icing.' },
  { img: 'assets/muffin.jpg', title: 'Dry Cake & Muffins', price: 'from ₹39', tag: 'Tea Time', desc: 'Tender pound cakes and chocolate chip muffins to pair with chai.' },
  { img: 'assets/savories.jpg', title: 'Savories', price: 'from ₹35', tag: 'Hot', desc: 'Flaky puffs, croissants and stuffed buns straight from the oven.' },
];

const menuGrid = document.getElementById('menuGrid');
menuGrid.innerHTML = menuItems.map((item, i) => `
  <article class="menu-card reveal reveal-scale" data-delay="${i * 80}">
    <div class="img-wrap"><img src="${item.img}" alt="${item.title}" loading="lazy"></div>
    <span class="tag">${item.tag}</span>
    <div class="body">
      <div class="row">
        <h3>${item.title}</h3>
        <span class="price">${item.price}</span>
      </div>
      <p class="desc">${item.desc}</p>
      <a class="order">Order now <span class="dot">↗</span></a>
    </div>
  </article>
`).join('');

// === Reviews data ===
const reviews = [
  { name: 'Ananya Sharma', role: 'Birthday celebration', text: "The rose velvet cake was a dream — both in taste and looks. My daughter's eyes lit up!" },
  { name: 'Rohan Das', role: 'Wedding order', text: "Three tiers of pure elegance. Every guest asked where it was from. 11/10 service." },
  { name: 'Meera Kalita', role: 'Daily customer', text: "The morning brioche and chai pairing has become my ritual. Nothing comes close." },
];
document.getElementById('reviews').innerHTML = reviews.map((r, i) => `
  <div class="review reveal" data-delay="${i * 120}">
    <span class="quote-mark">"</span>
    <div class="stars">★★★★★</div>
    <p class="text">"${r.text}"</p>
    <div class="author">
      <div class="avatar">${r.name[0]}</div>
      <div>
        <p class="name">${r.name}</p>
        <p class="role">${r.role}</p>
      </div>
    </div>
  </div>
`).join('');

// === Scroll reveal (IntersectionObserver) ===
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = parseInt(el.dataset.delay || '0', 10);
      setTimeout(() => el.classList.add('in'), delay);
      io.unobserve(el);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// === Hero parallax on scroll ===
const heroArt = document.querySelector('.hero-art');
const heroCopy = document.querySelector('.hero-copy');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y < 800 && heroArt) {
    heroArt.style.transform = `translateY(${y * 0.15}px)`;
    if (heroCopy) heroCopy.style.transform = `translateY(${y * 0.05}px)`;
  }
}, { passive: true });

// === Tilt-on-mouse for hero cake ===
const cake = document.querySelector('.cake-frame');
if (cake) {
  const art = cake.parentElement;
  art.addEventListener('mousemove', (e) => {
    const r = art.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cake.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  art.addEventListener('mouseleave', () => { cake.style.transform = ''; });
}
