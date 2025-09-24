// Utility for currency formatting with fallback
export const formatCurrency = (amount) => {
  try {
    // Try to use the Indian Rupee symbol
    return `₹${amount.toFixed(2)}`
  } catch {
    // Fallback to Rs. if the symbol is not supported
    return `Rs. ${amount.toFixed(2)}`
  }
}

// Check if the Rupee symbol is supported
export const isRupeeSymbolSupported = () => {
  try {
    // Create a temporary element to test symbol rendering
    const testElement = document.createElement('span')
    testElement.innerHTML = '₹'
    return testElement.textContent === '₹'
  } catch {
    return false
  }
}

// Get the appropriate currency prefix
export const getCurrencyPrefix = () => {
  return isRupeeSymbolSupported() ? '₹' : 'Rs. '
}