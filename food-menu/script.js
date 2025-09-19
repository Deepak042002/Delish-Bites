const menuItems = [
  {
    name: 'Hyderabadi Biryani',
    priceInr: 249,
    rating: 4.6,
    image: 'biryani.png',
    badge: 'Chef’s Special',
    desc: 'Aromatic basmati rice cooked with tender meat and secret spices.'
  },
  {
    name: 'Butter Chicken',
    priceInr: 299,
    rating: 4.7,
    image: 'butter chicken.png',
    badge: 'Best Seller',
    desc: 'Creamy tomato gravy with succulent chicken pieces and butter.'
  },
  {
    name: 'Masala Dosa',
    priceInr: 149,
    rating: 4.5,
    image: 'masala dosa.png',
    badge: 'South Indian',
    desc: 'Crispy dosa stuffed with spiced potato filling and served with chutneys.'
  },
  {
    name: 'Chole Bhature',
    priceInr: 169,
    rating: 4.4,
    image: 'chole bhature.png',
    badge: 'North Indian',
    desc: 'Fluffy bhature with spicy chickpea curry and tangy pickles.'
  },
  {
    name: 'Jeera Rice',
    priceInr: 129,
    rating: 4.3,
    image: 'jera rice.png',
    badge: 'Comfort Food',
    desc: 'Fragrant cumin tempered basmati rice, perfect side for curries.'
  },
  {
    name: 'Assorted Ice Creams',
    priceInr: 119,
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1464347744102-11db6282f854?q=80&w=1200&auto=format&fit=crop',
    badge: 'Dessert',
    desc: 'Scoops of creamy ice cream in classic and seasonal flavours.'
  }
];

function formatInr(amount) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
}

function getStars(ratingOutOfFive) {
  const fullStars = Math.floor(ratingOutOfFive);
  const halfStar = ratingOutOfFive - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
  let html = '';
  for (let i = 0; i < fullStars; i++) html += '<span class="star">★</span>';
  if (halfStar) html += '<span class="star">☆</span>';
  for (let i = 0; i < emptyStars; i++) html += '<span class="star" style="opacity:.35">★</span>';
  return html;
}

function renderMenu(filter = '') {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;
  const q = filter.trim().toLowerCase();
  const filtered = q
    ? menuItems.filter(i =>
        i.name.toLowerCase().includes(q) ||
        i.desc.toLowerCase().includes(q) ||
        i.badge.toLowerCase().includes(q)
      )
    : menuItems;
  grid.innerHTML = filtered.map(item => `
    <article class="card">
      <div class="card-media">
        <img src="${item.image}" alt="${item.name}">
        <span class="badge">${item.badge}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${item.name}</h3>
        <p class="card-desc">${item.desc}</p>
        <div class="meta">
          <span class="price">${formatInr(item.priceInr)}</span>
          <span class="rating" title="${item.rating} / 5">${getStars(item.rating)}</span>
        </div>
      </div>
    </article>
  `).join('');
  if (filtered.length === 0) {
    grid.innerHTML = '<p class="card-desc" style="grid-column:1/-1; text-align:center; color:#94a3b8;">No dishes match your search.</p>';
  }
}

function setYear() {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}

function initSearch() {
  const input = document.getElementById('searchInput');
  if (!input) return;
  input.addEventListener('input', () => {
    renderMenu(input.value);
  });
}

function initLogin() {
  const btn = document.getElementById('loginBtn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    alert('Login feature coming soon!');
  });
}

function initVoiceSearch() {
  const btn = document.getElementById('voiceBtn');
  const input = document.getElementById('searchInput');
  if (!btn || !input) return;
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    btn.disabled = true;
    btn.title = 'Voice search not supported on this browser';
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.lang = 'en-IN';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.addEventListener('result', (event) => {
    const transcript = event.results[0][0].transcript;
    input.value = transcript;
    renderMenu(transcript);
  });
  recognition.addEventListener('end', () => {
    btn.classList.remove('recording');
  });
  recognition.addEventListener('error', () => {
    btn.classList.remove('recording');
  });

  btn.addEventListener('click', () => {
    try {
      btn.classList.add('recording');
      recognition.start();
    } catch (e) {
      btn.classList.remove('recording');
    }
  });
}

window.addEventListener('DOMContentLoaded', () => {
  renderMenu();
  setYear();
  initSearch();
  initLogin();
  initVoiceSearch();
});
