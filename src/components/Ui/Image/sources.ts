/**
 * Addresses that have loaded in this browser. Images only load in the browser, so on the server
 * it stays empty and nothing is shared between requests.
 */
export const loadedImages = new Set<string>();
