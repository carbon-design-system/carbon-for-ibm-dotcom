/**
 * @license
 *
 * Copyright IBM Corp. 2020, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import '../index';
import '../../cta/text-cta';
import '@carbon/web-components/es/components/tag/index.js';
import { html } from 'lit';
import ArrowRight20 from '@carbon/icons/es/arrow--right/20.js';
import Chat20 from '@carbon/icons/es/chat/20.js';
import iconLoader from '@carbon/web-components/es/globals/internal/icon-loader.js';
// eslint-disable-next-line sort-imports
import readme from './README.stories.mdx';
import textNullable from '../../../../.storybook/knob-text-nullable';

// Items mirror the AEM `static-card` markup (eyebrow, heading, copy, tags and a
// footer link wrapped in an anchor). AEM also sets `grid-mode="condensed"` on
// each item and `grid-mode="narrow"` on the group; the content block overrides
// both to `border`.
const longHeadingCardGroupItem = html`
  <c4d-card-group-item
    color-scheme="light"
    cta-type="local"
    grid-mode="condensed">
    <c4d-card-eyebrow>Eyebrow 25/35 characters</c4d-card-eyebrow>
    <c4d-card-heading
      >Nunc convallis lobortis Nunc convallis lobortis Nunc convallis
      lobortis</c4d-card-heading
    >
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean et
      ultricies est. Mauris iaculis eget dolor nec hendrerit. Phasellus at elit
      sollicitudin, sodales nulla quis, consequat libero.
    </p>
    <div>
      <cds-tag>Most popular</cds-tag>
    </div>
    <a slot="footer" href="https://example.com">
      <c4d-text-cta
        slot="footer"
        cta-type="local"
        href="https://example.com"
        icon-placement="right"
        >Link 25/35 characters</c4d-text-cta
      >
    </a>
  </c4d-card-group-item>
`;

const cardGroupItem = html`
  <c4d-card-group-item
    color-scheme="light"
    cta-type="local"
    grid-mode="condensed">
    <c4d-card-eyebrow>Eyebrow 25/35 characters</c4d-card-eyebrow>
    <c4d-card-heading>Nunc convallis lobortis</c4d-card-heading>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean et
      ultricies est. Mauris iaculis eget dolor nec hendrerit. Phasellus at elit
      sollicitudin, sodales nulla quis, consequat libero.
    </p>
    <a slot="footer" href="https://example.com">
      <c4d-text-cta
        slot="footer"
        cta-type="local"
        href="https://example.com"
        icon-placement="right"
        >Link 25/35 characters</c4d-text-cta
      >
    </a>
  </c4d-card-group-item>
`;

export const Default = (args) => {
  const { heading, itemHeading, itemCopy, href } =
    args?.ContentBlockCards ?? {};
  return html`
    <c4d-content-block-card-static>
      <c4d-content-block-heading>${heading}</c4d-content-block-heading>
      <c4d-card-group grid-mode="narrow" cards-per-row="4">
        ${longHeadingCardGroupItem} ${cardGroupItem} ${cardGroupItem}
        ${cardGroupItem} ${cardGroupItem}
      </c4d-card-group>
      <c4d-content-item>
        <c4d-content-item-heading>${itemHeading}</c4d-content-item-heading>
        <c4d-content-item-copy>${itemCopy}</c4d-content-item-copy>
      </c4d-content-item>
      <c4d-button-group slot="footer">
        <c4d-button-group-item href="${href}">
          Contact us ${iconLoader(Chat20, { slot: 'icon' })}
        </c4d-button-group-item>
        <c4d-button-group-item href="${href}">
          Free trial ${iconLoader(ArrowRight20, { slot: 'icon' })}
        </c4d-button-group-item>
      </c4d-button-group>
    </c4d-content-block-card-static>
  `;
};

export default {
  title: 'Components/Content block card static',
  decorators: [
    (story) => html`
      <div class="cds--grid">
        <div class="cds--row">
          <div class="cds--col-lg-12 cds--no-gutter">${story()}</div>
        </div>
      </div>
    `,
  ],
  parameters: {
    ...readme.parameters,
    hasStoryPadding: true,
    percy: {
      skip: true,
    },
    knobs: {
      ContentBlockCards: () => ({
        heading: textNullable('Heading (heading):', 'Ways to buy'),
        ctaCopy: textNullable(
          'Copy text (copy)',
          'Lorem ipsum dolor sit ametttt'
        ),
        href: textNullable('Href (href):', 'https://example.com'),
        itemHeading: textNullable(
          'Item heading:',
          'Lorem ipsum dolor si amett'
        ),
        itemCopy: textNullable(
          'Item copy:',
          'Contact us for a customized quote, discounted pricing, and financing options ' +
            '- or get started with a free trial today'
        ),
      }),
    },
    propsSet: {
      default: {
        ContentBlockCards: {
          heading: 'Ways to buy',
          ctaCopy: 'Lorem ipsum dolor sit ametttt',
          href: 'https://example.com',
          itemHeading: 'Lorem ipsum dolor si amett',
          itemCopy:
            'Contact us for a customized quote, discounted pricing, and financing options ' +
            '- or get started with a free trial today',
        },
      },
    },
  },
};
