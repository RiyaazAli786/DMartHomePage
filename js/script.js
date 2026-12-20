const dmartCategories = [
  { name: 'Grocery & Staples', emoji: '🌾', note: 'Dals, Rice, Atta, Oils & Spices' },
  { name: 'Daily Essentials', emoji: '🧺', note: 'Tea, Coffee, Biscuits & Breakfast' },
  { name: 'Dairy & Frozen', emoji: '🥛', note: 'Milk, Paneer, Butter & Ice Cream' },
  { name: 'DMart Brands', emoji: '🏷️', note: 'Premia, Minimax & D Homes' },
  { name: 'Home & Personal Care', emoji: '🧴', note: 'Detergents, Soaps & Oral Care' },
  { name: 'Bed & Bath', emoji: '🛏️', note: 'Bedsheets, Towels & Curtains' },
  { name: 'Home Appliances', emoji: '🔌', note: 'Mixers, Irons & Kitchen Gadgets' },
  { name: 'Crockery', emoji: '🍽️', note: 'Dinner Sets, Mugs & Glassware' },
  { name: 'Footwear', emoji: '👟', note: 'Daily Slippers, Sandals & Shoes' },
  { name: 'Luggage', emoji: '🧳', note: 'Travel Trolleys, Backpacks & Duffels' },
  { name: 'Toys & Games', emoji: '🧸', note: 'Board Games, Puzzles & Kids Toys' },
  { name: 'Plastic Containers', emoji: '🥡', note: 'Storage Jars, Bottles & Organizers' },
  { name: "Kid's Apparel", emoji: '👕', note: 'Everyday T-Shirts, Shorts & Dresses' },
  { name: "Women's Apparel", emoji: '👗', note: 'Kurtis, Tops & Casual Wear' },
  { name: "Men's Apparel", emoji: '👔', note: 'Shirts, Polos & Trousers' },
  { name: 'Fruits & Vegetables', emoji: '🥦', note: 'Fresh Seasonal Produce Daily' }
];

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Homepage Categories Grid
const categoriesGrid = document.getElementById('categoriesGrid');
const catSearch = document.getElementById('catSearch');

function renderCategoryGrid(filterText = '') {
  if (!categoriesGrid) return;
  const q = filterText.trim().toLowerCase();
  const filtered = dmartCategories.filter(
    (c) => c.name.toLowerCase().includes(q) || c.note.toLowerCase().includes(q)
  );
  if (filtered.length === 0) {
    categoriesGrid.innerHTML = `<p style="color:#526071;">No categories match "${filterText}".</p>`;
    return;
  }
  const prefix = window.location.pathname.includes('/pages/') ? '' : 'pages/';
  categoriesGrid.innerHTML = filtered
    .map(
      (cat) => `
      <a href="${prefix}categories.html?item=${encodeURIComponent(cat.name)}" class="cat-item">
        <div class="cat-item-emoji">${cat.emoji}</div>
        <div>
          <h3>${cat.name}</h3>
          <span>${cat.note}</span>
        </div>
      </a>
    `
    )
    .join('');
}

if (categoriesGrid) {
  renderCategoryGrid();
}

if (catSearch) {
  catSearch.addEventListener('input', (e) => renderCategoryGrid(e.target.value));
}

// Demo form handler for Partner & Feedback pages
document.querySelectorAll('form[data-demo-form]').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const msgEl = form.querySelector('.form-msg');
    if (msgEl) {
      msgEl.hidden = false;
    }
    form.reset();
  });
});
