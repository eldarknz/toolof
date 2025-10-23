export const CART_KEY = 'cart';

export function getCart() {
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Ошибка при чтении корзины:', e);
    return [];
  }
}

export function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (e) {
    console.error('Ошибка при сохранении корзины:', e);
  }
}

export function addToCart(item) {
  const cart = getCart();

  // Проверяем, есть ли уже такая модель с таким конфигом (по id и опциям)
  const exists = cart.some(
    (c) =>
      c.id === item.id &&
      JSON.stringify(c.selectedOptions.sort()) === JSON.stringify(item.selectedOptions.sort()) &&
      c.spindleType === item.spindleType &&
      c.delivery === item.delivery
  );

  if (exists) return false; // уже есть в корзине

  cart.push({
    ...item,
    addedAt: new Date().toISOString(),
  });

  saveCart(cart);
  return true;
}
