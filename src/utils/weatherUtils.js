/**
 * Converts Celsius to Fahrenheit.
 * @param {number} celsius 
 * @returns {number}
 */
export const celsiusToFahrenheit = (celsius) => (celsius * 9/5) + 32;

/**
 * Formats temperature based on the selected unit.
 * @param {number} value The temperature in Celsius
 * @param {string} unit 'C' or 'F'
 * @returns {number}
 */
export const formatTemp = (value, unit) => {
  if (unit === 'F') {
    return Math.round(celsiusToFahrenheit(value));
  }
  return Math.round(value);
};

/**
 * Gets the unit symbol.
 * @param {string} unit 'C' or 'F'
 * @returns {string}
 */
export const getUnitSymbol = (unit) => unit === 'F' ? '°F' : '°C';
