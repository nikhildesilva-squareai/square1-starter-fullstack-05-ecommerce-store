const { addToCart } = require('../src/lib/cart');

describe('addToCart', () => {
  it('should return an updated cart object with items', async () => {
    const cart = await addToCart('user-123', 'product-456', 1);
    expect(cart).toHaveProperty('items');
    expect(Array.isArray(cart.items)).toBe(true);
  });
});
