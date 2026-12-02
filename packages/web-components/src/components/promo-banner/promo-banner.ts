/**
 * @license
 *
 * Copyright IBM Corp. 2024, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import iconLoader from '@carbon/web-components/es/globals/internal/icon-loader.js';
import Calendar16 from '@carbon/icons/es/calendar/16.js';
import Time16 from '@carbon/icons/es/time/16.js';
import styles from './promo-banner.scss';
import settings from '@carbon/ibmdotcom-utilities/es/utilities/settings/settings.js';

const { stablePrefix: c4dPrefix } = settings;

/**
 * Named slots whose wrapper is hidden while they're empty.
 */
type OptionalSlot = 'image' | 'tag' | 'copy' | 'date' | 'time' | 'cta';

/**
 * The Promo Banner component.
 *
 * The banner itself isn't interactive: the slotted CTA is the only link.
 *
 * @element c4d-promo-banner
 * @slot - The heading (and, for backwards compatibility, any body copy).
 * @slot tag - A read-only tag shown before the content. Takes precedence over `image`.
 * @slot image - An image shown before the content from the `lg` breakpoint up.
 * @slot copy - Supporting copy. Hidden below `lg` unless `show-copy-mobile` is set.
 * @slot date - The event date, shown with a calendar icon.
 * @slot time - The event time, shown with a clock icon.
 * @slot cta - The call to action. Use a tertiary (outline) button.
 * @csspart wrapper - The banner container.
 * @csspart tag - The tag container.
 * @csspart image - The image container.
 * @csspart body - The padded container around the tag, content, details and CTA.
 * @csspart content - The heading/copy container.
 * @csspart copy - The supporting copy container.
 * @csspart details - The container around the date and time rows.
 * @csspart date - The date row (icon and slot).
 * @csspart time - The time row (icon and slot).
 * @csspart cta - The CTA container.
 */
@customElement(`${c4dPrefix}-promo-banner`)
class C4DPromoBanner extends LitElement {
  /**
   * Show the `copy` slot below the `lg` breakpoint. Off by default, per the
   * Carbon v12 spec (mobile shows the heading, details and CTA only).
   */
  @property({ type: Boolean, reflect: true, attribute: 'show-copy-mobile' })
  showCopyMobile = false;

  @state()
  private _filledSlots: Record<OptionalSlot, boolean> = {
    image: false,
    tag: false,
    copy: false,
    date: false,
    time: false,
    cta: false,
  };

  private _handleSlotChange({ target }: Event) {
    const slot = target as HTMLSlotElement;
    const name = slot.name as OptionalSlot;
    if (!name || !(name in this._filledSlots)) {
      return;
    }
    const filled = slot
      .assignedNodes()
      .some(
        (node) =>
          node.nodeType === Node.ELEMENT_NODE ||
          Boolean(node.textContent?.trim())
      );
    if (filled !== this._filledSlots[name]) {
      this._filledSlots = { ...this._filledSlots, [name]: filled };
    }
  }

  render() {
    const { image, tag, copy, date, time, cta } = this._filledSlots;

    return html`
      <div
        class="banner-wrapper"
        part="wrapper"
        @slotchange=${this._handleSlotChange}>
        <div class="banner-image" ?hidden=${!image || tag} part="image">
          <slot name="image"></slot>
        </div>
        <div class="banner-body" part="body">
          <div class="banner-tag" ?hidden=${!tag} part="tag">
            <slot name="tag"></slot>
          </div>
          <div class="banner-content" part="content">
            <slot></slot>
            <div class="banner-copy" ?hidden=${!copy} part="copy">
              <slot name="copy"></slot>
            </div>
          </div>
          <div class="banner-details" ?hidden=${!date && !time} part="details">
            <div class="banner-detail" ?hidden=${!date} part="date">
              ${iconLoader(Calendar16, {
                class: 'banner-detail-icon',
                'aria-hidden': 'true',
              })}
              <slot name="date"></slot>
            </div>
            <div class="banner-detail" ?hidden=${!time} part="time">
              ${iconLoader(Time16, {
                class: 'banner-detail-icon',
                'aria-hidden': 'true',
              })}
              <slot name="time"></slot>
            </div>
          </div>
          <div class="banner-cta" ?hidden=${!cta} part="cta">
            <slot name="cta"></slot>
          </div>
        </div>
      </div>
    `;
  }

  static get styles() {
    return styles;
  }
}

export default C4DPromoBanner;
