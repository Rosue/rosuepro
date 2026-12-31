const paidPackages = require('./paidPackages.json');

const SUPPORTED_CURRENCIES = ['JMD', 'USD'];

function getPackageById(id) {
  if (!id || typeof id !== 'string') return null;
  const normalized = id.trim();
  return paidPackages.find((pkg) => pkg.id === normalized) || null;
}

function getPackagesByCategory(category) {
  return paidPackages.filter((pkg) => pkg.category === category);
}

function formatPackagePrice(amount, currency = 'JMD') {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '';
  if (currency === 'USD') {
    return `US$${num.toLocaleString('en-US', {
      minimumFractionDigits: Number.isInteger(num) ? 0 : 2,
      maximumFractionDigits: 2,
    })}`;
  }
  return `J$${num.toLocaleString('en-US', {
    minimumFractionDigits: Number.isInteger(num) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

function buildPackageCheckoutPath(packageId, currency = 'JMD') {
  const safeCurrency = SUPPORTED_CURRENCIES.includes(currency) ? currency : 'JMD';
  return `/pay?package=${encodeURIComponent(packageId)}&currency=${encodeURIComponent(safeCurrency)}`;
}

module.exports = {
  SUPPORTED_CURRENCIES,
  paidPackages,
  tutoringPackages: getPackagesByCategory('tutoring'),
  starterPackages: getPackagesByCategory('starter'),
  getPackageById,
  getPackagesByCategory,
  formatPackagePrice,
  buildPackageCheckoutPath,
};
