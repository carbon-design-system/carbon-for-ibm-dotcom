/**
 * @license
 *
 * Copyright IBM Corp. 2024, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { html, render } from 'lit';
import '../../cta/button-cta';
import '../promo-banner';
import C4DPromoBanner from '../promo-banner';

const template = (props?) => {
  const { tag, image, copy, date, time, cta, showCopyMobile } = props ?? {};
  return html`
    <c4d-promo-banner ?show-copy-mobile=${showCopyMobile}>
      ${tag ? html`<span slot="tag">${tag}</span>` : ''}
      ${image ? html`<img slot="image" alt="" src="${image}" />` : ''}
      <h5>Heading</h5>
      ${copy ? html`<p slot="copy">${copy}</p>` : ''}
      ${date ? html`<span slot="date">${date}</span>` : ''}
      ${time ? html`<span slot="time">${time}</span>` : ''}
      ${cta
        ? html`
            <c4d-button-cta
              cta-type="local"
              kind="tertiary"
              slot="cta"
              href="https://example.com">
              ${cta}
            </c4d-button-cta>
          `
        : ''}
    </c4d-promo-banner>
  `;
};

const getBanner = async () => {
  const element = document.body.querySelector(
    'c4d-promo-banner'
  ) as C4DPromoBanner;
  // Wait for the first render, then for the slotchange-driven re-render.
  await element.updateComplete;
  await new Promise((resolve) => setTimeout(resolve));
  await element.updateComplete;
  return element;
};

const part = (element: C4DPromoBanner, name: string) =>
  element.shadowRoot!.querySelector(`[part="${name}"]`) as HTMLElement;

describe('c4d-promo-banner', function () {
  describe('Rendering', function () {
    it('should hide empty optional regions', async function () {
      render(template(), document.body);
      const element = await getBanner();
      ['tag', 'image', 'copy', 'details', 'date', 'time', 'cta'].forEach(
        (name) => {
          expect(part(element, name).hidden).toBe(true);
        }
      );
      expect(part(element, 'content').hidden).toBe(false);
    });

    it('should show filled regions', async function () {
      render(
        template({
          tag: 'Webinar',
          copy: 'Copy',
          date: 'Oct 23, 2026',
          time: '9:00 AM ET',
          cta: 'Learn more',
        }),
        document.body
      );
      const element = await getBanner();
      ['tag', 'copy', 'details', 'date', 'time', 'cta'].forEach((name) => {
        expect(part(element, name).hidden).toBe(false);
      });
    });

    it('should show only the filled detail row, with its icon', async function () {
      render(template({ date: 'Oct 23, 2026' }), document.body);
      const element = await getBanner();
      expect(part(element, 'details').hidden).toBe(false);
      expect(part(element, 'date').hidden).toBe(false);
      expect(part(element, 'time').hidden).toBe(true);
      const icon = part(element, 'date').querySelector('svg');
      expect(icon).not.toBeNull();
      expect(icon!.getAttribute('aria-hidden')).toBe('true');
    });

    it('should not render its own link around the banner', async function () {
      render(template({ cta: 'Learn more' }), document.body);
      const element = await getBanner();
      expect(element.shadowRoot!.querySelector('a')).toBeNull();
    });

    it('should hide the image when a tag is present', async function () {
      render(
        template({
          tag: 'Webinar',
          image: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=',
        }),
        document.body
      );
      const element = await getBanner();
      expect(part(element, 'tag').hidden).toBe(false);
      expect(part(element, 'image').hidden).toBe(true);
    });

    it('should show the image when there is no tag', async function () {
      render(
        template({ image: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=' }),
        document.body
      );
      const element = await getBanner();
      expect(part(element, 'image').hidden).toBe(false);
    });

    it('should reflect show-copy-mobile from the property', async function () {
      render(template({ copy: 'Copy' }), document.body);
      const element = await getBanner();
      expect(element.hasAttribute('show-copy-mobile')).toBe(false);
      element.showCopyMobile = true;
      await element.updateComplete;
      expect(element.hasAttribute('show-copy-mobile')).toBe(true);
      element.showCopyMobile = false;
      await element.updateComplete;
      expect(element.hasAttribute('show-copy-mobile')).toBe(false);
    });

    it('should hide a region again when its slot is emptied', async function () {
      render(template({ cta: 'Learn more' }), document.body);
      const element = await getBanner();
      expect(part(element, 'cta').hidden).toBe(false);
      element.querySelector('[slot="cta"]')!.remove();
      await new Promise((resolve) => setTimeout(resolve));
      await element.updateComplete;
      expect(part(element, 'cta').hidden).toBe(true);
    });
  });

  afterEach(async function () {
    await render(undefined!, document.body);
  });
});
