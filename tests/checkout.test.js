const { createCheckoutSession } = require('../src/lib/checkout');

describe('createCheckoutSession', () => {
  it('should return an object with a checkout session URL', async () => {
    const session = await createCheckoutSession('user-123');
    expect(session).toHaveProperty('url');
    expect(typeof session.url).toBe('string');
  });
});
