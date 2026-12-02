// Функция добавления в корзину (вызывается из EJS)
window.addToCart = async function (productId, btn) {
    if (btn) btn.disabled = true;
    try {
        const res = await fetch(`/api/cart/add/${productId}`, { method: 'POST' });
        const data = await res.json();

        if (data.status === 'success') {
            // Обновляем бейджик в шапке
            const badge = document.querySelector('.cart-badge');
            if (badge) {
                badge.textContent = data.cart_count;
                badge.style.display = 'inline-block';
            }
        }
    } catch (e) {
        console.error(e);
        alert('Не удалось добавить в корзину');
    } finally {
        if (btn) btn.disabled = false;
    }
};

window.removeFromCart = async function (productId) {
    try {
        const res = await fetch(`/api/cart/remove/${productId}`, { method: 'POST' });
        const data = await res.json();
        if (data.status === 'success') location.reload(); // Перезагружаем страницу корзины
    } catch (e) {
        alert('Ошибка удаления');
    }
};

window.clearCart = async function () {
    if (!confirm('Очистить корзину?')) return;
    try {
        await fetch('/api/cart/clear', { method: 'POST' });
        location.reload();
    } catch (e) {
        alert('Ошибка очистки');
    }
};

window.checkout = function () {
    alert('Заказ оформлен!');
};