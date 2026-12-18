// @ts-check

const PLANET_CLASSES = ['D', 'H', 'J', 'K', 'L', 'M', 'N', 'R', 'T', 'Y'];

/**
 * Generates a random starship registry number.
 *
 * @returns {string} the generated registry number.
 */
export function randomShipRegistryNumber() {
  return `NCC-${Math.floor(9000*Math.random()) + 1000}`;
}

/**
 * Generates a random stardate.
 *
 * @returns {number} a stardate between 41000 (inclusive) and 42000 (exclusive).
 */
export function randomStardate() {
  return Math.random()*1000 + 41000;
}

/**
 * Generates a random planet class.
 *
 * @returns {string} a one-letter planet class.
 */
export function randomPlanetClass() {
  return PLANET_CLASSES[Math.floor(PLANET_CLASSES.length*Math.random())];
}
