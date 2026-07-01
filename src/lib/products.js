// TODO: Implement product retrieval from Supabase

/**
 * Fetch all products from the database.
 * @returns {Promise<Array>} Array of product objects
 */
async function getProducts() {
  // TODO: implement — query the 'products' table and return all rows
  throw new Error('TODO: implement');
}

/**
 * Fetch a single product by ID.
 * @param {string} id - Product UUID
 * @returns {Promise<Object>} Product object
 */
async function getProduct(id) {
  // TODO: implement — query the 'products' table by id
  throw new Error('TODO: implement');
}

module.exports = { getProducts, getProduct };
