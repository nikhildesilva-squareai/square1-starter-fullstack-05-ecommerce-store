// TODO: Implement cart management

/**
 * Add an item to the user's cart.
 * @param {string} userId - User UUID
 * @param {string} productId - Product UUID
 * @param {number} quantity - Quantity to add
 * @returns {Promise<Object>} Updated cart object with items array
 */
async function addToCart(userId, productId, quantity = 1) {
  // TODO: implement — insert/update cart_items in Supabase
  throw new Error('TODO: implement');
}

/**
 * Get the current cart for a user.
 * @param {string} userId - User UUID
 * @returns {Promise<Object>} Cart object with items array
 */
async function getCart(userId) {
  // TODO: implement — fetch cart_items joined with products
  throw new Error('TODO: implement');
}

/**
 * Remove an item from the cart.
 * @param {string} userId - User UUID
 * @param {string} productId - Product UUID
 * @returns {Promise<Object>} Updated cart object
 */
async function removeFromCart(userId, productId) {
  // TODO: implement — delete from cart_items
  throw new Error('TODO: implement');
}

module.exports = { addToCart, getCart, removeFromCart };
