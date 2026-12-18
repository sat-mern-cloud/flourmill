(function () {
  // Set current year in footer
  const yearEl = document.getElementById('footerYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Auto-collapse mobile navbar when a link is clicked
  const navCollapse = document.getElementById('navLinks');
  document.querySelectorAll('#mainNavbar .nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      if (navCollapse && navCollapse.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  // Category & Sub-category Filtering
  const catButtons = document.querySelectorAll('.cat-btn');
  const subcatButtons = document.querySelectorAll('.subcat-btn');
  const productItems = document.querySelectorAll('.product-item');
  const activeLabel = document.getElementById('activeCategoryLabel');

  function filterProducts(filterType, value, labelText) {
    productItems.forEach((item) => {
      const itemValue = item.getAttribute(`data-${filterType}`);
      if (value === 'all' || itemValue === value) {
        item.classList.remove('d-none');
      } else {
        item.classList.add('d-none');
      }
    });

    if (activeLabel && labelText) {
      activeLabel.textContent = labelText;
    }
  }

  catButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      catButtons.forEach((b) => b.classList.remove('active'));
      subcatButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');
      filterProducts('category', category, btn.textContent.trim());
    });
  });

  subcatButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      subcatButtons.forEach((b) => b.classList.remove('active'));
      catButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const subcat = btn.getAttribute('data-subcat');
      filterProducts('subcat', subcat, btn.textContent.trim());
    });
  });

  // Pre-fill product name in Contact form when "Contact Us to Buy" is clicked
  const productInput = document.getElementById('selectedProduct');
  document.querySelectorAll('.select-product-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosenProduct = btn.getAttribute('data-product');
      if (productInput && chosenProduct) {
        productInput.value = chosenProduct;
      }
    });
  });

  // Contact form validation & confirmation
  const orderForm = document.getElementById('orderForm');
  const orderAlert = document.getElementById('orderAlert');
  if (orderForm) {
    orderForm.addEventListener('submit', (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!orderForm.checkValidity()) {
        orderForm.classList.add('was-validated');
        return;
      }

      orderForm.classList.add('was-validated');
      if (orderAlert) {
        orderAlert.classList.remove('d-none');
      }
      orderForm.reset();
      orderForm.classList.remove('was-validated');
    });
  }
})();