/**
 * @license
 *
 * Copyright IBM Corp. 2024, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

const PLEX_CSS_ID = 'c4d-plex-fonts';
const PLEX_CDN_URL =
  'https://1.www.s81c.com/common/carbon-for-ibm-dotcom/tag/v1/latest/plex.css';

/**
 * Checks if Plex fonts stylesheet is already loaded
 *
 * @returns {boolean} True if Plex fonts are loaded
 */
export function isPlexFontsLoaded(): boolean {
  return (
    !!document.getElementById(PLEX_CSS_ID) ||
    !!document.querySelector('link[href*="plex.css"]')
  );
}

/**
 * Loads Plex fonts stylesheet dynamically
 */
export function loadPlexFonts(): void {
  if (isPlexFontsLoaded()) {
    return;
  }

  const link = document.createElement('link');
  link.id = PLEX_CSS_ID;
  link.rel = 'stylesheet';
  link.href = PLEX_CDN_URL;
  document.head.appendChild(link);
}

/**
 * Removes Plex fonts stylesheet
 */
export function removePlexFonts(): void {
  const existingLink = document.getElementById(PLEX_CSS_ID);
  if (existingLink) {
    existingLink.remove();
  }
}
