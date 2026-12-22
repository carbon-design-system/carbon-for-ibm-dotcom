/**
 * Copyright IBM Corp. 2021, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Sets the correct path for the medium variation
 *
 * @type {string}
 * @private
 */
const _pathMedium = '/iframe.html?id=components-feature-card--medium';

/**
 * Sets the correct path for the large variation
 *
 * @type {string}
 * @private
 */
const _pathLarge = '/iframe.html?id=components-feature-card--large';

/* eslint-disable cypress/no-unnecessary-waiting */
describe('c4d-feature-card | medium', () => {
  beforeEach(() => {
    cy.visit(`/${_pathMedium}`);
    cy.injectAxe();
    cy.viewport(1280, 780);
  });

  it('should check a11y', () => {
    cy.checkAxeA11y();
  });

  it('should check for link', () => {
    cy.get('c4d-feature-card > c4d-feature-card-footer')
      .shadow()
      .find('a.cds--card__footer')
      .then(($link) => {
        const url = $link.prop('href');
        expect(url).not.to.be.empty;
      });

    cy.screenshot();
  });

  it("should check that the footer's pseudo class takes up entire card to be clickable", () => {
    cy.get('c4d-feature-card > c4d-feature-card-footer')
      .shadow()
      .find('a')
      .then(($els) => {
        const win = $els[0].ownerDocument.defaultView;
        const after = win.getComputedStyle($els[0], ':after');
        const positionValue = after.getPropertyValue('position');
        const insetValue = after.getPropertyValue('inset');

        expect(positionValue).to.eq('absolute');
        if (Cypress.browser.name !== 'firefox') {
          expect(insetValue).to.eq('0px');
        }
      });
  });

  it('should have image on the left and content on the right side of the card', () => {
    cy.get('c4d-image').then(($image) => {
      const imageRect = $image[0].getBoundingClientRect();

      cy.get('c4d-feature-card')
        .shadow()
        .find('.cds--card__wrapper')
        .then(($content) => {
          const contentRect = $content[0].getBoundingClientRect();

          // image is to the left of the content
          expect(imageRect.left).to.be.lessThan(contentRect.left);
          // image's right edge is adjacent (or close) to the content's left edge
          expect(Math.abs(contentRect.left - imageRect.right)).to.be.at.most(
            8
          );
        });
    });
  });

  it('should load correctly in all themes', () => {
    cy.visit(`/${_pathMedium}`);
    cy.viewport(1280, 780);

    cy.carbonThemesScreenshot();
  });
});

describe('c4d-feature-card | medium (mobile)', () => {
  beforeEach(() => {
    cy.visit(`/${_pathMedium}`);
    cy.viewport(320, 780);
  });

  it('should check for link', () => {
    cy.get('c4d-feature-card > c4d-feature-card-footer')
      .shadow()
      .find('a.cds--card__footer')
      .then(($link) => {
        const url = $link.prop('href');
        expect(url).not.to.be.empty;
      });
    cy.screenshot();
  });

  it("should check that the footer's pseudo class takes up entire card to be clickable", () => {
    cy.get('c4d-feature-card > c4d-feature-card-footer')
      .shadow()
      .find('a')
      .then(($els) => {
        const win = $els[0].ownerDocument.defaultView;
        const after = win.getComputedStyle($els[0], ':after');
        const positionValue = after.getPropertyValue('position');
        const insetValue = after.getPropertyValue('inset');

        expect(positionValue).to.eq('absolute');
        if (Cypress.browser.name !== 'firefox') {
          expect(insetValue).to.eq('0px');
        }
      });
  });
});

describe('c4d-feature-card | large', () => {
  beforeEach(() => {
    cy.visit(`/${_pathLarge}`);
    cy.injectAxe();
    cy.viewport(1400, 780);
  });

  it('should check a11y', () => {
    cy.checkAxeA11y();
  });

  it('should check for link', () => {
    cy.get('c4d-feature-card > c4d-feature-card-footer')
      .shadow()
      .find('a.cds--card__footer')
      .then(($link) => {
        const url = $link.prop('href');
        expect(url).not.to.be.empty;
      });
    cy.screenshot();
  });

  it("should check that the footer's pseudo class takes up entire card to be clickable", () => {
    cy.get('c4d-feature-card > c4d-feature-card-footer')
      .shadow()
      .find('a')
      .then(($els) => {
        const win = $els[0].ownerDocument.defaultView;
        const after = win.getComputedStyle($els[0], ':after');
        const positionValue = after.getPropertyValue('position');
        const insetValue = after.getPropertyValue('inset');

        expect(positionValue).to.eq('absolute');
        if (Cypress.browser.name !== 'firefox') {
          expect(insetValue).to.eq('0px');
        }
      });
  });

  it('should have eyebrow, heading, and copy content', () => {
    cy.get('c4d-card-eyebrow').invoke('text').should('not.be.empty');
    cy.get('c4d-card-heading').invoke('text').should('not.be.empty');
    cy.get('c4d-feature-card > p').invoke('text').should('not.be.empty');
  });

  it('should have image on the left and content on the right half of the card', () => {
    cy.get('c4d-image').then(($image) => {
      const imageRect = $image[0].getBoundingClientRect();

      cy.get('c4d-feature-card')
        .shadow()
        .find('.cds--card__wrapper')
        .then(($content) => {
          const contentRect = $content[0].getBoundingClientRect();

          // image is to the left of the content
          expect(imageRect.left).to.be.lessThan(contentRect.left);
          // image's right edge is adjacent (or close) to the content's left edge
          expect(Math.abs(contentRect.left - imageRect.right)).to.be.at.most(
            8
          );
        });
    });
  });

  it('should load correctly in all themes', () => {
    cy.visit(`/${_pathLarge}`);
    cy.viewport(1280, 780);

    cy.carbonThemesScreenshot();
  });
});

describe('c4d-feature-card | large (mobile)', () => {
  beforeEach(() => {
    cy.visit(`/${_pathLarge}`);
    cy.viewport(320, 780);
  });

  it('should check for link', () => {
    cy.get('c4d-feature-card > c4d-feature-card-footer')
      .shadow()
      .find('a.cds--card__footer')
      .then(($link) => {
        const url = $link.prop('href');
        expect(url).not.to.be.empty;
      });

    cy.screenshot();
  });

  it("should check that the footer's pseudo class takes up entire card to be clickable", () => {
    cy.get('c4d-feature-card > c4d-feature-card-footer')
      .shadow()
      .find('a')
      .then(($els) => {
        const win = $els[0].ownerDocument.defaultView;
        const after = win.getComputedStyle($els[0], ':after');
        const positionValue = after.getPropertyValue('position');
        const insetValue = after.getPropertyValue('inset');

        expect(positionValue).to.eq('absolute');
        if (Cypress.browser.name !== 'firefox') {
          expect(insetValue).to.eq('0px');
        }
      });
  });
});
