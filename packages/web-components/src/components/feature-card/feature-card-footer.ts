/**
 * @license
 *
 * Copyright IBM Corp. 2020, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import settings from '@carbon/ibmdotcom-utilities/es/utilities/settings/settings.js';
import { customElement } from 'lit/decorators.js';
import C4DCardFooter from '../card/card-footer';
import styles from './feature-card.scss';

const { prefix, stablePrefix: c4dPrefix } = settings;

/**
 * Feature card footer.
 *
 * @element c4d-feature-card-footer
 */
@customElement(`${c4dPrefix}-feature-card-footer`)
class C4DFeatureCardFooter extends C4DCardFooter {
  updated(changedProperties) {
    super.updated(changedProperties);
    const { _linkNode: linkNode } = this;
    if (linkNode) {
      linkNode.classList.remove(`${prefix}--link-with-icon`);
    }
  }

  static get styles() {
    return [super.styles, styles];
  }
}

/* @__GENERATE_REACT_CUSTOM_ELEMENT_TYPE__ */
export default C4DFeatureCardFooter;
