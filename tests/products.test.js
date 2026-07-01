const { getProducts } = require('../src/lib/products');

describe('getProducts', () => {
  it('should return an array of products', async () => {
    const products = await getProducts();
    expect(Array.isArray(products)).toBe(true);
  });
});
