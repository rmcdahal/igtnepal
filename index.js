const cylinders = require('./docs/cylinders.json');

/**
 * Returns all LPG cylinder brands in the dataset.
 */
function getAllCylinders() {
  return cylinders;
}

/**
 * Finds a cylinder brand by slug (e.g. 'nepal-gas', 'sugam-gas').
 */
function findBySlug(slug) {
  if (!slug) return null;
  return cylinders.find(c => c.slug === String(slug).toLowerCase()) || null;
}

/**
 * Searches brands by English name, Nepali name, or distribution area.
 */
function search(query) {
  if (!query) return cylinders;
  const q = String(query).toLowerCase().trim();
  return cylinders.filter(c =>
    (c.name && c.name.toLowerCase().includes(q)) ||
    (c.nepali_name && c.nepali_name.includes(q)) ||
    (c.distribution && c.distribution.toLowerCase().includes(q))
  );
}

module.exports = {
  cylinders,
  getAllCylinders,
  findBySlug,
  search
};
