// =========================
// CART STORAGE KEY
// =========================

const CART_STORAGE_KEY =
  'week13_cart';

// =========================
// LOAD CART
// =========================

function loadCart() {
  try {
    const stored =
      localStorage.getItem(
        CART_STORAGE_KEY
      );

    if (!stored) {
      return [];
    }

    const parsed =
      JSON.parse(stored);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed;
  } catch (error) {
    console.error(
      'Gagal membaca cart:',
      error
    );

    return [];
  }
}

// =========================
// SAVE CART
// =========================

function saveCart(items) {
  localStorage.setItem(
    CART_STORAGE_KEY,
    JSON.stringify(items)
  );
}

// =========================
// CREATE STATE
// =========================

const cartStore =
  createStore({
    items: loadCart(),
  });

// =========================
// FORMAT RUPIAH
// =========================

function formatRupiah(value) {
  return new Intl.NumberFormat(
    'id-ID',
    {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }
  ).format(value);
}

// =========================
// GET CART
// =========================

function getCartItems() {
  return cartStore
    .getState()
    .items;
}

// =========================
// UPDATE CART STATE
// =========================

function updateCart(items) {
  cartStore.setState({
    items,
  });

  saveCart(items);
}

// =========================
// ADD TO CART
// =========================

function addToCart(product) {
  const items =
    [...getCartItems()];

  const existing =
    items.find(
      (item) =>
        item.productId ===
        product.productId
    );

  if (existing) {
    const newQuantity =
      existing.quantity +
      product.quantity;

    if (
      newQuantity >
      existing.stock
    ) {
      alert(
        `Jumlah melebihi stok ${existing.name}.`
      );

      return;
    }

    existing.quantity =
      newQuantity;
  } else {
    items.push(product);
  }

  updateCart(items);
}

// =========================
// REMOVE ITEM
// =========================

function removeFromCart(
  productId
) {
  const items =
    getCartItems().filter(
      (item) =>
        item.productId !==
        productId
    );

  updateCart(items);
}

// =========================
// CHANGE QUANTITY
// =========================

function changeQuantity(
  productId,
  quantity
) {
  const items =
    [...getCartItems()];

  const item =
    items.find(
      (cartItem) =>
        cartItem.productId ===
        productId
    );

  if (!item) {
    return;
  }

  if (quantity < 1) {
    removeFromCart(
      productId
    );

    return;
  }

  if (quantity > item.stock) {
    alert(
      `Stok ${item.name} hanya ${item.stock}.`
    );

    return;
  }

  item.quantity = quantity;

  updateCart(items);
}

// =========================
// CLEAR CART
// =========================

function clearCart() {
  updateCart([]);
}

// =========================
// CART TOTAL
// =========================

function calculateTotal(items) {
  return items.reduce(
    (total, item) =>
      total +
      (
        item.price *
        item.quantity
      ),
    0
  );
}

// =========================
// RENDER CART
// =========================

function renderCart(state) {
  const items =
    state.items;

  const cartContainer =
    document.getElementById(
      'cart-items'
    );

  const cartCount =
    document.getElementById(
      'cart-count'
    );

  const cartTotal =
    document.getElementById(
      'cart-total'
    );

  const checkoutButton =
    document.getElementById(
      'checkout-button'
    );

  const checkoutItems =
    document.getElementById(
      'checkout-items'
    );

  if (
    !cartContainer ||
    !cartCount ||
    !cartTotal
  ) {
    return;
  }

  // =========================
  // EMPTY CART
  // =========================

  if (items.length === 0) {
    cartContainer.innerHTML = `
      <div
        class="
          text-center
          text-gray-400
          text-sm
          py-10
        "
      >
        <div class="text-4xl mb-3">
          🛒
        </div>

        Keranjang masih kosong.
      </div>
    `;

    cartCount.textContent =
      '0 item';

    cartTotal.textContent =
      formatRupiah(0);

    if (checkoutButton) {
      checkoutButton.disabled =
        true;
    }

    if (checkoutItems) {
      checkoutItems.value = '';
    }

    return;
  }

  // =========================
  // CART ITEMS
  // =========================

  cartContainer.innerHTML =
    items
      .map((item) => {

        const subtotal =
          item.price *
          item.quantity;

        return `
          <div
            class="
              border
              border-gray-200
              rounded-lg
              p-3
            "
          >

            <div
              class="
                flex
                justify-between
                gap-3
                mb-2
              "
            >

              <div>

                <p
                  class="
                    font-semibold
                    text-sm
                    text-gray-800
                  "
                >
                  ${item.name}
                </p>

                <p
                  class="
                    text-xs
                    text-gray-500
                  "
                >
                  ${formatRupiah(
                    item.price
                  )}
                </p>

              </div>

              <button
                type="button"

                class="
                  remove-cart-item
                  text-red-500
                  hover:text-red-700
                  text-sm
                "

                data-id="${item.productId}"
              >
                ✕
              </button>

            </div>

            <div
              class="
                flex
                items-center
                justify-between
                gap-3
              "
            >

              <div
                class="
                  flex
                  items-center
                  border
                  border-gray-200
                  rounded-lg
                "
              >

                <button
                  type="button"

                  class="
                    cart-minus
                    px-3 py-1
                    text-gray-600
                  "

                  data-id="${item.productId}"
                >
                  −
                </button>

                <span
                  class="
                    px-2
                    text-sm
                    font-medium
                  "
                >
                  ${item.quantity}
                </span>

                <button
                  type="button"

                  class="
                    cart-plus
                    px-3 py-1
                    text-gray-600
                  "

                  data-id="${item.productId}"
                >
                  +
                </button>

              </div>

              <p
                class="
                  font-bold
                  text-sm
                  text-gray-800
                "
              >
                ${formatRupiah(
                  subtotal
                )}
              </p>

            </div>

          </div>
        `;
      })
      .join('');

  // =========================
  // TOTAL ITEMS
  // =========================

  const totalQuantity =
    items.reduce(
      (total, item) =>
        total +
        item.quantity,
      0
    );

  cartCount.textContent =
    `${totalQuantity} item`;

  cartTotal.textContent =
    formatRupiah(
      calculateTotal(items)
    );

  // =========================
  // CHECKOUT DATA
  // =========================

  if (checkoutButton) {
    checkoutButton.disabled =
      false;
  }

  if (checkoutItems) {
    checkoutItems.value =
      JSON.stringify(
        items.map(
          (item) => ({
            productId:
              item.productId,

            quantity:
              item.quantity,
          })
        )
      );
  }

  bindCartActions();
}

// =========================
// BIND CART ACTION
// =========================

function bindCartActions() {

  document
    .querySelectorAll(
      '.remove-cart-item'
    )
    .forEach((button) => {

      button.addEventListener(
        'click',
        () => {

          removeFromCart(
            Number(
              button.dataset.id
            )
          );

        }
      );

    });

  document
    .querySelectorAll(
      '.cart-minus'
    )
    .forEach((button) => {

      button.addEventListener(
        'click',
        () => {

          const productId =
            Number(
              button.dataset.id
            );

          const item =
            getCartItems()
              .find(
                (cartItem) =>
                  cartItem.productId ===
                  productId
              );

          if (!item) {
            return;
          }

          changeQuantity(
            productId,
            item.quantity - 1
          );

        }
      );

    });

  document
    .querySelectorAll(
      '.cart-plus'
    )
    .forEach((button) => {

      button.addEventListener(
        'click',
        () => {

          const productId =
            Number(
              button.dataset.id
            );

          const item =
            getCartItems()
              .find(
                (cartItem) =>
                  cartItem.productId ===
                  productId
              );

          if (!item) {
            return;
          }

          changeQuantity(
            productId,
            item.quantity + 1
          );

        }
      );

    });

}

// =========================
// PRODUCT BUTTON
// =========================

document
  .querySelectorAll(
    '.add-to-cart'
  )
  .forEach((button) => {

    button.addEventListener(
      'click',
      () => {

        const productId =
          Number(
            button.dataset.id
          );

        const quantityInput =
          document.getElementById(
            `qty-${productId}`
          );

        const quantity =
          Number(
            quantityInput.value
          );

        const stock =
          Number(
            button.dataset.stock
          );

        if (
          quantity < 1 ||
          quantity > stock
        ) {
          alert(
            `Jumlah harus antara 1 sampai ${stock}.`
          );

          return;
        }

        addToCart({
          productId,

          name:
            button.dataset.name,

          price:
            Number(
              button.dataset.price
            ),

          stock,

          quantity,
        });

        quantityInput.value =
          1;

      }
    );

  });

// =========================
// CLEAR BUTTON
// =========================

const clearCartButton =
  document.getElementById(
    'clear-cart'
  );

if (clearCartButton) {

  clearCartButton.addEventListener(
    'click',
    () => {

      if (
        getCartItems().length ===
        0
      ) {
        return;
      }

      const confirmed =
        confirm(
          'Kosongkan semua isi keranjang?'
        );

      if (confirmed) {
        clearCart();
      }

    }
  );

}

// =========================
// CHECKOUT
// =========================

const checkoutForm =
  document.getElementById(
    'checkout-form'
  );

if (checkoutForm) {

  checkoutForm.addEventListener(
    'submit',
    (event) => {

      const items =
        getCartItems();

      if (
        items.length === 0
      ) {
        event.preventDefault();

        alert(
          'Keranjang masih kosong.'
        );

        return;
      }

      const checkoutItems =
        document.getElementById(
          'checkout-items'
        );

      checkoutItems.value =
        JSON.stringify(
          items.map(
            (item) => ({
              productId:
                item.productId,

              quantity:
                item.quantity,
            })
          )
        );

    }
  );

}

// =========================
// SUBSCRIBE
// =========================

cartStore.subscribe(
  renderCart
);

// Initial render
renderCart(
  cartStore.getState()
);