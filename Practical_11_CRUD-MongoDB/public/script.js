const rows = document.getElementById('productRows');
const form = document.getElementById('productForm');
const dialog = document.getElementById('productDialog');
const searchInput = document.getElementById('searchInput');
const toast = document.getElementById('toast');
let products = [];
let editingId = null;
let toastTimer;

const money = (value) => new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 2
}).format(value);

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
}

function showToast(text, isError = false) {
    toast.textContent = text;
    toast.className = `toast visible${isError ? ' error' : ''}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 3200);
}

function updateStats(list) {
    document.getElementById('totalCount').textContent = list.length;
    document.getElementById('averageRating').textContent = list.length
        ? `${(list.reduce((sum, product) => sum + Number(product.rating), 0) / list.length).toFixed(1)} / 5`
        : '—';
    document.getElementById('catalogValue').textContent = money(list.reduce((sum, product) => sum + Number(product.price), 0));
}

function renderProducts() {
    const query = searchInput.value.trim().toLowerCase();
    const visible = products.filter((product) => product.name.toLowerCase().includes(query));
    document.getElementById('resultCount').textContent = visible.length;
    document.getElementById('tableSummary').textContent = `Showing ${visible.length} of ${products.length} product${products.length === 1 ? '' : 's'}`;

    if (!visible.length) {
        rows.innerHTML = `<tr><td colspan="5" class="empty-cell"><span class="empty-icon">${products.length ? '⌕' : '＋'}</span><strong>${products.length ? 'No matching products' : 'Your inventory is waiting'}</strong><span>${products.length ? 'Try another search term.' : 'Add your first product to get started.'}</span></td></tr>`;
        return;
    }

    rows.innerHTML = visible.map((product) => {
        const initial = escapeHTML(product.name.trim().charAt(0).toUpperCase());
        const date = product.createdAt ? new Date(product.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
        return `<tr>
            <td><div class="product-name-cell"><span class="product-avatar">${initial}</span><span><strong>${escapeHTML(product.name)}</strong><small>Product · ${escapeHTML(product._id.slice(-6).toUpperCase())}</small></span></div></td>
            <td class="price-cell">${money(product.price)}</td>
            <td><span class="rating-pill"><span>★</span> ${Number(product.rating).toFixed(1)} <small>/ 5</small></span></td>
            <td class="date-cell">${date}</td>
            <td><div class="row-actions"><button type="button" class="action-button edit-button" data-edit="${escapeHTML(product._id)}" aria-label="Edit ${escapeHTML(product.name)}" title="Edit">✎</button><button type="button" class="action-button delete-button" data-delete="${escapeHTML(product._id)}" aria-label="Delete ${escapeHTML(product.name)}" title="Delete">×</button></div></td>
        </tr>`;
    }).join('');
}

async function loadProducts() {
    rows.innerHTML = '<tr><td colspan="5" class="loading-cell"><span class="spinner"></span> Loading your inventory...</td></tr>';
    try {
        const response = await fetch('/api/products');
        const result = await response.json();
        if (!response.ok) throw new Error(result.message || 'Could not load products.');
        products = result;
        updateStats(products);
        renderProducts();
    } catch (error) {
        rows.innerHTML = `<tr><td colspan="5" class="error-cell">${escapeHTML(error.message)}<button id="retryButton" class="text-button" type="button">Try again</button></td></tr>`;
    }
}

function openCreateDialog() {
    editingId = null;
    form.reset();
    document.getElementById('dialogTitle').textContent = 'Add a product';
    document.getElementById('submitButton').innerHTML = 'Save product <span>↗</span>';
    document.getElementById('formMessage').textContent = '';
    dialog.showModal();
    document.getElementById('name').focus();
}

document.querySelectorAll('a[href="#product-form"]').forEach((link) => link.addEventListener('click', (event) => {
    event.preventDefault();
    openCreateDialog();
}));

document.getElementById('closeDialog').addEventListener('click', () => dialog.close());
document.getElementById('cancelDialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
});
searchInput.addEventListener('input', renderProducts);
document.getElementById('refreshButton').addEventListener('click', loadProducts);
document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInput.focus();
    }
});

rows.addEventListener('click', async (event) => {
    const retry = event.target.closest('#retryButton');
    if (retry) return loadProducts();

    const editButton = event.target.closest('[data-edit]');
    if (editButton) {
        const product = products.find((item) => item._id === editButton.dataset.edit);
        if (!product) return;
        editingId = product._id;
        form.elements.name.value = product.name;
        form.elements.price.value = product.price;
        form.elements.rating.value = product.rating;
        document.getElementById('dialogTitle').textContent = 'Edit product';
        document.getElementById('submitButton').innerHTML = 'Save changes <span>↗</span>';
        document.getElementById('formMessage').textContent = '';
        dialog.showModal();
        document.getElementById('name').focus();
        return;
    }

    const deleteButton = event.target.closest('[data-delete]');
    if (deleteButton) {
        const product = products.find((item) => item._id === deleteButton.dataset.delete);
        if (!product || !window.confirm(`Delete “${product.name}” from your inventory?`)) return;
        deleteButton.disabled = true;
        try {
            const response = await fetch(`/api/products/${encodeURIComponent(product._id)}`, { method: 'DELETE' });
            const result = await response.json();
            if (!response.ok) throw new Error(result.message || 'Could not delete product.');
            showToast('Product deleted successfully.');
            await loadProducts();
        } catch (error) {
            deleteButton.disabled = false;
            showToast(error.message, true);
        }
    }
});

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submitButton = document.getElementById('submitButton');
    const formMessage = document.getElementById('formMessage');
    const payload = {
        name: form.elements.name.value.trim(),
        price: Number(form.elements.price.value),
        rating: Number(form.elements.rating.value)
    };
    submitButton.disabled = true;
    formMessage.textContent = '';
    try {
        const response = await fetch(editingId ? `/api/products/${encodeURIComponent(editingId)}` : '/api/products', {
            method: editingId ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.message || 'Could not save product.');
        dialog.close();
        showToast(result.message || 'Product saved successfully.');
        await loadProducts();
    } catch (error) {
        formMessage.textContent = error.message;
    } finally {
        submitButton.disabled = false;
    }
});

loadProducts();
