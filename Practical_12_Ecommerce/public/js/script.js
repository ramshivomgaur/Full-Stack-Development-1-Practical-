const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.product-card');
const search = document.querySelector('#search');
let activeCategory = 'All';

function updateProducts() {
  const term = (search?.value || '').trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const matchesCategory = activeCategory === 'All' || card.dataset.category === activeCategory;
    const matchesSearch = card.dataset.name.includes(term);
    card.classList.toggle('hidden', !(matchesCategory && matchesSearch));
    if (matchesCategory && matchesSearch) visible++;
  });
  document.querySelector('#empty')?.classList.toggle('hidden', visible > 0);
}

filters.forEach(button => button.addEventListener('click', () => {
  activeCategory = button.dataset.category;
  filters.forEach(filter => filter.classList.toggle('active', filter === button));
  updateProducts();
}));
search?.addEventListener('input', updateProducts);
