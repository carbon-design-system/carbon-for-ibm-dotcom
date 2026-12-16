/**
 * @license
 *
 * Copyright IBM Corp. 2019, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { TemplateResult, html, LitElement } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import ArrowRight20 from '@carbon/icons/es/arrow--right/20.js';
import ArrowLeft20 from '@carbon/icons/es/arrow--left/20.js';
import iconLoader from '@carbon/web-components/es/globals/internal/icon-loader.js';
import CDSLink from '@carbon/web-components/es/components/link/link.js';
import markdownToHtml from '@carbon/ibmdotcom-utilities/es/utilities/markdownToHtml/markdownToHtml.js';
import settings from '@carbon/ibmdotcom-utilities/es/utilities/settings/settings.js';
import { BASIC_COLOR_SCHEME } from '../../globals/defs';
import StableSelectorMixin from '../../globals/mixins/stable-selector';
import C4DCardFooter from './card-footer';
// `_renderHeading()` (video CTA) renders `<c4d-card-heading>` and
// `_renderImage()` renders `<c4d-image>`. `card/index.ts` already loads both
// (`image-logo` imports `image`), but `card.ts` is imported directly by
// `card-link`, `feature-card`, `footer` and `locale-modal`.
import './card-heading';
import '../image/image';
import styles from './card.scss';
import { PICTOGRAM_PLACEMENT } from './defs';

import { CTA_TYPE } from '../cta/defs';

import CTAMixin from '../../component-mixins/cta/cta';

const { prefix, stablePrefix: c4dPrefix } = settings;

/**
 * The table mapping slot name with the private property name that indicates the
 * existence of the slot content.
 */
const slotExistencePropertyNames = {
  image: '_hasImage',
  pictogram: '_hasPictogram',
  eyebrow: '_hasEyebrow',
  footer: '_hasFooter',
};

/**
 * Card.
 *
 * @element c4d-card
 * @slot eyebrow - The eyebrow content.
 * @slot heading - The heading content.
 * @slot image - The image content.
 * @slot footer - The footer content.
 * @csspart caption - The Caption (default heading). Usage: `c4d-card::part(caption)`
 * @csspart copy - The Copy. Usage: `c4d-card::part(copy)`
 * @csspart container - The Inner content container. Usage: `c4d-card::part(container)`
 * @csspart video-thumbnail - The video thumbnail. Usage: `c4d-card::part(video-thumbnail)`
 * @csspart disabled-link - . Disabled link. Usage: `c4d-card::part(disabled-link)`
 * @csspart wrapper - The component wrapper. Usage: `c4d-card::part(wrapper)`
 * @csspart content - The content container. Usage: `c4d-card::part(content)`
 * @csspart link - Active link. Usage: `c4d-card::part(link)`
 */
@customElement(`${c4dPrefix}-card`)
class C4DCard extends CTAMixin(StableSelectorMixin(CDSLink)) {
  /**
   * `true` if there is copy content.
   */
  @property({ attribute: 'cta-type' })
  ctaType;

  /**
   * `true` if there is image content.
   */
  @state()
  protected _hasImage = false;

  /**
   * `true` if there is copy content.
   */
  @state()
  protected _hasCopy = false;

  /**
   * `true` if there is a pictogram.
   */
  @state()
  protected _hasPictogram = false;

  /**
   * `true` if there is eyebrow content.
   */
  @state()
  protected _hasEyebrow = false;

  /**
   * `true` if there is footer content.
   */
  @state()
  protected _hasFooter = false;

  @property({ attribute: 'no-poster', type: Boolean })
  noPoster;

  /**
   * Alt text for the video thumbnail drawn when there's no slotted image.
   * Falls back to `videoName`.
   */
  @property({ attribute: 'thumbnail-alt' })
  thumbnailAlt?: string;

  /**
   * Handles `slotchange` event for slots other than the copy slot.
   */
  protected _handleSlotChange({ target }: Event) {
    const { name } = target as HTMLSlotElement;
    this[slotExistencePropertyNames[name]] = (target as HTMLSlotElement)
      .assignedNodes()
      .some(
        (node) => node.nodeType !== Node.TEXT_NODE || node!.textContent!.trim()
      );

    // When the footer slot is populated, propagate card-level properties to it.
    // `updated()` only fires when card properties change, so if the footer is
    // slotted in after the initial `updated()` call (the common case for
    // declarative markup), it would never receive parentHref without this.
    if (name === 'footer' && this.href) {
      const { colorScheme, href, ctaType } = this;
      const footer = this.querySelector(
        (this.constructor as typeof C4DCard).selectorFooter
      );
      if (footer) {
        const headingText = this.querySelector(
          `${c4dPrefix}-card-heading`
        )?.textContent;
        const copyText = this.textContent;
        (footer as C4DCardFooter).colorScheme = colorScheme;
        (footer as C4DCardFooter).parentHref = href;
        (footer as C4DCardFooter).ctaType = ctaType || CTA_TYPE.LOCAL;
        (footer as C4DCardFooter).href = href;
        (footer as C4DCardFooter).altAriaLabel = headingText || copyText;
      }
    }
  }

  /**
   * Handles `slotchange` event for the copy slot.
   */
  protected _handleCopySlotChange({ target }: Event) {
    this._hasCopy = (target as HTMLSlotElement)
      .assignedNodes()
      .some(
        (node) => node.nodeType !== Node.TEXT_NODE || node!.textContent!.trim()
      );
  }

  /**
   * @returns The heading content.
   */
  // eslint-disable-next-line class-methods-use-this
  protected _renderHeading(): TemplateResult | string | void {
    const {
      ctaType,
      videoName,
      formatVideoCaption: formatVideoCaptionInEffect,
    } = this;
    if (ctaType !== CTA_TYPE.VIDEO) {
      return html`<div part="heading-wrapper">
        <slot name="heading"></slot>
      </div>`;
    }
    const formattedVideoName = formatVideoCaptionInEffect({ name: videoName });

    this.dispatchEvent(
      new CustomEvent(
        (this.constructor as typeof C4DCard).eventVideoTitleUpdated,
        {
          bubbles: true,
          composed: true,
        }
      )
    );
    return html`
      <div part="heading-wrapper">
        <slot name="heading">
          <c4d-card-heading>${formattedVideoName}</c4d-card-heading>
        </slot>
      </div>
    `;
  }

  /**
   * @returns The copy content.
   */
  protected _renderCopy(): TemplateResult | string | void {
    const { _hasCopy: hasCopy } = this;
    return html`
      <div ?hidden="${!hasCopy}" class="${prefix}--card__copy" part="copy">
        <slot @slotchange="${this._handleCopySlotChange}"></slot>
      </div>
    `;
  }

  protected _renderImage(): TemplateResult | string | void {
    const {
      ctaType,
      videoName,
      videoThumbnailUrl,
      thumbnailAlt,
      _hasImage: hasImage,
      noPoster,
    } = this;

    const image =
      hasImage || ctaType !== CTA_TYPE.VIDEO || noPoster
        ? undefined
        : html`
            <c4d-image
              class="${prefix}--card__video-thumbnail"
              part="video-thumbnail"
              alt="${thumbnailAlt || videoName}"
              default-src="${videoThumbnailUrl
                ? videoThumbnailUrl
                : `https://cdnsecakmi.kaltura.com/p/1773841/thumbnail/entry_id/${this.href}/width/333`}">
            </c4d-image>
          `;
    return html`
      <div
        part="image-wrapper"
        class="${prefix}--card__image-wrapper ${!hasImage && !image
          ? `${prefix}--card__image-wrapper--empty`
          : ''}">
        <slot name="image" @slotchange="${this._handleSlotChange}">
          ${image}
        </slot>
      </div>
    `;
  }

  /**
   * @returns The disabled link content.
   */
  protected _renderDisabledLink() {
    const { _classes: classes } = this;
    return html`
      <div id="link" class="${classes}" part="disabled-link">
        ${this._renderInner()}
      </div>
    `;
  }

  protected _renderPictogramSlot(placement: PICTOGRAM_PLACEMENT) {
    const { _handleSlotChange: handleSlotChange, _hasPictogram: hasPictogram } =
      this;
    return html`
      <div
        part="pictogram-wrapper"
        class="${prefix}--card__pictogram-wrapper ${!hasPictogram
          ? `${prefix}--card__pictogram-wrapper--empty`
          : ''}">
        <slot
          name="pictogram"
          data-pictogram-placement="${placement}"
          @slotchange="${handleSlotChange}"></slot>
      </div>
    `;
  }

  protected _renderEyebrowSlot() {
    const { _hasEyebrow: hasEyebrow } = this;
    return html`<div
      part="eyebrow-wrapper"
      class="${prefix}--card__eyebrow-wrapper ${!hasEyebrow
        ? `${prefix}--card__eyebrow-wrapper--empty`
        : ''}">
      <slot name="eyebrow" @slotchange="${this._handleSlotChange}"></slot>
    </div>`;
  }

  /**
   * @returns The inner content.
   */
  protected _renderInner() {
    const { _hasPictogram: hasPictogram, _hasFooter: hasFooter } = this;
    return html`
      ${this._renderImage()}
      <div
        class="${prefix}--card__wrapper ${hasPictogram
          ? `${prefix}--card__pictogram`
          : ''}"
        part="wrapper">
        <div class="${prefix}--card__content" part="content">
          ${this._renderEyebrowSlot()}
          ${this.pictogramPlacement === PICTOGRAM_PLACEMENT.TOP
            ? this._renderPictogramSlot(PICTOGRAM_PLACEMENT.TOP)
            : ''}
          ${this._renderHeading()} ${this._renderCopy()}
          ${this.pictogramPlacement === PICTOGRAM_PLACEMENT.BOTTOM
            ? this._renderPictogramSlot(PICTOGRAM_PLACEMENT.BOTTOM)
            : ''}
          <div
            part="footer-wrapper"
            class="${prefix}--card__footer-wrapper ${!hasFooter
              ? `${prefix}--card__footer-wrapper--empty`
              : ''}">
            <slot name="footer" @slotchange="${this._handleSlotChange}"></slot>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * @returns The CTA arrow.
   *
   */
  protected _renderArrow() {
    const isLTR =
      window.getComputedStyle(this).direction.toUpperCase() === 'LTR';
    return html`
      <a
        class="${`${prefix}--card__link`}"
        part="link"
        href="${ifDefined(this.href)}"
        aria-label="${this.querySelector(`${c4dPrefix}-card-heading`)
          ?.textContent || ''}"
        >${isLTR ? iconLoader(ArrowRight20) : iconLoader(ArrowLeft20)}</a
      >
    `;
  }
  /**
   * The color scheme.
   * A typical use case of using another color scheme of card is having a "CTA" purpose of card at the last in card group.
   *
   * Color scheme options are: "inverse" and "regular"
   */
  @property({ attribute: 'color-scheme', reflect: true })
  colorScheme = '';

  /**
   * Link `href`.
   */
  @property()
  href = '';

  /**
   * Pictogram placement
   */
  @property({ attribute: 'pictogram-placement', reflect: true })
  pictogramPlacement = PICTOGRAM_PLACEMENT.BOTTOM;

  /**
   * Whether or not to apply the link style.
   */
  @property({ type: Boolean, reflect: true })
  link = false;

  /**
   * Whether or not to apply the logo style.
   */
  @property({ type: Boolean, reflect: true })
  logo = false;

  @property({ type: Boolean, attribute: 'disable-image-zoom', reflect: true })
  disableImageZoom = false;

  @query('div')
  _linkNode;

  updated(changedProperties) {
    super.updated(changedProperties);
    const { colorScheme, disabled, href, _linkNode: linkNode, ctaType } = this;

    if (
      changedProperties.has('ctaType') ||
      changedProperties.has('disabled') ||
      changedProperties.has('formatCaption') ||
      changedProperties.has('formatDuration') ||
      changedProperties.has('videoDuration') ||
      changedProperties.has('videoName')
    ) {
      const {
        ctaType,
        videoDuration,
        videoName,
        videoDescription,
        formatVideoCaption: formatVideoCaptionInEffect,
        formatVideoDuration: formatVideoDurationInEffect,
      } = this;
      const footer = this.querySelector(
        (this.constructor as typeof C4DCard).selectorFooter
      );

      const headingText = this.querySelector(
        `${c4dPrefix}-card-heading`
      )?.textContent;
      const copyText = this.textContent;
      if (footer) {
        const ariaTitle = videoName || headingText || copyText;
        let ariaDuration = '';
        if (videoDuration !== undefined) {
          ariaDuration = `, DURATION ${videoDuration}`;
        }
        (footer as C4DCardFooter).disabled = disabled;
        (footer as C4DCardFooter).altAriaLabel = `${ariaTitle}${ariaDuration}`;
        (footer as C4DCardFooter).ctaType = ctaType;
        (footer as C4DCardFooter).videoDuration = videoDuration;
        (footer as C4DCardFooter).videoName = videoName;
        (footer as C4DCardFooter).videoDescription = videoDescription;
        if (formatVideoCaptionInEffect) {
          (footer as C4DCardFooter).formatVideoCaption =
            formatVideoCaptionInEffect;
        }
        if (formatVideoDurationInEffect) {
          (footer as C4DCardFooter).formatVideoDuration =
            formatVideoDurationInEffect;
        }
      }
    }

    if (changedProperties.has('colorScheme') || changedProperties.has('href')) {
      const headingText = this.querySelector(
        `${c4dPrefix}-card-heading`
      )?.textContent;
      const copyText = this.textContent;
      const footer = this.querySelector(
        (this.constructor as typeof C4DCard).selectorFooter
      );
      if (footer && href) {
        (footer as C4DCardFooter).colorScheme = colorScheme;
        (footer as C4DCardFooter).parentHref = href;
        (footer as C4DCardFooter).ctaType = ctaType || CTA_TYPE.LOCAL;
        (footer as C4DCardFooter).href = href;
        (footer as C4DCardFooter).altAriaLabel = headingText || copyText;
      }
    }

    if (linkNode) {
      linkNode.classList.add(`${prefix}--card`);
      linkNode.classList.toggle(`${prefix}--card--link`, Boolean(href));
      // Contact and chat cards have no `href`, but the whole card still acts
      // as the action, so the card shows the focus outline.
      linkNode.classList.toggle(
        `${prefix}--card--cta-action`,
        ctaType === CTA_TYPE.CHAT || ctaType === CTA_TYPE.CONTACT
      );
      linkNode.classList.toggle(
        `${prefix}--card--inverse`,
        colorScheme === BASIC_COLOR_SCHEME.INVERSE
      );
      linkNode.classList.toggle(
        `${prefix}--link--disabled`,
        Boolean(this.disabled)
      );
    }

    if (this._hasPictogram) {
      this.setAttribute('pictogram', '');
    } else {
      this.removeAttribute('pictogram');
    }

    const copyElement = this.querySelector('p');
    if (this._hasCopy && copyElement?.innerText) {
      copyElement.innerHTML = `${markdownToHtml(copyElement?.innerText, {
        bold: false,
      })}`;
      copyElement.firstElementChild?.setAttribute('style', 'all:unset;');
    }
  }

  /**
   * Handles card with video heading and applies the set same height function.
   *
   * @param event The event.
   */
  // @ts-ignore: The decorator refers to this method but TS thinks this method is not referred to
  private _handleVideoTitleUpdate = async (event) => {
    const { videoId } = event.detail || {};

    if (event && this.ctaType === CTA_TYPE.VIDEO && this.href === videoId) {
      const { videoDuration, videoName } = event.detail as any;
      const { formatVideoDuration, formatVideoCaption } = this;
      const formattedVideoDuration = formatVideoDuration({
        duration: !videoDuration ? videoDuration : videoDuration * 1000,
      });
      this.videoDuration ? null : (this.videoDuration = formattedVideoDuration);

      this.videoTitle = formatVideoCaption({
        name: videoName,
      });

      const heading = this.querySelector(`${c4dPrefix}-card-heading`);
      const footer = this.querySelector(`${c4dPrefix}-card-footer`);

      if (heading?.textContent?.trim() === '') {
        const title = document.createTextNode(this.videoTitle);
        heading?.appendChild(title);
      }

      if (footer?.textContent?.trim() === '') {
        const title = document.createTextNode(formattedVideoDuration);
        footer?.appendChild(title);
      }
    }
  };

  connectedCallback() {
    super.connectedCallback();
    const { eventRequestAdditionalVideoData } = this
      .constructor as typeof C4DCard;
    document.addEventListener(
      eventRequestAdditionalVideoData,
      this._handleVideoTitleUpdate
    );
  }

  firstUpdated(changedProperties) {
    super.firstUpdated(changedProperties);
    // In Lit 3 the first `slotchange` event may fire after the initial render,
    // leaving _hasImage/_hasPictogram/_hasEyebrow/_hasCopy all false and the
    // card rendering as empty. Eagerly read all slots here so the first paint
    // reflects actual slot content.
    this.shadowRoot?.querySelectorAll('slot').forEach((slot) => {
      const name = slot.name ?? '';
      if (name === '') {
        this._handleCopySlotChange({ target: slot } as unknown as Event);
      } else {
        this._handleSlotChange({ target: slot } as unknown as Event);
      }
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    const { eventRequestAdditionalVideoData } = this
      .constructor as typeof C4DCard;
    document.removeEventListener(
      eventRequestAdditionalVideoData,
      this._handleVideoTitleUpdate
    );
  }

  render() {
    return html`
      <div part="container">
        ${this._renderInner()}
        <div part="after"></div>
      </div>
    `;
  }

  static get stableSelector() {
    return `${c4dPrefix}--card`;
  }

  /**
   * A selector that will return the child footer.
   */
  static get selectorFooter() {
    return `${c4dPrefix}-card-footer`;
  }

  /**
   * The name of the custom event fired when there is a user gesture to run the action.
   */
  static get eventRequestAdditionalVideoData() {
    return `${c4dPrefix}-cta-request-additional-video-data`;
  }

  /**
   * The name of the custom event fired when the video title is updated
   */
  static get eventVideoTitleUpdated() {
    return `${c4dPrefix}-card-video-title-updated`;
  }

  static shadowRootOptions = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static styles = styles;
}

/* @__GENERATE_REACT_CUSTOM_ELEMENT_TYPE__ */
export default C4DCard;
