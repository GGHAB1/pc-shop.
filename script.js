
document.addEventListener('DOMContentLoaded', () => {
    const cartPopup = document.getElementById('cart-popup');
    const openCartBtn = document.getElementById('open-cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');

    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const deleteAllBtn = document.getElementById('delete-all-btn');
    const buyButtons = document.querySelectorAll('.buy-btn');

    let cart = [];

    // Відкриття та закриття попапу
    openCartBtn.addEventListener('click', () => {
        cartPopup.style.display = 'flex';
    });

    closeCartBtn.addEventListener('click', () => {
        cartPopup.style.display = 'none';
    });

    // Закриття при кліку поза вікном
    window.addEventListener('click', e => {
        if(e.target === cartPopup) {
            cartPopup.style.display = 'none';
        }
    });

    // Оновлення кошика
    function updateCart() {
        cartItemsContainer.innerHTML = '';
        let total = 0;

        if(cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Ваш кошик порожній</p>';
        } else {
            cart.forEach((item, index) => {
                total += item.price;

                const itemDiv = document.createElement('div');
                itemDiv.classList.add('cart-item');
                itemDiv.innerHTML = `
                    <span>${item.name} - ${item.price} грн</span>
                    <button data-index="${index}">Видалити</button>
                `;
                cartItemsContainer.appendChild(itemDiv);
            });

            // Видалення окремого товару
            document.querySelectorAll('.cart-item button').forEach(btn => {
                btn.addEventListener('click', e => {
                    const index = e.target.dataset.index;
                    cart.splice(index, 1);
                    updateCart();
                });
            });
        }

        cartTotal.textContent = `Всього: ${total} грн`;
    }

    // Додавання товарів
    buyButtons.forEach(button => {
        button.addEventListener('click', e => {
            const card = e.target.closest('.product-card');
            const name = card.dataset.name;
            let price = parseInt(card.dataset.price);

            if(isNaN(price) || price === 0) {
                alert('Ціну потрібно уточнити для цього товару');
                return;
            }

            cart.push({name, price});
            updateCart();
            cartPopup.style.display = 'flex'; // автоматично відкриваємо кошик
        });
    });

    // Кнопка "Видалити все"
    deleteAllBtn.addEventListener('click', () => {
        if(cart.length === 0) return;
        if(confirm('Ви впевнені, що хочете очистити кошик?')) {
            cart = [];
            updateCart();
        }
    });

    updateCart();
});





document.addEventListener('DOMContentLoaded', () => {
    const showMoreBtn = document.getElementById('show-more-btn');
    const hiddenProducts = document.querySelectorAll('.product-card.hidden');

    let isShown = false;

    showMoreBtn.addEventListener('click', () => {
        hiddenProducts.forEach(card => {
            card.style.display = isShown ? 'none' : 'block';
        });

        showMoreBtn.textContent = isShown
            ? 'Показати більше'
            : 'Показати менше';

        isShown = !isShown;
    });
});
