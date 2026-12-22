# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [3.0.0-alpha.5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@3.0.0-alpha.4...@carbon/ibmdotcom-web-components@3.0.0-alpha.5) (2026-12-22)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [3.0.0-alpha.4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@3.0.0-alpha.3...@carbon/ibmdotcom-web-components@3.0.0-alpha.4) (2026-12-15)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [3.0.0-alpha.3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@3.0.0-alpha.2...@carbon/ibmdotcom-web-components@3.0.0-alpha.3) (2026-12-15)


### Features

* **carousel:** carbon v12 navigation controls (ADCMS-12863) ([#12740](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12740)) ([38deb15](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/38deb15f30f450f091b66682f0b3dadbf9091975))





# [3.0.0-alpha.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@3.0.0-alpha.1...@carbon/ibmdotcom-web-components@3.0.0-alpha.2) (2026-12-08)


### Bug Fixes

* **card:** add thumbnail-alt for video thumbnails (ADCMS-13086) ([#12731](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12731)) ([f2b65c1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/f2b65c15d125a165a4d928a0ceb65a2669ae4040))





# [3.0.0-alpha.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@3.0.0-alpha.0...@carbon/ibmdotcom-web-components@3.0.0-alpha.1) (2026-12-07)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [3.0.0-alpha.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.63.1...@carbon/ibmdotcom-web-components@3.0.0-alpha.0) (2026-12-03)


### Features

* **button:** update button components (ADCMS-12842) ([#12720](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12720)) ([02e763d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/02e763d5a3ffc8d3c101a6225a9365dcc89d01bf))
* **promo-banner:** carbon v12 layout (ADCMS-12874) ([#12722](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12722)) ([cebab48](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/cebab48d2239333311828b434ea93ccc3e048bf1))
* **web-components:** migrate to Lit 3 and @carbon/web-components v3 (Carbon v12 alphas) ([#12711](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12711)) ([4aa7c64](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/4aa7c64a4a046d307a11f1e1a55a03ea4e6b1ae0))


### BREAKING CHANGES

* **promo-banner:** ** the banner no longer extends `CTAMixin`, so `href`, `cta-type`, `disabled`, `download`, `target` and `isDesktopVersion` are removed.

### Changelog
what's new:
- `tag`, `copy`, `date` and `time` slots. A tag replaces the image when both are set. Date and time get calendar and clock icons from the banner.
- `show-copy-mobile` attribute to show the copy slot on small screens.
- Empty slot regions are hidden automatically.
- Story and README examples for the new slots.

**Changed**

- Layout uses v12 tokens: `$layer` background, `$border-radius-16`, v12 spacing. Image bleeds to the edge at `lg`+ and hides in narrow containers (container queries).
- Countdown story moves its copy into `slot="copy"`.
- Tests rewritten for the new slot behavior (7 tests).

**Removed**

- `CTAMixin` and the whole-banner link / mobile-only render path.





# [2.64.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.63.1...@carbon/ibmdotcom-web-components@2.64.0) (2026-11-17)


### Bug Fixes

* **button:** stop rendering when button type is undefined ([#12716](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12716)) ([13ed3d7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/13ed3d738aef9dfdc83d1b6df236d678dd2be716))
* **masthead:** re-align links in megamenu ([#12703](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12703)) ([53f65a1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/53f65a18e9a8d3216c0d2929fd35dcbf5fbf655a))





## [2.63.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.63.0...@carbon/ibmdotcom-web-components@2.63.1) (2026-11-05)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.63.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.62.1...@carbon/ibmdotcom-web-components@2.63.0) (2026-10-30)


### Bug Fixes

* **masthead-l1:** ensure correct nav item highlights ([#12701](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12701)) ([cc49783](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/cc497832ccebf3c1bfc9393ee7dc8e2d38077a9c))





## [2.62.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.62.0...@carbon/ibmdotcom-web-components@2.62.1) (2026-10-20)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.62.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.61.1...@carbon/ibmdotcom-web-components@2.62.0) (2026-10-16)


### Bug Fixes

* **link-list-section:** fix hide title slot when empty ([#12691](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12691)) ([eeb3bf1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/eeb3bf1d89958228bc5bfa0442af60515a1461ea))


### Features

* **footer:** new attr hide-cookie-preferences ([#12685](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12685)) ([0a9313c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/0a9313c9d773dc2016f17f7212e47aee0a462cf1))





## [2.61.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.61.0...@carbon/ibmdotcom-web-components@2.61.1) (2026-10-09)


### Bug Fixes

* **link-list-section:** hide heading when empty ([#12686](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12686)) ([03e0e76](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/03e0e7606a75fea1ab19f0a8aadcab5adab3ab6b))





# [2.61.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.60.3...@carbon/ibmdotcom-web-components@2.61.0) (2026-10-02)


### Bug Fixes

* **video-player-v7:** remove misplaced import from class ([a8ae43b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a8ae43b58ec6dd044f392291e6a7b5432b3ddf9d))
* **video-player:** Fix is playing property not updating ([#12669](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12669)) ([31c0841](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/31c08417f118fcce25917ef87a455d418543924c))


### Features

* **lightbox:** add fallback for cards with no title ([#12672](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12672)) ([b092e9a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b092e9aa6a5f23d290a94dae13fbb5c9ae8b9a38))
* **masthead-footer:** update nav data to the latest ([#12674](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12674)) ([7e2f401](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/7e2f4012a937a1920430b6e9e403dbdb8f95a244))





## [2.60.3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.60.2...@carbon/ibmdotcom-web-components@2.60.3) (2026-09-23)


### Features

* **video-player:** Add image zoom on hover functionality ([#12658](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12658)) ([88470ee](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/88470ee2f2a6b9c0cbe6c0e15b8ba0a4b53ba73d))





## [2.60.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.60.1...@carbon/ibmdotcom-web-components@2.60.2) (2026-09-18)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





## [2.60.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.60.0...@carbon/ibmdotcom-web-components@2.60.1) (2026-09-18)


### Bug Fixes

* **footer:** fix html structure of ul elements ([#12662](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12662)) ([02c029c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/02c029cdc24c8910fd67bf3bfa2366a8a2224bbb))


### Features

* **masthead-footer:** update nav links and structure to match AEM ([#12663](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12663)) ([a552b72](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a552b72125d60b2ece14ce3f77e4ae685792da1b))





# [2.60.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.59.0...@carbon/ibmdotcom-web-components@2.60.0) (2026-09-11)


### Bug Fixes

* **cta:** adding fallback selector to circumvent AEM wrong rendering ([#12656](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12656)) ([797f9cd](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/797f9cd80f704ea2c35f2613035eafc03a555dae))





# [2.59.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.58.1...@carbon/ibmdotcom-web-components@2.59.0) (2026-09-04)


### Features

* **lightbox:** take the theme from the slotted component ([#12648](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12648)) ([8ce016d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8ce016de7e5662dcaaaadea868555d0d00abb23a))





## [2.58.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.58.0...@carbon/ibmdotcom-web-components@2.58.1) (2026-08-28)


### Bug Fixes

* **lightbox:** event run action not passing the theme attribute ([#12646](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12646)) ([7efff40](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/7efff405bf1b8eab7737edadafc1143e668d201f))





# [2.58.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.57.0...@carbon/ibmdotcom-web-components@2.58.0) (2026-08-20)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.57.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.56.1...@carbon/ibmdotcom-web-components@2.57.0) (2026-08-10)


### Bug Fixes

* **carousel:** rtl slides position miscalculation ([#12608](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12608)) ([ee3f653](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/ee3f6537a88fb5f4dbb0f1eb7359a9bb372eb6ad))
* double highlight issue ([#12610](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12610)) ([8b70a92](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8b70a92b3ff0ed7d632905b9a4e8963a46cfb68c))





## [2.56.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.56.0...@carbon/ibmdotcom-web-components@2.56.1) (2026-08-03)


### Features

* **cta:** add suppor to chang theme prop ([#12589](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12589)) ([db3b338](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/db3b33822d76ec02f0fd07ac8cbf8fe5bf7ce746))
* **cta:** pass slotted CTA data to lightbox ([#12587](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12587)) ([6ceaa5e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/6ceaa5e4aee99da7b4a847524df580052d19f6b8))





# [2.56.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.55.3...@carbon/ibmdotcom-web-components@2.56.0) (2026-07-24)


### Bug Fixes

* **pricing-table:** 11875 ux and qa findings recommendations ([#12569](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12569)) ([e8313cb](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/e8313cb45918508471f83d7055ba3126924503ab)), closes [comment-tabpanel#comment-29836670](https://github.com/comment-tabpanel/issues/comment-29836670) [comment-tabpanel#comment-29862732](https://github.com/comment-tabpanel/issues/comment-29862732) [comment-tabpanel#comment-29961245](https://github.com/comment-tabpanel/issues/comment-29961245)





## [2.55.3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.55.2...@carbon/ibmdotcom-web-components@2.55.3) (2026-07-10)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





## [2.55.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.55.1...@carbon/ibmdotcom-web-components@2.55.2) (2026-07-07)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





## [2.55.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.55.0...@carbon/ibmdotcom-web-components@2.55.1) (2026-07-06)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.55.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.54.2...@carbon/ibmdotcom-web-components@2.55.0) (2026-06-30)


### Features

* **video-player:** add cta handling to video-player lightbox mode ([#12556](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12556)) ([5b5e685](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/5b5e685cd7cd3560f1cf8b8aa75752df9525197f))





## [2.54.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.54.1...@carbon/ibmdotcom-web-components@2.54.2) (2026-06-23)


### Bug Fixes

* **video-player:** add preventScroll to focus call after Kaltura embed ([#12551](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12551)) ([07eaad4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/07eaad4d40cd68f2a01b4b25ddd0e1db0859e6f9)), closes [#8077](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8077)





## [2.54.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.54.0...@carbon/ibmdotcom-web-components@2.54.1) (2026-06-18)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.54.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.53.1...@carbon/ibmdotcom-web-components@2.54.0) (2026-06-12)


### Bug Fixes

* **top-nav-menu:** allow platformUrl to be inputted as an attribute ([#12538](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12538)) ([0ea359e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/0ea359ed79f3325bcb4aee2fcae3b80175bf0614))





## [2.53.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.53.0...@carbon/ibmdotcom-web-components@2.53.1) (2026-06-02)


### Bug Fixes

* **Videoplayer:** Fix container div to fit its parent height ([#12531](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12531)) ([990585d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/990585dcda3ced094ecc39c3a895c46e1f506251))





# [2.53.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.52.0...@carbon/ibmdotcom-web-components@2.53.0) (2026-05-20)


### Bug Fixes

* **deps:** update dependency @carbon/layout to v11.52.0 ([#12505](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12505)) ([77cdae1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/77cdae19e27e3dd7b4acb47a9877ed5ec4065cc0))
* **deps:** update dependency @carbon/motion to v11.45.0 ([#12519](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12519)) ([ea7f0ee](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/ea7f0ee812da2b4eae359ff95fc5cd2e8253ad25))
* **stories:** kaltura-player ambient story quick fix ([#12489](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12489)) ([74b7904](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/74b7904e7ab3bf562f181310ff2dc0e2e0777112))





# [2.52.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.51.0...@carbon/ibmdotcom-web-components@2.52.0) (2026-05-15)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.51.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.51.0-rc.0...@carbon/ibmdotcom-web-components@2.51.0) (2026-05-04)


### Bug Fixes

* **card-group:** add keyframe animation and a new part ([#12503](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12503)) ([ceee91d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/ceee91d61c0e1e78d426caa982f1ee8d11f6f295))
* **masthead-cart:** new filter for id-id URL ([#12496](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12496)) ([0e2e906](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/0e2e906e912087bc1f4587dc90fa2330d4b1dd8c))


### Features

* **card-group-item:** render override to add a new div with part after ([#12497](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12497)) ([e4fc9b9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/e4fc9b94267a3a2186f7c26f17e615b7d93da5ea))





# [2.51.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.50.0...@carbon/ibmdotcom-web-components@2.51.0-rc.0) (2026-04-20)


### Features

* **lightbox-video-player:** add CTA render method ([#12488](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12488)) ([6c66b14](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/6c66b1436105e59f118d3e4752d79c301482bfff))





# [2.50.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.50.0-rc.0...@carbon/ibmdotcom-web-components@2.50.0) (2026-04-10)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.50.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.49.0...@carbon/ibmdotcom-web-components@2.50.0-rc.0) (2026-04-10)


### Bug Fixes

* **deps:** update dependency @carbon/motion to v11.43.0 ([#12447](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12447)) ([8989767](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8989767f3bf75a982ccd9cc759e6f6536af5cc43))
* **deps:** update dependency @carbon/type to v11.56.0 ([#12448](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12448)) ([a81b2cb](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a81b2cb6b87cbade8f0039af291545f12b84b30d))


### Features

* **lightbox-media-player | background-media:** update to use kaltura player v7 ([#12475](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12475)) ([58a6340](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/58a6340db03813f29813053600a67474bf6b2fb8))





# [2.49.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.48.0...@carbon/ibmdotcom-web-components@2.49.0) (2026-04-01)


### Bug Fixes

* **masthead-cart:** better way to handle carts URL ([#12462](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12462)) ([261767a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/261767a9406902c5eb5eecb749b6eede13014fbf))
* **video-modal:** incorrect video duration display ([#12461](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12461)) ([11bd64b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/11bd64bf99e5c5072a0460512babcf7be1aeb46d))


### Features

* **light-box-media-viewer:** cta slot ([#12464](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12464)) ([5ab8d7c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/5ab8d7cf737e76b99708c202ccedda9c182f94ef))





# [2.48.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.47.0...@carbon/ibmdotcom-web-components@2.48.0) (2026-03-26)


### Bug Fixes

* **shopping-cart:** new release try ([#12458](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12458)) ([233a47c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/233a47c9af8f210607df7d8bf67a414387cd62b3))





# [2.47.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.46.0...@carbon/ibmdotcom-web-components@2.47.0) (2026-03-26)


### Bug Fixes

* **shopping-cart:** display issue with new handleURL ([#12456](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12456)) ([2c39c33](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/2c39c338608c0d984464e8c41a82bd3d18c339f3))





# [2.46.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.45.0...@carbon/ibmdotcom-web-components@2.46.0) (2026-03-17)


### Reverts

* Revert "feat(masthead): handle cart url exeptions (#12428)" ([bca8a24](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/bca8a2490c8484ec20b6bb5d23bd161b1a6039ac)), closes [#12428](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12428)
* Revert "fix(masthead-cart): refactor url handler (#12442)" ([6c3b016](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/6c3b016c1c599c898714ff2a38ae3440f1aacdb2)), closes [#12442](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12442)





# [2.45.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.44.0...@carbon/ibmdotcom-web-components@2.45.0) (2026-03-13)


### Bug Fixes

* **masthead-cart:** refactor url handler ([#12442](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12442)) ([1e2d541](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/1e2d541d2fd09edd0ad7aaf7000ae12d2475a8e3))





# [2.44.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.43.0...@carbon/ibmdotcom-web-components@2.44.0) (2026-03-12)


### Bug Fixes

* **deps:** update dependency @carbon/layout to v11.49.0 ([#12423](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12423)) ([3267b3d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/3267b3d76765366e65fabf56aa01592d3c80969c))





# [2.43.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.42.0...@carbon/ibmdotcom-web-components@2.43.0) (2026-03-03)


### Features

* **masthead:** handle cart url exeptions ([#12428](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12428)) ([3908cb7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/3908cb7740fdd5512ec1a2dbcc723aa56bf0904b))





# [2.42.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.41.0...@carbon/ibmdotcom-web-components@2.42.0) (2026-02-13)


### Bug Fixes

* **deps:** update dependency @carbon/layout to v11.47.0 ([#12408](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12408)) ([9a45bcb](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/9a45bcb1092fccd9afee73279b46ebefedeb6264))
* **deps:** update dependency @carbon/type to v11.53.0 ([#12413](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12413)) ([a8f8c5e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a8f8c5ee5e8884c23ee7cc7f7390efb5742419e4))





# [2.41.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.40.0...@carbon/ibmdotcom-web-components@2.41.0) (2026-02-03)


### Bug Fixes

* **card:** add default thumbnail image to card ([#12402](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12402)) ([a9866e4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a9866e4811635adf28af14ca933642f3d936c1a5))
* **deps:** update dependency @carbon/motion to v11.40.0 ([#12409](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12409)) ([b1435ab](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b1435ab904557c8de8c29bfc3dad0c3a71e2cca5))
* **deps:** update dependency @carbon/type to v11.52.0 ([#12400](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12400)) ([b406b02](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b406b02f0bb724cc933bce4a01c975575210a4dd))





# [2.40.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.39.0...@carbon/ibmdotcom-web-components@2.40.0) (2026-01-20)


### Bug Fixes

* **deps:** update dependency @carbon/layout to v11.45.0 ([#12387](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12387)) ([0363cef](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/0363cef8c9f52786d6fce019bf29dfbdb00f3af2))
* **deps:** update dependency @carbon/layout to v11.46.0 ([#12395](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12395)) ([c499d79](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/c499d790bdfea6a2838b664453b905315a2a703d))
* **deps:** update dependency @carbon/motion to v11.39.0 ([#12388](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12388)) ([e679890](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/e679890afb4cb3ef5fee9d8d517d8ed0a36d21e4))
* **deps:** update dependency @carbon/type to v11.51.0 ([#12389](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12389)) ([8ca362d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8ca362dc6ef83965004ced0c3ac68d6ce4b5aaf8))
* **masthead:** Add aria labels to listbox and language selector ([#12390](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12390)) ([873574f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/873574fc285faeb0395cfb372ee1ee9c45d7dba3))


### Features

* **masthead:** custom contact module typing ([#12391](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12391)) ([d27aa60](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/d27aa605b897058ee58481ea376407341212537f))





# [2.39.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.38.0...@carbon/ibmdotcom-web-components@2.39.0) (2025-12-30)


### Bug Fixes

* **deps:** update dependency @carbon/motion to v11.38.0 ([#12362](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12362)) ([835067f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/835067fbdec009f3d5b8968c2640ffe979084e78))
* **deps:** update dependency @carbon/type to v11.50.0 ([#12369](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12369)) ([303972f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/303972fdbc0f0af0b71777fca157a31c90f760e4))
* **video-player:** add getter method to is playing prop ([#12379](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12379)) ([091d5cc](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/091d5cc4d3a2728950d4c049c03f6d8d6d8adb5c))





# [2.38.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.37.0...@carbon/ibmdotcom-web-components@2.38.0) (2025-12-04)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.37.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.36.0...@carbon/ibmdotcom-web-components@2.37.0) (2025-11-27)


### Bug Fixes

* **masthead-menu-button:** tweak hide condition to fix button hiding … ([#12347](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12347)) ([0e2f68d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/0e2f68d11da6a7b8f6f247ccfd7a4a5d8fc42dde))





# [2.36.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.35.0...@carbon/ibmdotcom-web-components@2.36.0) (2025-11-12)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.35.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.35.0-rc.0...@carbon/ibmdotcom-web-components@2.35.0) (2025-10-31)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.35.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.34.0...@carbon/ibmdotcom-web-components@2.35.0-rc.0) (2025-10-30)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.34.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.33.0...@carbon/ibmdotcom-web-components@2.34.0) (2025-10-17)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.33.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.32.1...@carbon/ibmdotcom-web-components@2.33.0) (2025-10-01)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





## [2.32.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.32.0...@carbon/ibmdotcom-web-components@2.32.1) (2025-09-22)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.32.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.31.0...@carbon/ibmdotcom-web-components@2.32.0) (2025-09-18)


### Features

* **telemetry:** add wc scope ([#12303](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12303)) ([7d1522f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/7d1522f26ca5505edeafd8e9b222249f6deff7f1))





# [2.31.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.30.0...@carbon/ibmdotcom-web-components@2.31.0) (2025-09-04)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.30.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.29.0...@carbon/ibmdotcom-web-components@2.30.0) (2025-08-22)


### Bug Fixes

* **card:** fixing footer CTA for CM ([bca35cb](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/bca35cb6025e3ebd3a28660b276ca7e76404e6c5))





# [2.29.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.28.0...@carbon/ibmdotcom-web-components@2.29.0) (2025-08-07)


### Bug Fixes

* **card:** parent-href preventing CM variation from working ([#12297](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12297)) ([5d2bf0e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/5d2bf0e23e462308b037195df4aeb4ce87af9d5e))





# [2.28.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.27.0...@carbon/ibmdotcom-web-components@2.28.0) (2025-07-25)


### Bug Fixes

* **button-group:** remove element selector restrictions ([#12291](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12291)) ([7206b39](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/7206b39887586b403a7ebe7d23055cbe6fe9928f))
* **callout-quote:** card appearance not correct in mobile ([#12294](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12294)) ([927305d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/927305dfa79b181707efd61d4f192470fee75ea8))





# [2.27.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.27.0-rc.0...@carbon/ibmdotcom-web-components@2.27.0) (2025-06-27)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.27.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.26.1-rc.0...@carbon/ibmdotcom-web-components@2.27.0-rc.0) (2025-06-27)


### Bug Fixes

* **card:** fix simple narrative size ([#12288](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12288)) ([05c7f44](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/05c7f443c8964fc4c2cb1795e3d6cfb20f3e1f3c))
* **content-block-simple:** adjust card alignment ([#12287](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12287)) ([e807029](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/e8070292b6dce0d5daf4e882f41e3d17902395dc))


### Reverts

* Revert "Notice & Choice served annually once marketing permission is … (#12283) ([3b23f8c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/3b23f8c9d8f3e61dbcdcea3b04b18bc007d63682)), closes [#12283](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12283)





## [2.26.1-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.26.0...@carbon/ibmdotcom-web-components@2.26.1-rc.0) (2025-06-24)


### Bug Fixes

* **carousel:** fix carousel rtl gap calc ([e899eea](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/e899eea6d249b32b000e2ef00ebdfcee12f614d1))





# [2.26.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.26.0-rc.0...@carbon/ibmdotcom-web-components@2.26.0) (2025-06-13)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.26.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.25.0...@carbon/ibmdotcom-web-components@2.26.0-rc.0) (2025-06-13)


### Bug Fixes

* **careousel:** rtl focus fix ([#12276](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12276)) ([c8e0a67](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/c8e0a678df94a9623118131e923e3264bcb4a7a5))


### Features

* **callout-quote:** new appearances enabled card and bubble ([#12278](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12278)) ([9e5fade](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/9e5fade5a6e60da1bef1693d7651d13d60320215))
* **leadspace-heading:** wrap content on h1 tag ([#12281](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12281)) ([74f405a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/74f405a1764d6b3b7c24f3aeaefc10b1dbeb86ff))





# [2.25.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.24.0...@carbon/ibmdotcom-web-components@2.25.0) (2025-05-29)


### Bug Fixes

* **background-media:** gradient rtl display issue ([#12274](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12274)) ([b28a819](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b28a819ecfb60b769e651e61f8d853f51a2cce6f))
* **video-player-container:** enabling the usage of custom title override ([#12275](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12275)) ([c30096b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/c30096b43e919246195ae61bf58cfb6ac87a31e9))





# [2.24.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.23.0...@carbon/ibmdotcom-web-components@2.24.0) (2025-05-15)


### Bug Fixes

* **cont-block-cards:** enhancing the logic condition for the card group ([#12271](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12271)) ([cdb4994](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/cdb49948978ab1e17d0151fe5ecf94fac7d2a7f8))
* **left-nav:** fix menu closing on iOS devices ([#12264](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12264)) ([fafbe04](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/fafbe04c6be66c45381d6e880f86e63c76fd01d5))
* **table-of-contents:** ignore input and select tag names ([#12266](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12266)) ([20564fb](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/20564fbcd82fe52eb2ec0495b3209ad74c4b75a8))


### Features

* **video-player:** adding player icon shadow part ([#12268](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12268)) ([fda8c26](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/fda8c26980bd4f6f9761ac9460292c492bede32d))
* **video-player:** adding shadow-part for video-container ([#12265](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12265)) ([e766253](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/e7662532e7ede569edcbec0cb8fb70b92288012f))





# [2.23.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.22.0...@carbon/ibmdotcom-web-components@2.23.0) (2025-05-07)


### Bug Fixes

* **callout-quote:** enabling bubble quote variation ([#12258](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12258)) ([c9201b9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/c9201b907272ad336709dce3472417b726643bcd))
* **card-group:** incorrect mobile gutters for FW layout pages in AEM ([#12256](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12256)) ([bc92e4a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/bc92e4a192707f0c99a0e17990ca49962b361a6e))


### Features

* **cta-section:** optimize for mobile ([#12259](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12259)) ([b02e72e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b02e72e15bf732ee47e50dbc62019f951aa5fde9))





# [2.22.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.21.0...@carbon/ibmdotcom-web-components@2.22.0) (2025-04-16)


### Bug Fixes

* **carousel:** gesture-duration-mobile ([#12247](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12247)) ([346310d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/346310d5b0651be6f7d2b45e15f568a8cd607710))


### Features

* **content-item-row-media:** optimize component for mobile ([#12220](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12220)) ([b77d80b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b77d80b5a6efb0f051d5587d9a04b364062c19aa))





# [2.21.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.20.0...@carbon/ibmdotcom-web-components@2.21.0) (2025-04-07)


### Bug Fixes

* **masthead-menu-button:** hide hamburger button when no nav menu items are present ([#12242](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12242)) ([90fb92b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/90fb92bbee414ce9ee16ed66d0f786d4a0d5b1dd))





# [2.20.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.20.0-rc.1...@carbon/ibmdotcom-web-components@2.20.0) (2025-03-26)


### Bug Fixes

* **masthead:** enabling the icon and using the correct icon ([#12238](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12238)) ([adba500](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/adba500af9ee530569d8a630c7300b677ba97fb2))





# [2.20.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.20.0-rc.0...@carbon/ibmdotcom-web-components@2.20.0-rc.1) (2025-03-21)


### Bug Fixes

* **masthead:** globe icon logic fixed to display ([#12237](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12237)) ([6774a23](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/6774a2390b3fa74fe80ef1590ad32546a08d87ea))





# [2.20.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.19.0...@carbon/ibmdotcom-web-components@2.20.0-rc.0) (2025-03-18)


### Bug Fixes

* **masthead:** adding language selector at L0 ([#12234](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12234)) ([93bc243](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/93bc243d92c77113feb99618214df3231d8085ff))
* **table-of-contents:** fix false positives on error handling ([#12233](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12233)) ([40a41c7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/40a41c71e4885625e7c5fe521c1e3b2b92d28e86))





# [2.19.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.18.0...@carbon/ibmdotcom-web-components@2.19.0) (2025-03-14)


### Features

* **masthead:** adding shadow parts to svg arrow icons ([#12226](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12226)) ([f2046fb](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/f2046fba5930285f5d1ae4b5224fc073acad71ca))





# [2.18.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.17.1...@carbon/ibmdotcom-web-components@2.18.0) (2025-03-10)


### Bug Fixes

* **content-block-paragraph:** fixing the logic to hide the component … ([#12214](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12214)) ([dcf6bf2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/dcf6bf27eadbb22de4e24d6ebada3b5b0c3d690b))
* **masthead-l1:** fix unwanted item highlighting ([#12212](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12212)) ([2dcc5ed](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/2dcc5edd2f7d2fa680c6e74426860cb3b81269a3))
* **toc:** centering clicked tabs in mobile ([#12209](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12209)) ([4094a6f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/4094a6f16a3f00a3969299a63935a300bc29cfd9)), closes [#6635](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/6635)


### Features

* **card:** replicate v1 hover behavior ([#12218](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12218)) ([970b158](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/970b158cd53edf42a5374067df36c90382685256))





## [2.17.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.17.0...@carbon/ibmdotcom-web-components@2.17.1) (2025-02-20)


### Bug Fixes

* **content-block-paragraph:** fixing the logic to hide the component … ([#12214](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12214)) ([5dc83a3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/5dc83a33abbeb22f9c3f3b5605aaa999c687bff7))





# [2.17.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.17.0-rc.0...@carbon/ibmdotcom-web-components@2.17.0) (2025-02-07)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.17.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.16.3...@carbon/ibmdotcom-web-components@2.17.0-rc.0) (2025-02-07)


### Bug Fixes

* **carousel:** Fix gap calculation ([#12179](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12179)) ([cedc806](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/cedc806d602421e772d1d5979ad33611e474aa40))
* **deps:** update dependency @carbon/motion to v11.24.0 ([#12194](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12194)) ([d6ffd24](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/d6ffd248c616eeb6386b24facc950f27d7ce8563))


### Features

* **carousel:** hide controls when no content overflow ([#12197](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12197)) ([1f92dae](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/1f92dae1ee79860ddc1b0262efa8713e2cafacc8))
* **content-block:** paragraph collapse if no text ([#12198](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12198)) ([004f551](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/004f551093a1c66f67d10cc3a76fee2cd69174cf))
* **feature-section:** adding media alignment ([#12195](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12195)) ([e097f2d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/e097f2dbf37146b65c83bdddefb13bb1f336e2c0))


### Reverts

* Revert "chore: bump version number" ([d79fcad](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/d79fcadf969a5b6b0f07ab400a07eba224b1549d))





## [2.16.3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.16.2...@carbon/ibmdotcom-web-components@2.16.3) (2025-01-17)


### Bug Fixes

* ci-check errors ([#12181](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12181)) ([44cead5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/44cead5e44e75d87e3727ff54552ac19ca4d2b8c))
* **leadspace:** wrong gradient display when in RLT mode ([#12180](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12180)) ([bd22077](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/bd2207712cf1ebe09880d8cf49732fe574487a74))


### Features

* **video-player:** migrate caem-video-player features ([#12113](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12113)) ([cb49cbc](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/cb49cbcdf2683259bc5007286bd3dd86b0668c8a))





## [2.16.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.16.1...@carbon/ibmdotcom-web-components@2.16.2) (2024-12-18)


### Bug Fixes

* **card-group:** subgrid fixes ([#12174](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12174)) ([658b50a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/658b50a592270b795e90804f6515552e652b7780))
* **card:** allow copy other than <p> tags ([#12172](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12172)) ([856dc23](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/856dc2368619e8af9cddc4e488933db919f18337))
* **cta:** cause ctas to only respond to relevant video events ([#12169](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12169)) ([2720e55](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/2720e5567aabcd4406e6ae0980188d69bbbb85a4))
* **video:** remove [@state](https://github.com/state) declaration for function _embedMedia ([#12168](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12168)) ([62fcdba](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/62fcdba555bec64184c2135cc48cd2a9aefcfda8))





## [2.16.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.16.0...@carbon/ibmdotcom-web-components@2.16.1) (2024-12-12)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.16.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.16.0-rc.3...@carbon/ibmdotcom-web-components@2.16.0) (2024-12-12)


### Bug Fixes

* **background-media:** avoid potential VPC setup race ([#12158](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12158)) ([55224e3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/55224e3c99120845d1e07d573f5759c007b563cb))
* **card:** pictogram related style adjustments ([#12155](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12155)) ([3e7bcc9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/3e7bcc980c3a9cc1e1dde230610bbd57bf1f4f60))





# [2.16.0-rc.3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.16.0-rc.2...@carbon/ibmdotcom-web-components@2.16.0-rc.3) (2024-12-07)


### Bug Fixes

* **button:** fix disable state of the button ([#12151](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12151)) ([32a8214](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/32a8214c59bd72c031165460a509f0291f20a75f))
* **link-list:** v2 style regressions ([#12125](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12125)) ([b400091](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b4000916f8743c6fcb9c3b7f8042d0fd93e55ed8))
* **notice-choice:** switch attribute to snake case ([#12147](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12147)) ([ea9594e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/ea9594ed9dffec69161c98e2522591f7d92bb39e))


### Features

* **video-player:** enable autoplay & load as muted ([#12150](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12150)) ([a68e9ba](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a68e9ba3e78deced9ff0fd1d9553741de8a56136))





# [2.16.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.16.0-rc.1...@carbon/ibmdotcom-web-components@2.16.0-rc.2) (2024-12-05)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.16.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.16.0-rc.0...@carbon/ibmdotcom-web-components@2.16.0-rc.1) (2024-11-29)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.16.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.15.1...@carbon/ibmdotcom-web-components@2.16.0-rc.0) (2024-11-25)


### Bug Fixes

* **build:** update package import paths with .js ext ([#12110](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12110)) ([1c28902](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/1c289020dbf3a76352576a3ebed6be97f124102c)), closes [#12109](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12109)
* **locale-search:** fix class fields error for inputTimeout ([#12112](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12112)) ([ec54fbe](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/ec54fbe1ef16cd9941e3ed1ccf67cfa8f2268008)), closes [#12087](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12087) [#12088](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12088)
* **masthead-l1:** set default active item based on host & pathname ([#12106](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12106)) ([37166c0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/37166c0f4cab125e274a7b3046a5d04e4c859c50))
* **megamenu-tab:** change default value override method ([#12088](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12088)) ([5eb3f7f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/5eb3f7f39ba9e4b9479ae9ea5e621a2f5f2ffebb)), closes [#12087](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12087)
* **tile:** add a knob to have deterministic random in label and headline ([#12107](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12107)) ([eeaad62](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/eeaad6274e6e1c2d79f2f2900e78213a5d1469d8))
* **tile:** avoid deprecated c4d-tag-group ([#12115](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12115)) ([4c3b9d0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/4c3b9d0b1c579a08ce7865dc8c5b7ca60f79a8ac))


### Features

* **countdown:** add components ([#12099](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12099)) ([27bf4a3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/27bf4a3322d833a1430b2518c28b218084254798))
* **promo-banner:** add components ([#12100](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12100)) ([417143c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/417143c26cc42162027874bfffb269d850c7f7d5))
* **star-rating:** new component ([#12102](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12102)) ([dfb0605](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/dfb06051bb2323a52da96ade6bc0ff3ea66d187a))
* **tile, tile-group:** add components ([#12091](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12091)) ([f728f30](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/f728f30939e5c626867b1653f8be7b137f91f798))





## [2.15.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.15.0...@carbon/ibmdotcom-web-components@2.15.1) (2024-11-13)


### Bug Fixes

* **structured-list, pricing-table:** correct coloration, spacing & alignment ([#12101](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12101)) ([b398375](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b3983758e266181070ee5de3c0f3b09dfb586c3b))





# [2.15.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.15.0-rc.0...@carbon/ibmdotcom-web-components@2.15.0) (2024-11-05)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.15.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.14.0...@carbon/ibmdotcom-web-components@2.15.0-rc.0) (2024-11-05)


### Bug Fixes

* **cta:** prevent an infinate loop of fetching video details ([#12084](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12084)) ([9964cf1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/9964cf1130ea56d4ef1fcb9cc57526b953860a60))
* **deps:** update dependency @carbon/layout to v11.27.0 ([#12073](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12073)) ([321a1e2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/321a1e25b6be654cd096fc8c2b9b0980effff669))





# [2.14.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.14.0-rc.2...@carbon/ibmdotcom-web-components@2.14.0) (2024-10-25)


### Bug Fixes

* **conten-group-heading:** render h3 tag to light DOM ([#12074](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12074)) ([cf153d0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/cf153d0556404b60bf9876348f52c1ee05725360))
* **content-block-simple:** update footer spacing ([#12083](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12083)) ([e221b3c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/e221b3cb505773640ce7e5f4da805e5ff4cede10))
* **feature-card:** fix feature card broken styles and refactor ([#12082](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12082)) ([465a022](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/465a02296ad54b5c49b3e6a6620a8cc7c6433990))





# [2.14.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.14.0-rc.1...@carbon/ibmdotcom-web-components@2.14.0-rc.2) (2024-10-21)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.14.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.14.0-rc.0...@carbon/ibmdotcom-web-components@2.14.0-rc.1) (2024-10-21)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.14.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.13.1...@carbon/ibmdotcom-web-components@2.14.0-rc.0) (2024-10-15)


### Bug Fixes

* **card:** arrow direction on RTL ([#12068](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12068)) ([48268fb](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/48268fb975d19509c6442f13c8069c3cc88867f5))
* **card:** component renders multiple headings ([#12030](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12030)) ([e715924](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/e715924889be0a360e65d648fb58c10f81a48b5e)), closes [#12000](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12000)
* **legal-nav:** fix adjunct links not showing ([#12064](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12064)) ([f017f01](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/f017f012149dee5e8e5944dccfea697c922f99b7)), closes [#12037](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12037)
* **masthead:** hide scroller buttons when there are no menuItems ([#12059](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12059)) ([1760d41](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/1760d419d54a1fc07e08a46bb2b3e59a80f704e2))


### Features

* **card:** fix video cta data ([#12069](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12069)) ([ea8ea2d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/ea8ea2d78302ac58a4d9b152f6458f85c3ae2104))





## [2.13.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.13.1-rc.0...@carbon/ibmdotcom-web-components@2.13.1) (2024-09-18)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





## [2.13.1-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.13.0...@carbon/ibmdotcom-web-components@2.13.1-rc.0) (2024-09-18)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.13.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.13.0-rc.0...@carbon/ibmdotcom-web-components@2.13.0) (2024-09-16)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.13.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.12.0...@carbon/ibmdotcom-web-components@2.13.0-rc.0) (2024-09-16)


### Bug Fixes

* **callout-quote:** non-latin typefaces do not support serif ([#11991](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11991)) ([f2a7155](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/f2a71551319c98f91b31f458a519d52a56dbbd8e))
* **deps:** update dependency @carbon/layout to v11.25.0 ([#12007](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12007)) ([4c7254f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/4c7254ff5aa8efaf76afaff7d050f0bffdc6de33))
* **masthead:** support proper icon direction in RTL languages ([#12032](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/12032)) ([d42b86a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/d42b86aa969dfcde122be181e157a9c70f322a58))





# [2.12.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.12.0-rc.1...@carbon/ibmdotcom-web-components@2.12.0) (2024-09-03)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.12.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.12.0-rc.0...@carbon/ibmdotcom-web-components@2.12.0-rc.1) (2024-09-03)


### Features

* **card:** add subcomponents shadow parts ([#11997](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11997)) ([efd033f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/efd033ff82783df8d2ceef35c318289e4d54d9b7)), closes [#11992](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11992)





# [2.12.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.11.1...@carbon/ibmdotcom-web-components@2.12.0-rc.0) (2024-08-26)


### Bug Fixes

* **button-cta:** remove style overrides covered elsewhere ([#11966](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11966)) ([30afc55](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/30afc5568804912f95638f9fe214bdac217b202a)), closes [#11959](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11959)
* **masthead:** add-l1-link-target ([#11974](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11974)) ([8fd9c67](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8fd9c670aeb95697c8fff1ccedab8b3138e3d46c))


### Features

* **dotcom-components:** add shadowparts ([#11812](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11812)) ([b8983f2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b8983f2c98b8339cc5e678db5b9ac0d4e5508278)), closes [#11673](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11673)





## [2.11.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.11.1-rc.0...@carbon/ibmdotcom-web-components@2.11.1) (2024-07-30)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





## [2.11.1-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.11.0...@carbon/ibmdotcom-web-components@2.11.1-rc.0) (2024-07-25)


### Bug Fixes

* **build:** fix exports subpaths ([#11943](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11943)) ([2b75254](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/2b7525499a27a538291a05a1951f8bb00e9a180a))





# [2.11.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.11.0-rc.2...@carbon/ibmdotcom-web-components@2.11.0) (2024-07-23)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.11.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.11.0-rc.1...@carbon/ibmdotcom-web-components@2.11.0-rc.2) (2024-07-23)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.11.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.11.0-rc.0...@carbon/ibmdotcom-web-components@2.11.0-rc.1) (2024-07-19)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.11.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.10.0-rc.0...@carbon/ibmdotcom-web-components@2.11.0-rc.0) (2024-07-12)


### Bug Fixes

* **fonts:** set font path for plex fonts cdn ([#11916](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11916)) ([194f9c1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/194f9c1e3aa37f998e7f04573e9972421979292e))
* **left-nav:** fix focus trapping ([#11842](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11842)) ([5f824ec](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/5f824ecee9f2bb086bdebee41e2271faa7972cbe))
* **masthead:** prevent megamenus from overlaying global banner ([#11837](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11837)) ([9c3f32a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/9c3f32ad3b24c2ead9213d97c78c07389714213d)), closes [#11775](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11775)
* **package:** remove no longer needed wicg-inert package ([#11918](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11918)) ([8c16117](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8c161177225b5ea1e7728db4870d62baee89c36e)), closes [#11907](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11907)





# [2.10.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.9.0-rc.0...@carbon/ibmdotcom-web-components@2.10.0-rc.0) (2024-05-28)


### Bug Fixes

* **parent-visibility:** Make changes for v2 ([#11797](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11797)) ([b6911a8](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b6911a839210b121087c884288cdc6037e5f400f))





# [2.9.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.9.0-rc.0...@carbon/ibmdotcom-web-components@2.9.0) (2024-05-16)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.9.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.8.0...@carbon/ibmdotcom-web-components@2.9.0-rc.0) (2024-05-06)


### Bug Fixes

* **content-group:** cta spacing ([#11698](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11698)) ([eaa8d0c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/eaa8d0cec7941f33d263f5b12f98de3fe3ecac92))
* **search-with-typeahead:** correct RTL result strings ([#11693](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11693)) ([0db7ead](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/0db7ead702f05de0f502c13484dd169e31c7f9d9)), closes [#11342](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11342)


### Features

* instrument with telemetry JS scope ([#11747](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11747)) ([650739e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/650739e4d23677dd4891c781be20d76060170533))
* **rtl-arrow:** Fix arrows used for CTA's when in RTL ([#11736](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11736)) ([23f196f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/23f196fc95b6d23cb35d6ae8ea8c20a5dc199069)), closes [#11725](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11725)





# [2.8.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.8.0-rc.0...@carbon/ibmdotcom-web-components@2.8.0) (2024-04-23)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.8.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.7.0...@carbon/ibmdotcom-web-components@2.8.0-rc.0) (2024-04-17)


### Bug Fixes

* **content-block:** add story and fix issues ([#11658](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11658)) ([27e362d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/27e362d6c5b732c840f48811ce3395e990c6f00f)), closes [#11624](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11624)


### Features

* **search-with-typeahead/masthead:** support initial search term ([#11668](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11668)) ([78015dc](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/78015dc7a732249992dcc8cee9c8882cdc44fca6)), closes [#11617](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11617)
* **slug:** ai slug updates ([#11716](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11716)) ([e9fa12f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/e9fa12fd8cd3973aa7279a9d69582139937934d9))





# [2.7.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.7.0-rc.0...@carbon/ibmdotcom-web-components@2.7.0) (2024-04-09)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.7.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.6.0-rc.0...@carbon/ibmdotcom-web-components@2.7.0-rc.0) (2024-04-02)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.6.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.6.0-rc.0...@carbon/ibmdotcom-web-components@2.6.0) (2024-03-27)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.6.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.5.0...@carbon/ibmdotcom-web-components@2.6.0-rc.0) (2024-03-21)


### Bug Fixes

* **button-group:** extend button icon styles for button-group-item ([#11659](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11659)) ([67f9e59](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/67f9e5920a5bbb3a9580bde6cbc651dd8f09d29b))
* **cdn:** emit the CSS grid classes in a new artifact cssgrid.css ([#11626](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11626)) ([98afd6a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/98afd6a25015763508cca5fec6625db5acd38808))
* **deps:** update dependency @carbon/layout to v11.21.0 ([#11648](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11648)) ([1a9c559](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/1a9c5595a6bb1fa08b3333d7e519de891ae2f931))
* **deps:** update dependency @carbon/motion to v11.17.0 ([#11649](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11649)) ([903e04a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/903e04a602e7608142753472a8b6c50072969316))
* **table-of-contents:** react wrapper - update horizontal variation attribute name in ([#11657](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11657)) ([810b4f4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/810b4f4cedf70ab2729d0f4deebcc4b40d978905)), closes [#11535](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11535)
* **tabs-extended:** update authoring structure in stackblitz ([#11655](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11655)) ([4e74cad](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/4e74cadfc9a0be39a311113505e0158ad4b11fe4)), closes [#11654](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11654)


### Features

* **masthead:** support all CMaaS CTA types for L1 CTA ([#11597](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11597)) ([67a5746](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/67a574687cff5b0968c98bcbc1fe1ae1299d399e))





# [2.5.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.5.0-rc.1...@carbon/ibmdotcom-web-components@2.5.0) (2024-03-11)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.5.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.5.0-rc.0...@carbon/ibmdotcom-web-components@2.5.0-rc.1) (2024-03-07)


### Bug Fixes

* **rtl:** add wc storybook rtl cmd back in for testing ([#11618](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11618)) ([03f0f8d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/03f0f8d4993ed1d8a164df2eaea6f03466f5f1f3))





# [2.5.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.4.0...@carbon/ibmdotcom-web-components@2.5.0-rc.0) (2024-03-01)


### Bug Fixes

* **chat-button:** update to latest with no icon option ([#11577](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11577)) ([4106d3d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/4106d3d490a611ef99844fb6812b6790e5b678c3))
* **masthead:** ensure custom L0 nav items work ([#11547](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11547)) ([07a1223](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/07a122342bdf7752581f972fe3fb7be4e0739479))
* **masthead:** prevent megamenu tabs closing prematurely in Safari ([#11583](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11583)) ([dda144c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/dda144c0f4abd3da491de10bde75464616b7ed75)), closes [#11576](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11576)





# [2.4.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.4.0-rc.3...@carbon/ibmdotcom-web-components@2.4.0) (2024-02-26)



# 2.4.0-rc.4 (2024-02-23)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.4.0-rc.4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.4.0-rc.3...@carbon/ibmdotcom-web-components@2.4.0-rc.4) (2024-02-23)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.4.0-rc.3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.4.0-rc.2...@carbon/ibmdotcom-web-components@2.4.0-rc.3) (2024-02-22)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.4.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.4.0-rc.1...@carbon/ibmdotcom-web-components@2.4.0-rc.2) (2024-02-21)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.4.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.4.0-rc.0...@carbon/ibmdotcom-web-components@2.4.0-rc.1) (2024-02-20)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.4.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.3.0...@carbon/ibmdotcom-web-components@2.4.0-rc.0) (2024-02-19)


### Features

* **ai-skeleton:** new cwc experminetal ([#11544](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11544)) ([acb7535](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/acb7535b31ebef944c2988bd1af2b0e9b21e6d66)), closes [#11505](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11505)
* **chat-button:** experimental wc ([#11510](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11510)) ([a1560a5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a1560a5bda222e4931da16780d91b6005c05e4db)), closes [#11498](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11498)
* **modal:** ai updates ([#11533](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11533)) ([d60f94a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/d60f94a90cc0283b53beeb4941f168fdd06d10d4)), closes [#11500](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11500)





# [2.3.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.3.0-rc.1...@carbon/ibmdotcom-web-components@2.3.0) (2024-02-12)


### Bug Fixes

* **footer:** locale modal button now working ([#11529](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11529)) ([c062fbb](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/c062fbbea5f30113c1b38648242044a53a695440))





# [2.3.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.3.0-rc.0...@carbon/ibmdotcom-web-components@2.3.0-rc.1) (2024-02-09)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.3.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.2.0-rc.0...@carbon/ibmdotcom-web-components@2.3.0-rc.0) (2024-02-02)


### Bug Fixes

* **dotcom-shell:** accessibility issue with dotcom shell ([#11114](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11114)) ([10037b4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/10037b44d659445b27f03982898fad66c81a95c3)), closes [#9036](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9036)
* **footer:** title not showing in 672 breakpoint specifically ([#11396](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11396)) ([d960696](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/d960696dd6c095d9d493795b6739f2aa0bf7bcba))
* **masthead:** change container position to relative ([#11431](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11431)) ([40457e0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/40457e0526b8cbed7ccb5efa9e7d9ed50c991f9a))
* **masthead:** container should respect user's L0 data ([#11420](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11420)) ([cf2f60d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/cf2f60d76c9d78c43ca68eee977ba9da7a3fc6c0))
* **stackblitz:** fix and standardize masthead examples for v2 ([#11199](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11199)) ([c3ddeb8](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/c3ddeb8016b0259ce4f202cb2d99c16b6b5c2545))


### Features

* **masthead:** support Contact Module in L1 CTA ([#11403](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11403)) ([1a50f1a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/1a50f1a4442d936c4eaece140df404da13759d85))
* **tile:** slug ai updates ([#11484](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11484)) ([a4cc518](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a4cc518bf85cac970d22a01e72bd332b2ec5a179))





# [2.2.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.2.0-rc.1...@carbon/ibmdotcom-web-components@2.2.0) (2024-01-29)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.2.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.2.0-rc.0...@carbon/ibmdotcom-web-components@2.2.0-rc.1) (2024-01-26)


### Features

* **slug:** ai callout updates for 2.2.0 ([#11453](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11453)) ([8f0b9f6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8f0b9f609b4d98a148071937db7bcdb689bea514))





# [2.2.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.1.0-rc.0...@carbon/ibmdotcom-web-components@2.2.0-rc.0) (2024-01-19)



# 2.1.0 (2024-01-17)


### Bug Fixes

* **cta:** feature image duplication issue ([#11264](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11264)) ([978521a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/978521aab8c8c5fde232626c2d03c2018a304bc1))
* **search-with-typeahead:** make eventBeforeRedirect return consistent & useful data ([#11376](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11376)) ([9dafc32](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/9dafc32f44c1c7139977d826b6a37e0e2b0b1d11))


### Features

* **masthead:** spacing style regression fix and maintainability refactor ([#11252](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11252)) ([67cc49b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/67cc49b287eeb77d274c2c937ab99e3290960d38)), closes [#11251](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11251)





# [2.1.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.1.0-rc.0...@carbon/ibmdotcom-web-components@2.1.0) (2024-01-17)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.1.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.0.0...@carbon/ibmdotcom-web-components@2.1.0-rc.0) (2024-01-09)


### Bug Fixes

* **carousel:** carousel rtl fixes ([#11030](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11030)) ([5ea87bd](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/5ea87bd0b417b3f6148a174233e98602c1585da9))
* **stackblitz:** versions pointing to v2 ([#11277](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11277)) ([bd01c71](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/bd01c71ed1c691a75bff692e26b6797752bd8753))
* **tests:** fix unit test snapshots and misc fixes ([#11203](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11203)) ([766682c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/766682cb732c86950f2a345bdbd5ad871dd5d9c5))


### Features

* **card:** use link instead of button for pictogram card ([#11225](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11225)) ([5d531a2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/5d531a2ff8596fcb31fefe6f43ebb52cfddf6f8f)), closes [#10960](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10960) [#10960](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10960) [/css-tricks.com/block-links-the-search-for-a-perfect-solution/#aa-method-3](https://github.com//css-tricks.com/block-links-the-search-for-a-perfect-solution//issues/aa-method-3)
* **modal:** with slug ([#11247](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11247)) ([209142a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/209142a44187788965dd5b193f31491de8b12c0b)), closes [#11142](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11142)
* **video-player:** Improve usage as background media ([#11188](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11188)) ([375a57b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/375a57b0d9abef4539f891c3ebf5a882e7d52d0c))



# 1.53.0 (2023-11-15)


### Bug Fixes

* **content-group-pictograms:** screen reader issue fix ([#11099](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11099)) ([c42a71f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/c42a71faf8db29fe90f6e0115bb1d3bfb4ee5f40)), closes [#9655](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9655)
* **e2e:** fix harness for e2e integration tests ([#11106](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11106)) ([15673b0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/15673b0bc4dc568830ee2fd8328dee5dd6fe008a))



# 1.53.0-rc.2 (2023-11-06)


### Bug Fixes

* **link-with-icon:** remove property set-by-enum ([#11092](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11092)) ([885ed65](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/885ed656ff6f0dcf58ebcd684e0b6c6c8878d247))



# 1.53.0-rc.1 (2023-11-02)


### Bug Fixes

* **deps:** update dependency @carbon/layout to v10.37.2 ([#11076](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11076)) ([a641446](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a641446796354a9d405e9afd55922441466a10a6))
* **language-selector:** remove internal decorator ([#11069](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11069)) ([d61199d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/d61199d5c9e03671aa08f9a0b774f470900dfd0c)), closes [#10885](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10885)
* **masthead-a11y:** navigation role do not have unique labels ([#10881](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10881)) ([2c9d0ab](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/2c9d0ab2ea97e6cdce58c41a677714077196b480))
* **quote:** make quote-link-with-icon available in quote cdn bundle ([#11020](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11020)) ([8e6b754](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8e6b754ee49aaf8c4704ed6ff34da155a26a8f21))
* **storybook:** set dir attribute in storybook for rtl ([#11031](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11031)) ([b4f26f2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b4f26f2e6925e357ec2e219b756e4f47bf37fa36))
* **ui-shell:** a11y issue with side nav item ([#11044](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11044)) ([9eb94ea](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/9eb94ea097dcf9610a72900468008373cfec3bbe)), closes [#10918](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10918)
* **video-player:** move updateThumbnailUrl callback after updateComplete ([#11067](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11067)) ([b9445ec](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b9445eccfc896d261f310bba57a0aafe6b6c8dcd)), closes [#7914](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/7914) [/github.com/carbon-design-system/carbon-for-ibm-dotcom/blob/main/packages/web-components/src/components/video-player/video-player-composite.ts#L230-L234](https://github.com//github.com/carbon-design-system/carbon-for-ibm-dotcom/blob/main/packages/web-components/src/components/video-player/video-player-composite.ts/issues/L230-L234)


### Features

* **locale-modal:** only render modal when its called by user click ([#10892](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10892)) ([317d2be](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/317d2bee88f8a704a56a4e10492a936fd29bdfe4)), closes [#10657](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10657)



# 1.52.0-rc.2 (2023-10-12)


### Bug Fixes

* **callout-quote:** content off grid ([#10869](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10869)) ([3f94c14](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/3f94c14bbac86ce847b4cee3b7fc4d01d17a1601))
* **lightbox-media-viewer:** add cdn link ([#11005](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11005)) ([ef5e0de](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/ef5e0de95b17214233b3928f694e1662246600c4))



# 1.52.0-rc.1 (2023-10-04)



# 1.52.0-rc.0 (2023-10-03)


### Bug Fixes

* **carousel:** delay instantiation of IntersectionObserver ([#10971](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10971)) ([4dc0f91](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/4dc0f9129d5cc6033b562a1d682f5493555390b5)), closes [#10929](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10929)
* **masthead:** new property for custom nav links ([#10986](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10986)) ([b512715](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b512715e936f0d729646b434020f535588fe27ff)), closes [#10984](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10984)
* **notice-choice:** fixed onclick hidden values ([#10917](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10917)) ([#10956](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10956)) ([f316c10](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/f316c1090366fefc0832caf3f9510c3cf74486a9))
* **package:** update web components component exports ([#10955](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10955)) ([8b188bf](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8b188bfc150eb66772a3e0708974bff51eff8f77))
* **video-player-composite:** fix isPlaying boolean ([#10957](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10957)) ([78ee219](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/78ee2198042234cf1266676c8ba82d0b9b267327))



# 1.51.0 (2023-09-19)





# [2.0.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.0.0-rc.3...@carbon/ibmdotcom-web-components@2.0.0) (2023-12-11)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.0.0-rc.3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.0.0-rc.2...@carbon/ibmdotcom-web-components@2.0.0-rc.3) (2023-12-05)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.0.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.0.0-rc.1...@carbon/ibmdotcom-web-components@2.0.0-rc.2) (2023-11-30)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.0.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@2.0.0-rc.0...@carbon/ibmdotcom-web-components@2.0.0-rc.1) (2023-11-28)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [2.0.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.36.0-rc.0...@carbon/ibmdotcom-web-components@2.0.0-rc.0) (2023-11-20)


### Bug Fixes

* **card:** heading/copy spacing ([#11018](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11018)) ([97c1418](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/97c1418060baee3e65300b591d649825a97d151e))
* **carousel:** update v2 styles and fix broken video cards ([#11006](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11006)) ([e34be4c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/e34be4cf0d8499001191c1826b446bdef8431830))
* **components:** format ([b6f5ec0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b6f5ec0bae2f583daa6e61e9f0bdedc92bf8be6a))
* **dependencies:** core carbon updates ([8d9555b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8d9555bf1049938653ee405e27ca2a5fbf284cda))
* **footer:** adress comments ([7a80cae](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/7a80caec4235f9efaaa91047ce766f25dc46c630))
* **footer:** cleanup ([c3048ea](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/c3048ea07851c7693396681263c05eb23eb60155))
* **footer:** legal spacing/border ([6625117](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/66251179acdbbadfc08565c601e4b86ffa34972d))
* **footer:** locale click function ([7e2453e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/7e2453ee7e2dc55d7b635eadf8c470952dc917d6))
* **footer:** prefixes ([41103be](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/41103be9b69b0d435ea3c6b6db712dd54f44e74a))
* **footer:** try to use new locale changes ([000202b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/000202bc924d3934d1503a8065d15bacf24d2fbf))
* **in-page-banner:** updating codesandbox examples ([#11029](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11029)) ([0a79b0f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/0a79b0f8071b5cf67dd220235b8564641f0ddd01))
* **leadspace-block:** video ([bf3361e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/bf3361ebfa0fdaabb9b9ec849c5ffce6f63a52aa))
* **masthead:** left nav click out ([#10019](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10019)) ([6f2688f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/6f2688f75a3d3531fd11841604fdfe138ea51d47)), closes [#9951](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9951)
* **masthead:** left nav focuswrap ([#10171](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10171)) ([1a26cd6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/1a26cd67e4c88e5070c7943abe53c4501dba4b2d)), closes [#10026](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10026)
* **Masthead:** Search field does not display auto suggest results ([#10795](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10795)) ([db17bd9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/db17bd96947ee28049b7ca542bf6c7a274b63404)), closes [#10741](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10741)
* **prefix:** change styles prefix to `c4d` ([#10912](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10912)) ([7ffeabb](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/7ffeabbff4817591416f8c5de3281d84e089928c))
* **skip-to-content:** v2 storybook ([#10796](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10796)) ([acfd302](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/acfd302d5297cac990d8a1cff1e4c25c8bda8c49))
* **storybook:** react wrapper ([#10811](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10811)) ([ed604cd](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/ed604cdbcfffdadf0cc57106efa46dd0b60352f7))
* **styles:** update var interpolation causing warnings ([#11003](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11003)) ([1239c87](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/1239c8789e34fbfccfc054328c00768c8ce35908))
* **tabs-extended:** deprecate orientation prop ([#10762](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10762)) ([3d67309](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/3d673090e87c9e6d55f1ab6054c97c550855cbca))
* **web-component:** storybook grid ([#10801](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10801)) ([b94a2a9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b94a2a955fa79e4a13c01e5f91793c7bde0d620d))


### Features

* **background-media:** move styles to styles package ([fbda54d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/fbda54d5415ce249d0f3c8f722cf0023909ef433))
* **button-group:** update to v2 ([#10904](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10904)) ([0d510cd](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/0d510cdf190b631612dc5ec62687644f3da04549))
* **callout-with-media:** v2 styles updates ([#10939](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10939)) ([facbd3e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/facbd3ead8cab338a0c2ded61e3039becbab6e0e))
* **callout:** update quote and media with new tokens ([#10895](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10895)) ([813474d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/813474d02f43b3cffa1a7c976a8c4afbc4147a8e))
* **card - pictogram:** card pictogram v2 style changes ([#10930](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10930)) ([90ee979](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/90ee979d87236468ba94cd721303e4730fd47392))
* **card-group/card-section-offset:** v2 updates ([#11043](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11043)) ([45a8eb4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/45a8eb4ac1d76c66bed93280b9cddb98041b4ed5))
* **card-in-card:** v2 updates ([#10996](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10996)) ([a98e2f7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a98e2f7bb4f0fdf44080af50828c864bff0309d5))
* **card-link:** update v2 ([#10953](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10953)) ([4d1ee6e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/4d1ee6e55e90e1ae842022548450c4d063476e3b))
* **card-static:** update v2 styles ([#10944](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10944)) ([de094c0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/de094c0914c07af2038e0c248d208546283ed58e))
* **card:** v2 card style updates ([#10903](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10903)) ([cd84259](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/cd8425991d16f1598af8a4eb6f84669d1bc82d28))
* **content-block:** make content-block an internal component ([#11019](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11019)) ([33dc7a3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/33dc7a36ff05a6ac43fe9e13c44ff46d088de8cf))
* **content-group:** v2 style updates ([#11007](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11007)) ([94e9d94](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/94e9d9441283bef64c8a39dca058e67e6bf97bef))
* **content-item-row:** v2 ([#11004](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11004)) ([010c8eb](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/010c8eb6a765498838243ba615217dd1feb42dee))
* **content-item:** v2 updates ([#11068](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11068)) ([0ddc051](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/0ddc05108b270b9a8dffb027ec2d6d639bb5fa38))
* **cta:** deprecate cta and migrate features to base components ([#10873](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10873)) ([f3417e2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/f3417e2e24e9f0d3bac5bbbafc2c5d189ff2555b))
* **dotcom-shell:** update to v2 ([#11082](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11082)) ([9c97fcf](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/9c97fcf6265f5317ea12e28e9f09bf5e9c436405))
* **dropdown/combo-box:** syncing dropdown and combo-box to v11 ([#10343](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10343)) ([352298a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/352298a5bc0ab871ca45b539bfadac17a880d298))
* **expressive-modal/lightbox-media-viewer:** update expressive modal v2 ([#11052](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11052)) ([f608eae](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/f608eaecc656f3ce684d28ab144fc68ca3356d5f))
* **feature-card:** enable color scheme selection ([#10744](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10744)) ([c7e5a1f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/c7e5a1f1b95a9fc9e497c08fced92ab9d948d443))
* **feature-section:** update to v2 ([#10959](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10959)) ([2517dab](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/2517dabc7f2d04dba86f31a57c98620fc73ba1a1))
* **filter-panel:** v2 updates ([#10974](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10974)) ([098c67c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/098c67c868f2e28c1f284c0ae681aac6d8de3b2d))
* **footer:** v2 footer styles ([#10938](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10938)) ([5519067](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/55190674318a227639c80d7cf2bf7b1a7b170c37))
* **footer:** v2 layout updates ([4802032](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/480203264bcb0a3c2e8ccc4afbfa07b0679c2f26))
* **global-banner:** v2 ([#10997](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10997)) ([97fda38](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/97fda38cf57bf02a9687ca6ecc1d0642c79304f8))
* **image:** v2 updates ([#10810](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10810)) ([7627a86](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/7627a86b1d5eef7a5365351e698ec65d9650ecc7))
* **in-page-banner:** rename content-group-banner to in-page-banner ([#10999](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10999)) ([5d178cf](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/5d178cfe91ae51cd56bb4c8702f7315be90c4fe1))
* **leadspace-block:** v2 update ([#11027](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11027)) ([585ec03](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/585ec0314e3a861adb535db0859e411a1ee91760))
* **leadspace-with-search:** update to v2 ([#10961](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10961)) ([c0031ee](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/c0031ee462fe5b2f84ef19641412b938d28c34e3))
* **leadspace:** updating to v2 ([#10946](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10946)) ([a9d12b2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a9d12b2815783137a400665a2fc33f9e657925f2))
* **leaving-ibm:** v2 style updates ([#10941](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10941)) ([6e5aef5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/6e5aef52b698bde911300b020e3ae8d2e75eed15))
* **link-list:** upgrade to v2 styles ([#11008](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11008)) ([be4c9b2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/be4c9b249d0614a94ba592105825afbb4e9f3a49))
* **link-with-icon:** upgrade v2 styles ([#11009](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11009)) ([f45a4fe](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/f45a4fe8398a12c3771e970ed13ee149f91d6d38))
* **locale-modal:** v2 locale modal styles ([#10951](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10951)) ([f3fb8b8](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/f3fb8b8ea60f15b80d04e21da8fb64aef68ea98b))
* **masthead-v2:** integrate alpha branch ([#10952](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10952)) ([d3374d1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/d3374d10728884caac00eaa16b32c741ecbf09f0))
* **modal:** sync with @carbon/react v11 ([#10397](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10397)) ([0535990](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/0535990458f17a4ed6143796a9600ebf40f98050))
* **multi-select:** @carbon/react v11 sync ([#10412](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10412)) ([392743e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/392743e2c6a679c24e4ca4a24cdde9914e81e193))
* **notice-choice:** move component in sb to under new folder ([#10931](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10931)) ([3a45bed](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/3a45beda2308af9a4b21d9cc057227bd1fc7e3ca))
* **package:** update packages to Carbon v11 ([#10779](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10779)) ([1c88604](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/1c88604ba0129a308c978ddf0ec7a73abebe8a67))
* **quote:** remove color-scheme ([#11120](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11120)) ([c4ebf0a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/c4ebf0a501775fc0c7e44a9502af8d65d93a46ff))
* **scroll-animations:** v2 updates ([#11054](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11054)) ([d74cdc5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/d74cdc5f8ce7f482503fd22202ab4faf831eaddb))
* **search-with-typeahead:** v2 styles for search-with-typeahead ([#10893](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10893)) ([259e220](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/259e2208d6985c6b46b8ff471bf4ac8ef6093b79))
* **search:** sync with carbon react ([#10337](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10337)) ([eafe9f7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/eafe9f7855c4f1f8170180a8666751f5034d6027))
* **select:** sync with @carbon/react ([#10284](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10284)) ([88e2782](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/88e278280fed19bc4a6a013edf6067dafb106149))
* **tabs-extended:** update to v11 styles and deprecate `vertical` variant ([#11086](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11086)) ([6caf5e7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/6caf5e748b21ed7bf81e19c6d00be26ac706458e))
* **tag-link/group:** v2 style updates ([#11039](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11039)) ([80dd23a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/80dd23a77757d08a1600f05cf9f01b2dedc67481))
* **text-input:** text-input @carbon/react v11 sync ([#10308](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10308)) ([2d4f01f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/2d4f01fdea62b909b1d7663103aa8e35f62d7cf2))
* **toc:** v2 updates ([#10932](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10932)) ([ba12f0e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/ba12f0e8231e0ad7850d05979afc25bde96dfb20))
* upgrade to Carbon 11 ([#10196](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10196)) ([2976ac5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/2976ac51d8db5953f56464c24b49b5e73a3073c3)), closes [#9948](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9948)
* **video-player:** update video player v2 ([#10934](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10934)) ([6154221](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/61542213cbe744e96d06149553e0fa4ca4b62f05))





# [1.38.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.38.0-rc.2...@carbon/ibmdotcom-web-components@1.38.0) (2023-11-15)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.38.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.38.0-rc.1...@carbon/ibmdotcom-web-components@1.38.0-rc.2) (2023-11-06)


### Bug Fixes

* **link-with-icon:** remove property set-by-enum ([#11092](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11092)) ([885ed65](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/885ed656ff6f0dcf58ebcd684e0b6c6c8878d247))





# [1.38.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.37.0-rc.2...@carbon/ibmdotcom-web-components@1.38.0-rc.1) (2023-11-02)


### Bug Fixes

* **callout-quote:** content off grid ([#10869](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10869)) ([3f94c14](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/3f94c14bbac86ce847b4cee3b7fc4d01d17a1601))
* **deps:** update dependency @carbon/layout to v10.37.2 ([#11076](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11076)) ([a641446](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a641446796354a9d405e9afd55922441466a10a6))
* **language-selector:** remove internal decorator ([#11069](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11069)) ([d61199d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/d61199d5c9e03671aa08f9a0b774f470900dfd0c)), closes [#10885](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10885)
* **lightbox-media-viewer:** add cdn link ([#11005](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11005)) ([ef5e0de](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/ef5e0de95b17214233b3928f694e1662246600c4))
* **masthead-a11y:** navigation role do not have unique labels ([#10881](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10881)) ([2c9d0ab](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/2c9d0ab2ea97e6cdce58c41a677714077196b480))
* **quote:** make quote-link-with-icon available in quote cdn bundle ([#11020](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11020)) ([8e6b754](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8e6b754ee49aaf8c4704ed6ff34da155a26a8f21))
* **ui-shell:** a11y issue with side nav item ([#11044](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11044)) ([9eb94ea](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/9eb94ea097dcf9610a72900468008373cfec3bbe)), closes [#10918](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10918)
* **video-player:** move updateThumbnailUrl callback after updateComplete ([#11067](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11067)) ([b9445ec](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b9445eccfc896d261f310bba57a0aafe6b6c8dcd)), closes [#7914](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/7914) [/github.com/carbon-design-system/carbon-for-ibm-dotcom/blob/main/packages/web-components/src/components/video-player/video-player-composite.ts#L230-L234](https://github.com//github.com/carbon-design-system/carbon-for-ibm-dotcom/blob/main/packages/web-components/src/components/video-player/video-player-composite.ts/issues/L230-L234)


### Features

* **locale-modal:** only render modal when its called by user click ([#10892](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10892)) ([317d2be](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/317d2bee88f8a704a56a4e10492a936fd29bdfe4)), closes [#10657](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10657)





# [1.38.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.37.0-rc.2...@carbon/ibmdotcom-web-components@1.38.0-rc.0) (2023-10-30)


### Bug Fixes

* **callout-quote:** content off grid ([#10869](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10869)) ([3f94c14](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/3f94c14bbac86ce847b4cee3b7fc4d01d17a1601))
* **deps:** update dependency @carbon/layout to v10.37.2 ([#11076](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11076)) ([a641446](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a641446796354a9d405e9afd55922441466a10a6))
* **language-selector:** remove internal decorator ([#11069](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11069)) ([d61199d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/d61199d5c9e03671aa08f9a0b774f470900dfd0c)), closes [#10885](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10885)
* **lightbox-media-viewer:** add cdn link ([#11005](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11005)) ([ef5e0de](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/ef5e0de95b17214233b3928f694e1662246600c4))
* **masthead-a11y:** navigation role do not have unique labels ([#10881](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10881)) ([2c9d0ab](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/2c9d0ab2ea97e6cdce58c41a677714077196b480))
* **quote:** make quote-link-with-icon available in quote cdn bundle ([#11020](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11020)) ([8e6b754](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8e6b754ee49aaf8c4704ed6ff34da155a26a8f21))
* **ui-shell:** a11y issue with side nav item ([#11044](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11044)) ([9eb94ea](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/9eb94ea097dcf9610a72900468008373cfec3bbe)), closes [#10918](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10918)
* **video-player:** move updateThumbnailUrl callback after updateComplete ([#11067](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/11067)) ([b9445ec](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b9445eccfc896d261f310bba57a0aafe6b6c8dcd)), closes [#7914](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/7914) [/github.com/carbon-design-system/carbon-for-ibm-dotcom/blob/main/packages/web-components/src/components/video-player/video-player-composite.ts#L230-L234](https://github.com//github.com/carbon-design-system/carbon-for-ibm-dotcom/blob/main/packages/web-components/src/components/video-player/video-player-composite.ts/issues/L230-L234)


### Features

* **locale-modal:** only render modal when its called by user click ([#10892](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10892)) ([317d2be](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/317d2bee88f8a704a56a4e10492a936fd29bdfe4)), closes [#10657](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10657)





# [1.37.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.37.0-rc.1...@carbon/ibmdotcom-web-components@1.37.0-rc.2) (2023-10-12)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.37.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.37.0-rc.0...@carbon/ibmdotcom-web-components@1.37.0-rc.1) (2023-10-04)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.37.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.36.1-rc.0...@carbon/ibmdotcom-web-components@1.37.0-rc.0) (2023-10-03)


### Bug Fixes

* **carousel:** delay instantiation of IntersectionObserver ([#10971](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10971)) ([4dc0f91](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/4dc0f9129d5cc6033b562a1d682f5493555390b5)), closes [#10929](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10929)
* **masthead:** new property for custom nav links ([#10986](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10986)) ([b512715](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b512715e936f0d729646b434020f535588fe27ff)), closes [#10984](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10984)
* **Masthead:** Search field does not display auto suggest results ([#10795](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10795)) ([db17bd9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/db17bd96947ee28049b7ca542bf6c7a274b63404)), closes [#10741](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10741)
* **video-player-composite:** fix isPlaying boolean ([#10957](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10957)) ([78ee219](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/78ee2198042234cf1266676c8ba82d0b9b267327))





## [1.36.1-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.36.0...@carbon/ibmdotcom-web-components@1.36.1-rc.0) (2023-09-25)


### Bug Fixes

* **notice-choice:** fixed onclick hidden values ([#10917](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10917)) ([#10956](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10956)) ([f316c10](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/f316c1090366fefc0832caf3f9510c3cf74486a9))
* **package:** update web components component exports ([#10955](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10955)) ([8b188bf](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8b188bfc150eb66772a3e0708974bff51eff8f77))





# [1.36.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.36.0-rc.0...@carbon/ibmdotcom-web-components@1.36.0) (2023-09-19)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.36.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.35.0...@carbon/ibmdotcom-web-components@1.36.0-rc.0) (2023-09-06)


### Bug Fixes

* **docs:** add documentation regarding the carbonElement decorator ([#10871](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10871)) ([883a7e5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/883a7e55873b81b1a8c7f73c675f339733f8703c)), closes [#10278](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10278)
* **lightbox-video-player:** use more reliable reference to video player ([#10878](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10878)) ([29434ed](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/29434ed90536fefe8473059332f5efa2e573ec0b))





# [1.35.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.35.0-rc.2...@carbon/ibmdotcom-web-components@1.35.0) (2023-08-22)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.35.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.35.0-rc.1...@carbon/ibmdotcom-web-components@1.35.0-rc.2) (2023-08-18)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.35.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.35.0-rc.0...@carbon/ibmdotcom-web-components@1.35.0-rc.1) (2023-08-18)


### Bug Fixes

* **sticky-header:** report cumulative height before first scroll ([#10843](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10843)) ([4bbe3cc](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/4bbe3cced6ebd675b25ba3b0b4bd0a6adb9d2643))





# [1.35.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.34.0...@carbon/ibmdotcom-web-components@1.35.0-rc.0) (2023-08-14)


### Bug Fixes

* **background-media:** deprecate mobile-position attribute and utilize slots ([#10777](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10777)) ([bed6088](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/bed6088fb0aa8937956878574efec601f8405763)), closes [#10736](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10736)
* **components:** add styles to remove fouc ([#10678](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10678)) ([8ef9a10](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8ef9a10d734fa849cee403be17a95b94e321a14b)), closes [#10607](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10607)
* **deps:** update dependency carbon-components to v10.58.8 ([#10690](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10690)) ([c22052d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/c22052dbd218d2e6d968515982bd2369e0d4733b))
* **fouc:** add to documentation ([#10729](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10729)) ([95028b1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/95028b1a7905a5be47a5b1f55408d78430147fe2)), closes [#10607](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10607)
* **masthead:** firstupdated user-status is authenticated ([#10700](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10700)) ([5773c69](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/5773c69dff2d4aac127a36498cade51e7b0955ea)), closes [#10682](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10682)
* **storybook:** wc update with node-options ([#10663](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10663)) ([b599039](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b599039a86ba1f3ee44f95dfa54ed7115ec6118e))
* **tabs-extended:** ensure accordion doesn't load on desktop, and tabs don't load on mobile ([#10650](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10650)) ([5e6e4a3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/5e6e4a38c5cc1f5ec9c89927be7bf10169896d30))


### Features

* **footer:** optimize node counts ([#10731](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10731)) ([afc2302](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/afc2302f01823928b16f5c1256c8812bfc964ca6))





# [1.34.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.34.0-rc.0...@carbon/ibmdotcom-web-components@1.34.0) (2023-07-26)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.34.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.33.0...@carbon/ibmdotcom-web-components@1.34.0-rc.0) (2023-07-11)


### Bug Fixes

* **card-link:** make card link width match card-group ([#10601](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10601)) ([35b3253](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/35b325302ecf7d1f2da9c6348a19fc1858d08aa9)), closes [bug#10580](https://github.com/bug/issues/10580)
* **leaving-ibm:** update body content padding ([#10583](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10583)) ([e3df01e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/e3df01e3ad5ec04b1986e4eb7469e068f6ba753f)), closes [#7416](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/7416)
* **masthead:** Esc to close Cloud Masthead ([#10555](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10555)) ([de67bf8](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/de67bf8242ff47f2c26f285fc878f932bc822397)), closes [#10174](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10174)


### Features

* **pricing-table:** support combined checkmark with copy ([#10550](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10550)) ([795384a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/795384ac901c2e3d27399410c8ab83b8ed2cc1e0))





# [1.33.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.33.0-rc.3...@carbon/ibmdotcom-web-components@1.33.0) (2023-06-27)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.33.0-rc.3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.33.0-rc.2...@carbon/ibmdotcom-web-components@1.33.0-rc.3) (2023-06-27)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.33.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.33.0-rc.1...@carbon/ibmdotcom-web-components@1.33.0-rc.2) (2023-06-23)


### Features

* **pricing-table:** support combined checkmark with copy ([#10550](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10550)) ([#10595](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10595)) ([e3bccb3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/e3bccb35d58ca36b281d467c4c9e8c29a79cf3b4))





# [1.33.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.33.0-rc.0...@carbon/ibmdotcom-web-components@1.33.0-rc.1) (2023-06-22)


### Bug Fixes

* **locale-modal:** set ipcinfo cookie with selected locale ([#10587](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10587)) ([e026bd6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/e026bd660b20ed6fece706926c26262b0c62f63d)), closes [selector#10581](https://github.com/selector/issues/10581)
* **masthead:** Esc to close Cloud Masthead ([#10555](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10555)) ([#10588](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10588)) ([06cd69d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/06cd69dec6d91cafb358e078d8d083ae62edfc13)), closes [#10174](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10174)





# [1.33.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.32.0...@carbon/ibmdotcom-web-components@1.33.0-rc.0) (2023-06-09)


### Bug Fixes

* **deps:** update dependency carbon-components to v10.58.7 ([#10490](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10490)) ([1902578](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/1902578d1f724921ddc0787d81b326ed614078d1))
* **geolocation:** remove geolocation utility, replace with new DDO service method - getLocation ([#10547](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10547)) ([558faaf](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/558faaf3b7004d5639f74e922497d106e99fe0bf)), closes [#10546](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10546)
* **structured-list:** Ensure group header text can go full width ([#10451](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10451)) ([6ae7313](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/6ae73130dabcbb58c0fa4d45a8d9ad6784558df7)), closes [#10449](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10449)





# [1.32.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.32.0-rc.2...@carbon/ibmdotcom-web-components@1.32.0) (2023-05-23)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.32.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.32.0-rc.1...@carbon/ibmdotcom-web-components@1.32.0-rc.2) (2023-05-18)


### Bug Fixes

* **masthead:** fixes `has-search` toggle ([#10478](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10478)) ([eae1582](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/eae15825dfa4cd62e78d4ca543976493620c05c0)), closes [#10477](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10477)
* **unit-tests:** fix uncaught typescript errors ([#10475](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10475)) ([0ae5efc](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/0ae5efcd93eb6c30e78588a42df8f9033fc454d5))


### Features

* **image:** add 'default-image' ::part ([#10450](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10450)) ([964713c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/964713cc73a5d3ec5576b58063554ae0fe5b6ae7)), closes [#10380](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10380)
* **table-of-contents:** add self-filtering functionality ([#10469](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10469)) ([81a2fd2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/81a2fd293c16cbde61a09ae139617b4c0ca4dc98)), closes [#10442](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10442) [#10421](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10421)





# [1.32.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.32.0-rc.0...@carbon/ibmdotcom-web-components@1.32.0-rc.1) (2023-05-11)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.32.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.31.0-rc.0...@carbon/ibmdotcom-web-components@1.32.0-rc.0) (2023-05-08)


### Bug Fixes

* **carousel:** add scrolling state to carousel ([#10330](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10330)) ([04d27c0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/04d27c0ac475401b262a71231d4d7de51c2fad2c)), closes [#10259](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10259)
* **sticky-header:** table-of-contents positioning ([#10408](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10408)) ([4a0449d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/4a0449db3980b49cc99b95184c33f04c5447f3fd)), closes [#10342](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10342)
* **video-player:** account for video players in shadowroots ([#10227](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10227)) ([57067ff](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/57067ff578d44c625efaf6a61c06ae057480640e))


### Features

* **e2e:** introducing parallelization  ([#10314](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10314)) ([eb6f61f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/eb6f61f68bf02080881b45ff935340a7fa4e6328)), closes [#9093](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9093) [#8814](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8814)





# [1.31.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.31.0-rc.1...@carbon/ibmdotcom-web-components@1.31.0) (2023-04-25)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.31.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.31.0-rc.0...@carbon/ibmdotcom-web-components@1.31.0-rc.1) (2023-04-18)


### Bug Fixes

* **carousel:** add scrolling state to carousel ([#10330](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10330)) ([04d27c0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/04d27c0ac475401b262a71231d4d7de51c2fad2c)), closes [#10259](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10259)





# [1.31.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.30.0...@carbon/ibmdotcom-web-components@1.31.0-rc.0) (2023-04-11)


### Bug Fixes

* **hr/expressive-modal:** add separator role and update button ([#10256](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10256)) ([76da73a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/76da73a7e40a247637d4ae0ddc0954172717beac))
* **image-with-caption:** adjust image button background color ([#10279](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10279)) ([9155681](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/9155681fe47502da4bc02f998a239b903c654ee5))
* **leadspace:** fix heading width for the leadspace ([#10303](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10303)) ([7045532](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/7045532ecb4830c95b198106bd640845717f8a00))





# [1.30.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.30.0-rc.3...@carbon/ibmdotcom-web-components@1.30.0) (2023-03-28)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.30.0-rc.3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.30.0-rc.2...@carbon/ibmdotcom-web-components@1.30.0-rc.3) (2023-03-27)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.30.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.30.0-rc.1...@carbon/ibmdotcom-web-components@1.30.0-rc.2) (2023-03-23)


### Bug Fixes

* **notice-choice:** change js files to ts for notice choice ([#10252](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10252)) ([deab7b7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/deab7b7330644fd3b678d5f033fe135e14b0aa14))





# [1.30.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.30.0-rc.0...@carbon/ibmdotcom-web-components@1.30.0-rc.1) (2023-03-16)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.30.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.29.0...@carbon/ibmdotcom-web-components@1.30.0-rc.0) (2023-03-13)


### Bug Fixes

* **button:** add button print styles ([#10055](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10055)) ([6fbd2b1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/6fbd2b14bb6ec21acade886a92a05eb0fb5ef76f))
* **card-pictogram:** remove motion with no copy ([#10183](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10183)) ([8005306](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8005306c91283411e871e89cb6e6b69ca57ec933)), closes [#10071](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10071)
* **clean:** clean vendor src base dir from web-components package ([#10038](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10038)) ([0cc33a8](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/0cc33a8ea5533f40ee14a6dbdfb8d92e5554edcd))
* **deps:** update dependency carbon-components to v10.58.6 ([#10062](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10062)) ([0ebdc34](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/0ebdc34b509c24e6acd7593ba3b7374ad7b44eb0))
* **feature-card:** applied color change upon hover ([#10081](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10081)) ([993db2d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/993db2d766101d61bb0b085e809667e48b8a323f)), closes [#10060](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10060)
* **filter-panel:** missing modal imports ([#10204](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10204)) ([305c406](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/305c40688d74a1b82fe9e7684329ed6cd24b770c)), closes [#10200](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10200)
* **leadspace-search:**  clear button ([#10176](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10176)) ([910ea47](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/910ea4777d0638679893bacb520f1e13829970af)), closes [#9860](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9860)
* **leadspace:** button sizing and layout for md leadspace ([#10030](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10030)) ([f484195](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/f4841954f98f81e118612e0080d8c793d9c6dc1b)), closes [#9619](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9619)
* **lightbox-carousel:** accessibility & QA improvements to lightbox carousels ([#9149](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9149)) ([fa408af](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/fa408afb43e47d3c0c1259a33a47c637bedb0fac)), closes [#8911](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8911) [#8913](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8913) [#8915](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8915) [#8912](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8912) [#8914](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8914) [#8911](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8911) [#8912](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8912) [/github.com/carbon-design-system/carbon-for-ibm-dotcom/blob/main/packages/web-components/src/components/expressive-modal/expressive-modal.ts#L358](https://github.com//github.com/carbon-design-system/carbon-for-ibm-dotcom/blob/main/packages/web-components/src/components/expressive-modal/expressive-modal.ts/issues/L358) [#8913](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8913) [#8914](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8914) [#8915](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8915)
* **lightbox-video-player:** set heading for modal title ([#10178](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10178)) ([576721f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/576721f37fb28f49865001bbe6848496c78c0838)), closes [#9866](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9866) [/github.com/carbon-design-system/carbon-for-ibm-dotcom/blob/main/packages/web-components/src/components/lightbox-media-viewer/lightbox-media-viewer.ts#L44](https://github.com//github.com/carbon-design-system/carbon-for-ibm-dotcom/blob/main/packages/web-components/src/components/lightbox-media-viewer/lightbox-media-viewer.ts/issues/L44)
* **masthead:** left nav reverse focus wrap ([#10188](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10188)) ([794d983](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/794d98308cac1e046b31c8348d43b161e7dc107f)), closes [#10184](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10184)
* **rolloup:** point to cwc internal vendor components for custom babel plugin ([#10209](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10209)) ([b8e919d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b8e919d97ea4d7f27f21c828755cf4c673c291fb))
* **search-with-typeahead:** add search region for accessibility ([#10173](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10173)) ([b5598c5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b5598c5b1b8ea543b8da08728e5230b931a3d9f0)), closes [#9861](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9861)
* **structured-list:** add horizontal overflow scrolling ([#9713](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9713)) ([56cf925](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/56cf925230b4a3abb961a9472a0e04626f6cb1a8)), closes [/www.ibm.com/products/flashsystem-5000#container-932d270675](https://github.com//www.ibm.com/products/flashsystem-5000/issues/container-932d270675)
* **universal-banner:** add banner role ([#10179](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10179)) ([b52df93](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b52df9324c41837e5ce013b8b0292a5c6a1e6cd2)), closes [#9869](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9869)


### Features

* **carousel:** update buttons to tertiary ([#10140](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10140)) ([1e03032](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/1e03032b15ccd342cb09e28dfbb7bb8caf5307a4)), closes [#10021](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/10021)





# [1.29.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.29.0-rc.0...@carbon/ibmdotcom-web-components@1.29.0) (2023-02-28)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.29.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.28.0...@carbon/ibmdotcom-web-components@1.29.0-rc.0) (2023-02-10)


### Bug Fixes

* **back-to-top:** trigger manage visibility on body height changes ([#9900](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9900)) ([5514a56](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/5514a565c319050f9257db97078deafe3e9ea266))
* **cloud-masthead:** address various visual bugs ([#9927](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9927)) ([974a9d5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/974a9d5a2f9b1964d74a75f979b9b64b4af534ae))
* **table-of-contents:** adjustment to z-index on table of contents styles ([#9957](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9957)) ([67bd623](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/67bd623d91c175f0bcc1ab57c74ec376812c8e11))
* **tag-group:** ensuring tags can be gray ([#9972](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9972)) ([f829981](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/f8299814617ab767e5aafb39355d2d05e9728a3b)), closes [#9890](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9890)





# [1.28.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.28.0-rc.1...@carbon/ibmdotcom-web-components@1.28.0) (2023-01-31)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.28.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.28.0-rc.0...@carbon/ibmdotcom-web-components@1.28.0-rc.1) (2023-01-31)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.28.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.27.0...@carbon/ibmdotcom-web-components@1.28.0-rc.0) (2023-01-25)


### Bug Fixes

* **masthead:** update logo url protocol ([#9914](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9914)) ([ece8c04](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/ece8c0426bb222341b2ddd423498fcb9b899e7dc)), closes [#9567](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9567)


### Features

* **button-group:** update button type order ([#9884](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9884)) ([56a43dc](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/56a43dcd72fe67d4d417c2e711499c7c922e066b)), closes [#9831](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9831)





# [1.27.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.27.0-rc.0...@carbon/ibmdotcom-web-components@1.27.0) (2023-01-17)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.27.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.26.0...@carbon/ibmdotcom-web-components@1.27.0-rc.0) (2023-01-04)


### Bug Fixes

* **carousel:** mark hidden slides as inert on component init ([#9852](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9852)) ([11cb392](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/11cb392b0591276d7d7fd0c1db3b70fe522d44b0)), closes [#9589](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9589)
* **h1/h2:** reveal in lightdom for content-block and leadspace ([#9826](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9826)) ([8bac76e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8bac76e21952a583ed7dc62c9099c4e692d0a28a)), closes [#9696](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9696)
* **left-nav:** fix RTL menu attachment and movement ([#9820](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9820)) ([d1da33a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/d1da33af9952293ca0fae83744e8921c0eb33fef))
* **react-wrappers:** correct import source path to react wrapper component ([#9870](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9870)) ([236f9fb](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/236f9fbec5f4dda9ca2fe7e57dee94b83f4af959)), closes [#9816](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9816)
* **react-wrapper:** show component props ([#9689](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9689)) ([349e276](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/349e276199741e6b302eae45ca6ddc076d9dd7b9))
* **search:** fired input event upon clicking suggestion ([#9632](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9632)) ([41788ce](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/41788ce621fc4304a2a4f409ecea1b6ed4d49529)), closes [#9375](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9375)


### Features

* **content-section:** combining components ([#9348](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9348)) ([ebfb388](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/ebfb388bb09a254ba1bcbb845be371eae4a871af)), closes [#8843](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8843)
* **cta:** merging components into one ([#9569](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9569)) ([d3fd2a2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/d3fd2a22cc1f92fc787e9d13a9acaa9101d1bf74)), closes [#8841](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8841)
* **leadspace:** add gradient knob to story ([#9872](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9872)) ([9b98c30](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/9b98c30a686aa34fba4f675b549f2b6e16cb0b57)), closes [#9631](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9631)





# [1.26.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.26.0-rc.3...@carbon/ibmdotcom-web-components@1.26.0) (2022-12-06)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.26.0-rc.3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.26.0-rc.2...@carbon/ibmdotcom-web-components@1.26.0-rc.3) (2022-12-06)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.26.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.26.0-rc.1...@carbon/ibmdotcom-web-components@1.26.0-rc.2) (2022-12-05)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components





# [1.26.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.26.0-rc.0...@carbon/ibmdotcom-web-components@1.26.0-rc.1) (2022-11-23)


### Features

* **search:** reintroduce scoped search ([#9659](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9659)) ([d55cea3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/d55cea3c319abea572b23d0cbab5530a013bbdea)), closes [#8416](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8416) [#9633](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9633)





# [1.26.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.25.0...@carbon/ibmdotcom-web-components@1.26.0-rc.0) (2022-11-22)


### Bug Fixes

* **deps:** update dependency carbon-components ([#9642](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9642)) ([66caa62](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/66caa62bda65e4a704ad352cb090156828b23d09))
* **filter-panel:** do not rewrite panel header on filter select ([#9601](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9601)) ([05dd445](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/05dd445498a313ce5bacfae6f682701b31c1c8f6)), closes [#9600](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9600)
* **leaving-ibm:** fix import ([4878b84](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/4878b842fb0fede007b01693fa5a6a050403eced))
* **masthead:** avoid inline styles for CSP compliance ([#9605](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9605)) ([faaa0bd](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/faaa0bde28fd178e68e23033db41b80b552c5294)), closes [#9599](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9599)
* **packages:** update versions to get working storybooks ([42d8eee](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/42d8eeee12c732c56599de24861252159e91905b))
* **percy:** more updates yarn.lock & github actions ([4f7d18a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/4f7d18a74c2aa23bbb533e6921e7eb9b717da6f2))
* **percy:** update storybook config ([#9635](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9635)) ([64711ff](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/64711ffb762aa42aa71f3c622e52511e304e71a1))
* **storybook:** react wrapper props not rendering ([#9597](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9597)) ([4ff5f6a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/4ff5f6a527a1b80e4c5412c0ab19c34a52ff1ca7))
* **table-of-contents:** fix subtree observer callback ([#9608](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9608)) ([4e802be](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/4e802be2096b616212e51f8d883596888b2e9570))
* **video-player:** prevent minuscule thumbnails ([#9583](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9583)) ([704274d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/704274d398b376b148bdd34a884ade7d504fbc35)), closes [#9365](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9365)


### Features

* **cta:** add email, schedule, chat, call types ([#9311](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9311)) ([083b83e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/083b83e954c8fed67a4419f552a8a5a6b193f1b7)), closes [#9170](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9170)





# Change Log

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [1.25.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.25.0-rc.0...@carbon/ibmdotcom-web-components@1.25.0) (2022-11-08)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.25.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.24.0...@carbon/ibmdotcom-web-components@1.25.0-rc.0) (2022-10-31)

### Bug Fixes

- **expressive-modal:** add role and aria-level to expressive-modal-heading for
  screenreader
  ([#9451](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9451))
  ([9a88ce9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/9a88ce9f470e80fa42c76865fce0ff4e0f538633)),
  closes
  [#9425](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9425)
- **feature-section:** react wrapper img alt not being used in story
  ([#9476](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9476))
  ([86593f7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/86593f7baef25eea9720bed80b5eb5a93f2f28b9)),
  closes
  [#8131](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8131)
- **filter-panel-input-select:** aria expanded
  ([#9435](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9435))
  ([cc40edb](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/cc40edbb5ef8137ac16a7d20a92ff01d7b004d46)),
  closes
  [#9391](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9391)
- **image:** add image caption to aria-describedby attribute
  ([#9446](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9446))
  ([30295ee](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/30295ee007c42c66ea8648a8d988d25a09c8a400))
- indexed external docs paths
  ([#9448](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9448))
  ([f96b0b9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/f96b0b9efe81a96a0be845e344cb3582f7814ff7))
- **masthead-logo:** accessibility issues with tabindex
  ([#9419](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9419))
  ([8b13071](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8b1307172772019793841931a1f4767749cbcd0c)),
  closes
  [#8345](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8345)
  [#9422](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9422)
- **masthead:** pass logo data from endpoint json to composite
  ([#9462](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9462))
  ([#9465](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9465))
  ([a9a3429](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a9a342923e186664426cc9828d54685c2722abf5))
- **masthead:** remove aria-haspopup from profile menu for VO
  ([#9562](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9562))
  ([2b0cf42](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/2b0cf428edf6a70db04ab9475c70423fc2b03e9b)),
  closes
  [#8869](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8869)
- **masthead:** remove unnecessary aria-label
  ([#9480](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9480))
  ([adb03e3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/adb03e321a97986ee5cf014e735ba02a07cd4fdc)),
  closes
  [#8853](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8853)
- **storybook-react-wrapper:** props not appearing
  ([#9571](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9571))
  ([5f8db59](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/5f8db598c3443d9f8f486ba6ac61a8947dbec592))
- **storybook:** dotcomshell/lightbox missing imports
  ([#9426](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9426))
  ([ecc4028](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/ecc402875370bde948665d612e67bab82cb8a3c7)),
  closes
  [#9420](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9420)
- **storybook:** improve feature flags granularity
  ([#9568](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9568))
  ([3434803](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/3434803765775a91173acd14039a8516c7b58474))
- **storybook:** react/wc experimental
  ([#9450](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9450))
  ([07dbab6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/07dbab6dcfd6f0abffd8c7a40acb9c5563b8fccc))
- **tabs-extended-media:** fix improper logic in story
  ([#9564](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9564))
  ([fcd2f02](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/fcd2f02551f14573d4bf71d73e03f1e3c0fbe03f)),
  closes
  [#9553](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9553)
- **text-cta:** add visually-hidden helper text
  ([#9461](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9461))
  ([e1cb87b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/e1cb87b1170de185f03a39a1308a7b14cfa4291a)),
  closes
  [#8296](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8296)

### Features

- **content-item-horizontal:** update spacing and add media option to default
  ([#9475](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9475))
  ([ce15cde](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/ce15cdec03f56cb91d8364e6a51541a9327001a8)),
  closes
  [#9436](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9436)
- **cta-block:** react wrapper
  ([#9408](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9408))
  ([a098e03](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a098e03e70e86b0db756b4322e00b5767a059f93)),
  closes
  [#8633](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8633)

# [1.24.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.24.0-rc.0...@carbon/ibmdotcom-web-components@1.24.0) (2022-10-10)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.24.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.23.0-rc.0...@carbon/ibmdotcom-web-components@1.24.0-rc.0) (2022-09-26)

### Bug Fixes

- **locale-modal:** add title to regions list
  ([#9309](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9309))
  ([86732cd](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/86732cd07c0367b46fd3ed251991b5dd9bf0b04a)),
  closes
  [#8855](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8855)
- **scoped-search:** experimental storybook6
  ([#9418](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9418))
  ([fdec709](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/fdec7097aa98f375b59d809beb0eb035c8707ecc))

### Features

- **card-section-simple:** create react wrapper
  ([#9308](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9308))
  ([76fb726](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/76fb726cec35a80c5d5fec1d6f93d8d12cc6994f)),
  closes
  [#8619](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8619)
  [#8618](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8618)
- **content-block-cards:** react wrapper
  ([#9331](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9331))
  ([033e305](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/033e305ac582cd6b6e631730bf546e258b6011c7)),
  closes
  [#8621](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8621)
- **dotcom-shell:** create react wrapper
  ([#9352](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9352))
  ([cd4e1be](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/cd4e1beba3fbf040e79647307f730ff91bcd2aab)),
  closes
  [#8635](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8635)
- **footer:** create footer react wrapper
  ([#9301](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9301))
  ([a42475c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a42475c2c3d76fc6f0d20316b28f3139418ea919)),
  closes
  [#8638](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8638)
- **layout:** add react wrapper story
  ([#9363](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9363))
  ([1558deb](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/1558debb240582295228f6ce60f9815b56f9cdb7))
- **lightbox-media-viewer:** add react wrapper
  ([#9322](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9322))
  ([bc7d28c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/bc7d28cee4c35b62d30090b17e7098a9de3ea2d8)),
  closes
  [#8644](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8644)
- **link-list-section:** create react wrapper story
  ([#9339](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9339))
  ([728d719](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/728d71986adf135d27b097d674e12a2b4fd2ba7b)),
  closes
  [#8645](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8645)
- **link-list:** add react wrapper story
  ([#9335](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9335))
  ([d891723](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/d891723eb1fea95c84dd77ea1be4fad15acc45ce)),
  closes
  [#8647](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8647)
- **locale-modal:** create React Wrapper
  ([#9318](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9318))
  ([a42d550](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a42d550dc03398f2348022dbeebd7caa73b1f399)),
  closes
  [#8648](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8648)
- **search-with-typeahead:** update react wrapper
  ([#9336](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9336))
  ([30ca6a6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/30ca6a6bce0c9d2714ebee059b0535a6dd6c1674)),
  closes
  [#8653](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8653)

# [1.23.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.23.0-rc.0...@carbon/ibmdotcom-web-components@1.23.0) (2022-09-13)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.23.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.22.0...@carbon/ibmdotcom-web-components@1.23.0-rc.0) (2022-08-29)

### Bug Fixes

- **cta-section:** add alt text to story
  ([#9206](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9206))
  ([8c6c301](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8c6c301a72ee119d269d43479f4221ee591d9e1c)),
  closes
  [#9107](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9107)
- **pricing-table:** accessibility QA updates
  ([#9205](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9205))
  ([ee6c707](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/ee6c707065cdc7699c99410eefa8240d870295de)),
  closes
  [#9159](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9159)
  [#9162](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9162)
  [#9159](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9159)
  [#9162](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9162)
- **tabs-extended:** adjust story to use card-cta-footer
  ([#9299](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9299))
  ([b6b0793](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b6b0793d56b1f86483b0af6656a2d8bcc35618da)),
  closes
  [#9234](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9234)
- **tabs-extended:** move aria-selected to li elem with tab role
  ([#9277](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9277))
  ([f319506](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/f3195069fc6ca001a0a4fc6348783bba6c525e34)),
  closes
  [#9230](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9230)

### Features

- **content-block:** added complementary wrapper
  ([#9253](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9253))
  ([9ba05f4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/9ba05f4d4d7906e1c23238f9498daeb3d8f1664d))
- **dotcom-shell:** generate react wrapper
  ([#9220](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9220))
  ([e22ee10](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/e22ee10e05956feb545aee35eb6b056322ee4fab))
- **structured-list:** introduce react wrapper
  ([#9200](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9200))
  ([1ebb4f6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/1ebb4f6c66373d1ce8cd2e7c8eb18ac16ee2ec04)),
  closes
  [#8494](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8494)
- **tabs-extended-with-media:** make section heading optional
  ([#9265](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9265))
  ([6365946](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/63659465c731315ba431828eacab0e07a708c5c5)),
  closes
  [#8691](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8691)

# [1.22.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.22.0-rc.1...@carbon/ibmdotcom-web-components@1.22.0) (2022-08-17)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.22.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.22.0-rc.0...@carbon/ibmdotcom-web-components@1.22.0-rc.1) (2022-08-05)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.22.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.21.0...@carbon/ibmdotcom-web-components@1.22.0-rc.0) (2022-07-29)

### Bug Fixes

- add file extensions in web-components package
  ([#9089](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9089))
  ([6edd2ee](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/6edd2ee825a37214110ef025a4db30486ccf615e)),
  closes
  [#9069](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9069)
- **card-group:** apply empty card styles in extended components
  ([#9168](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9168))
  ([af03394](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/af033940a8c1888a9bcc028591cde0d13551c94e)),
  closes
  [#9147](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9147)
- **footer:** ensure label has descriptive text
  ([#9086](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9086))
  ([ac36f09](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/ac36f09f4761070aecf9787606fe20886d7f542b)),
  closes
  [#8998](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8998)

## 1.35.1 (2022-07-08)

# [1.21.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.21.0-rc.0...@carbon/ibmdotcom-web-components@1.21.0) (2022-07-18)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

## [1.20.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.20.0...@carbon/ibmdotcom-web-components@1.20.1) (2022-07-08)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.21.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.20.0...@carbon/ibmdotcom-web-components@1.21.0-rc.0) (2022-07-08)

### Bug Fixes

- **background-media:** fix low-contrast focus state
  ([#9035](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9035))
  ([c2e99ca](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/c2e99ca87ef13274577df9ae7b861a0e47f6f82d)),
  closes
  [#8995](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8995)
- **cta:** ensure href works again
  ([#9028](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9028))
  ([6ac5f1a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/6ac5f1a5cae30aae2f4d70ac7ec40c59edce44da))
- **footer:** lang attribute for language list items
  ([#9000](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9000))
  ([7e7afae](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/7e7afae3ad55cc8ac3ff548490aa6d4e59de8292)),
  closes
  [#4889](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/4889)
- **lightbox-with-carousel:** fix focus wrapping logic & carousel focus movement
  ([#9004](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9004))
  ([3bb5f39](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/3bb5f39f7e773ff10b8ac7a35461549ade07dd45)),
  closes
  [#8994](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8994)
  [/github.com/carbon-design-system/carbon-for-ibm-dotcom/blob/main/packages/web-components/src/components/expressive-modal/expressive-modal.ts#L129](https://github.com//github.com/carbon-design-system/carbon-for-ibm-dotcom/blob/main/packages/web-components/src/components/expressive-modal/expressive-modal.ts/issues/L129)
  [/github.com/carbon-design-system/carbon-for-ibm-dotcom/blob/main/packages/web-components/src/components/expressive-modal/expressive-modal.ts#L414-L417](https://github.com//github.com/carbon-design-system/carbon-for-ibm-dotcom/blob/main/packages/web-components/src/components/expressive-modal/expressive-modal.ts/issues/L414-L417)
- **locale-modal:** missing id for aria-labelledby
  ([#9062](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9062))
  ([f469941](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/f4699411307b84eade963c416df0a6efe13d9bde)),
  closes
  [#8997](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8997)
- **strucutred-list:** include BXTooltip and BXTag in imports
  ([#8943](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8943))
  ([01bc55f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/01bc55f382cdd05ed439a01d5665ffb0d069d1dd)),
  closes
  [#8938](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8938)
- **table-of-contents:** prevent empty links
  ([#9021](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9021))
  ([4bfd881](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/4bfd881025e1505549c6c17de4ea4684960d59fd)),
  closes
  [#9018](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9018)

### Features

- **attribute-transpose:** introduced alt attribute transposing
  ([#8967](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8967))
  ([6a036fc](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/6a036fc863c2bce441a0f572f7dd2f04af2455c6)),
  closes
  [#8436](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8436)
- **cta-section:** add logo & aspect ratio support
  ([#8928](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8928))
  ([6dc67c0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/6dc67c0ebac648f19d4693ebdee10fa67b8964f3)),
  closes
  [#8849](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8849)
- **cta:** add new cta types
  ([#8964](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8964))
  ([408995a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/408995a48f74bc82d5494c049d6e3920fea756a2)),
  closes
  [#8785](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8785)
- **feature-cta:** support Kaltura video thumbnails
  ([#8940](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8940))
  ([82d0029](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/82d0029a476f7f8eb49454a50eedc6c342fb0618)),
  closes
  [#8887](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8887)
- **logo-grid:** introducing react wrapper
  ([#8973](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8973))
  ([9c5e0f4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/9c5e0f4bc6a33b00447e5ac20a366ca3bb938351)),
  closes
  [#8649](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8649)
- **masthead:** created react wrapper
  ([#9007](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9007))
  ([6e2688d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/6e2688dab36de5c0c212837ae66ec0f881e73f58)),
  closes
  [#8650](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8650)
- **pricing-table:** add sticky header
  ([#8824](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8824))
  ([40b94f7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/40b94f7b731e50bc24b5dab4bd3031aa2c97ea60)),
  closes
  [#8420](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8420)
- **tabs:** introducing optional different default tab on load
  ([#9029](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9029))
  ([adda599](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/adda599c7beebccaaf9933b8e5f0fa58c17751fa)),
  closes
  [#9013](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9013)
- **universal-banner:** Image resizing and design updates
  ([#8947](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8947))
  ([3c29a0f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/3c29a0f83c7944dd2e745f0f05973891c700bb2b)),
  closes
  [#8811](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8811)
- **video-player:** introduces react wrapper
  ([#9010](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/9010))
  ([53cae9b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/53cae9b0014d39abea92cd3305f75247bb082d49)),
  closes
  [#8657](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8657)

# [1.20.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.20.0-rc.0...@carbon/ibmdotcom-web-components@1.20.0) (2022-06-17)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.20.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/compare/@carbon/ibmdotcom-web-components@1.19.0...@carbon/ibmdotcom-web-components@1.20.0-rc.0) (2022-06-07)

### Bug Fixes

- **back-to-top:** reset tab order on click
  ([#8906](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8906))
  ([a5d805e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/a5d805e58687616927b9a9322b08041081cf8a8f)),
  closes
  [#8230](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8230)
- **card-group-static:** update storybook preview to include "Add CTA links"
  ([#8861](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8861))
  ([88a1a06](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/88a1a06d2535c2641ed4252782d5760b13fb3509)),
  closes
  [/github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8782#issuecomment-1125446443](https://github.com//github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8782/issues/issuecomment-1125446443)
- **cta-block-item-row:** prevent 0px height elements when rendered in tabs
  ([#8881](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8881))
  ([f98270f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/f98270f83166d2d8bf21cab9f720d2f781af4d54)),
  closes
  [#8820](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8820)
  [/github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8820#issuecomment-1130400540](https://github.com//github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8820/issues/issuecomment-1130400540)
- **cta-block:** use correct spacing
  ([#8900](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8900))
  ([b486f1a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/b486f1aef998254bacbf0729937227c0a33dbc90)),
  closes
  [#8143](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8143)
- **deps:** update dependency carbon-components
  ([#8925](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8925))
  ([d36320f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/d36320f8460ede20d27557873edbcf7a661e77bd))
- **footer:** language selector styles
  ([#8821](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8821))
  ([90e6e32](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/90e6e3273fdec6046f6cb2778e6eb391fdce9d6c)),
  closes
  [#7329](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/7329)
- **footer:** update docs and add language selector csb
  ([#8945](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8945))
  ([85cb9a4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/85cb9a49b01d177421e80fa6a23f15d5b43766ea)),
  closes
  [#8660](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8660)
- **toc:** update styles
  ([#8935](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8935))
  ([10fba63](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/10fba6392bfd3384aa42cb7a4b4ddd0108a74784)),
  closes
  [#8930](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8930)
  [#8933](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8933)

### Features

- **background-media:** introducing react wrapper
  ([#8819](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8819))
  ([6c13daf](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/6c13dafd38d724059a933afa56663a9dded3715d)),
  closes
  [#8617](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8617)
- **callout-with-media:** introducing react wrapper
  ([#8823](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8823))
  ([3c9061b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/3c9061b49ec0ff888d5366360406b7ec6046af84)),
  closes
  [#8615](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8615)
- **content-block-horizontal:** introducing react wrapper
  ([#8828](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8828))
  ([4a30526](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/4a30526274fe2b14c536665aaefaba64fb999860)),
  closes
  [#8622](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8622)
- **image:** merge image-with-caption with regular image
  ([#8919](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8919))
  ([74689c1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/74689c1b638f5d14a8c9272c02dc63e761a6dd8b)),
  closes
  [#8839](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8839)
- **lightbox-media-viewer:** add carousel functionality
  ([#8757](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8757))
  ([c7e9d1c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/c7e9d1c79c588777e1dc8876f4635c55529fbfc4)),
  closes
  [#6372](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/6372)
- **logo-grid:** add logoCount and logoRatio props
  ([#8905](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8905))
  ([c519b06](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/c519b06d80acbbb0ba37c5f0414d1c8a49c87873)),
  closes
  [#8848](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8848)
- **pictogram-item:** react wrapper
  ([#8903](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8903))
  ([3b4a5c6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/3b4a5c6aecd3d1c3ca3edbb9d48bd563a90aa08d)),
  closes
  [#8651](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8651)
- **Quote:** quote react wrapper
  ([#8899](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8899))
  ([8065887](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/8065887b042172545ed1a4727f42c6acb34e48ce)),
  closes
  [#8652](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8652)
- **react-wrappers:** content-block-media/mixed
  ([#8817](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8817))
  ([2414662](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/commit/2414662abef93bdabf5981a3ce78b452b109a6df)),
  closes
  [#8623](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8623)
  [#8624](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/issues/8624)

# [1.19.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.19.0-rc.0...@carbon/ibmdotcom-web-components@1.19.0) (2022-05-20)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.19.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.18.1...@carbon/ibmdotcom-web-components@1.19.0-rc.0) (2022-05-06)

### Bug Fixes

- **callout-quote:** add ArrowRight icon import to codesandbox example
  ([#8749](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8749))
  ([053ca30](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/053ca30))
- **cloud-masthead:** revert - replace cookie auth with window object status
  ([#8792](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8792))
  ([766d470](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/766d470))
- **content-item-horizontal:** update wrapper story and readme
  ([#8724](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8724))
  ([36478d7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/36478d7)),
  closes
  [#7268](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7268)
- **cta-section-content-items:** missing lightbox video player
  ([#8777](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8777))
  ([335af95](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/335af95)),
  closes
  [#8306](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8306)
- **github-actions:** remove xvfb for e2e integration tests
  ([#8718](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8718))
  ([9bab468](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9bab468))
- **leadspace:** align stories and documentation for wc and wrapper
  ([#8750](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8750))
  ([a8047cd](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a8047cd)),
  closes
  [#7150](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7150)
- **pricing-table:** use correct subheader bottom padding
  ([#8699](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8699))
  ([8c8be5e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8c8be5e)),
  closes
  [#8694](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8694)

### Features

- **content-block/item:** introducing react wrappers
  ([#8771](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8771))
  ([f3e12bc](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/f3e12bc)),
  closes
  [#8626](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8626)
  [#8631](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8631)
- **cta:** add react wrapper
  ([#8805](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8805))
  ([cf66a30](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/cf66a30))
- **expressive-modal:** created react wrapper
  ([#8806](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8806))
  ([6af5ad8](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/6af5ad8))
- **image/with-caption:** add wrapper stories and codesandbox
  ([#8723](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8723))
  ([a958ab0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a958ab0)),
  closes
  [#8641](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8641)
  [#8640](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8640)
- **react-wrapper:** introduces `content-group/section` wrapper
  ([#8787](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8787))
  ([9b20c83](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9b20c83))
- **react-wrapper:** introduces `feature-card`
  ([#8807](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8807))
  ([d661add](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/d661add)),
  closes
  [#8637](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8637)
- **sticky header utility:** update storybook story & remove old dotcom-shell
  code
  ([#8684](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8684))
  ([136a610](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/136a610)),
  closes
  [#8486](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8486)
  [#8472](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8472)
  [#8434](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8434)

## [1.18.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.18.0...@carbon/ibmdotcom-web-components@1.18.1) (2022-05-04)

### Bug Fixes

- **tabs-extended & table-of-contents:** ensure DOM updates are handled
  ([#8767](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8767))
  ([c2db623](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/c2db623)),
  closes
  [#8751](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8751)

# [1.18.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.18.0-rc.1...@carbon/ibmdotcom-web-components@1.18.0) (2022-04-25)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.18.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.18.0-rc.0...@carbon/ibmdotcom-web-components@1.18.0-rc.1) (2022-04-21)

### Bug Fixes

- **vendor:** fix to pull direct source for internal vendor packages
  ([#8734](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8734))
  ([be94613](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/be94613))

# [1.18.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.16.0...@carbon/ibmdotcom-web-components@1.18.0-rc.0) (2022-04-11)

### Bug Fixes

- **axe-core:** resolved accessibility errors
  ([#8453](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8453))
  ([8366418](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8366418)),
  closes
  [#8351](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8351)
  [#8353](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8353)
- **background-media:** Leadspace search - with image and Card section offset
  background image
  ([#8673](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8673))
  ([a7dc98a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a7dc98a)),
  closes
  [#8308](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8308)
- **browserstack:** add axe-core npm dependencies
  ([#8354](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8354))
  ([757514b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/757514b))
- **card-group:** fix grid mode knob and prevent incorrect border colors
  ([#8373](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8373))
  ([815ed71](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/815ed71))
- **card-group:** prevent extra top "borders" in Safari
  ([#8320](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8320))
  ([ee94839](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ee94839))
- **card-in-card:** ensure that the card image is clickable
  ([#8361](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8361))
  ([487e8e9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/487e8e9))
- **card-pictogram:** show body copy on both pictogram positions
  ([#8359](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8359))
  ([96f027f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/96f027f))
- **carousel:** apply same height function to heading used in cds-card-cta
  ([#8336](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8336))
  ([a7f11f6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a7f11f6))
- **cloud-masthead:** remove extra spacing from masthead
  ([#8451](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8451))
  ([6793b47](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/6793b47))
- **content-block-horizontal:** ensure border attribute returns correctly
  ([#8382](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8382))
  ([49387fb](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/49387fb))
- **cta-section:** [CTA section - with content items]: Pictograms have extra
  spacing
  ([#8457](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8457))
  ([75e1c15](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/75e1c15))
- **deps:** update dependency @carbon/layout to v10.37.0
  ([#8405](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8405))
  ([a1b5292](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a1b5292))
- **deps:** update dependency @carbon/telemetry to v0.1.0
  ([#8481](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8481))
  ([2a7a0c6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/2a7a0c6))
- **deps:** update dependency carbon-components to v10.54.0
  ([#8408](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8408))
  ([588981c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/588981c))
- **deps:** update dependency carbon-components to v10.55.1
  ([#8483](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8483))
  ([579f9a4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/579f9a4))
- **e2e:** fix to fixtures in e2e integration tests
  ([#8350](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8350))
  ([47e207c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/47e207c))
- **filter-panel:** return focus to selected elements
  ([#8492](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8492))
  ([5db2f07](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/5db2f07))
- **filter-panel:** update heading when knob changes
  ([#8362](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8362))
  ([1a1079b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1a1079b))
- **leaving-ibm:** provide attribute to trigger modal
  ([#8583](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8583))
  ([409224a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/409224a))
- **masthead:** fix search combobox `aria-expanded` value
  ([#8662](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8662))
  ([28d4407](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/28d4407)),
  closes
  [#8473](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8473)
- **masthead:** remove extra spacing above masthead
  ([#8452](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8452))
  ([4cadff9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/4cadff9))
- **rollup:** use non-hash filenames for CDN chunk files
  ([#8608](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8608))
  ([6f6d525](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/6f6d525))
- **table-of-contents:** fixing mobile issues
  ([#8553](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8553))
  ([194bb92](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/194bb92)),
  closes
  [#8271](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8271)
  [#8552](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8552)
- **table-of-contents:** Let VO interact with the destination content
  ([#8253](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8253))
  ([c8f4c56](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/c8f4c56))
- **Tabs & Tabs extended with media:** adjust the layout to align with the
  defined grid
  ([#8394](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8394))
  ([895be5b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/895be5b))
- **tabs-extended:** change anchor-based tabs to button-based tabs
  ([#8365](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8365))
  ([2225471](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/2225471)),
  closes
  [#8357](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8357)
- **various modals:** address focus trapping issues
  ([#8232](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8232))
  ([af2a7af](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/af2a7af)),
  closes
  [#8146](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8146)
  [#7852](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7852)
- **video-player:** ensure only automatic thumbnails get updated.
  ([#8680](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8680))
  ([3c9b00b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/3c9b00b)),
  closes
  [#8658](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8658)

### Features

- **accessibility-testing:** introduce cypress-axe-core
  ([#8233](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8233))
  ([48fb0f5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/48fb0f5)),
  closes
  [#8063](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8063)
- **filter-panel:** add view all button for filter groups
  ([#8258](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8258))
  ([d1ecf59](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/d1ecf59)),
  closes
  [#7405](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7405)
- **masthead:** add `skip-to-content` web component
  ([#8677](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8677))
  ([abe0097](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/abe0097)),
  closes
  [#8355](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8355)
- **pictogram-item:** Allow for changing of Pictogram color
  ([#8682](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8682))
  ([eedff89](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/eedff89)),
  closes
  [#8603](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8603)
- **pricing-table:** create pricing table component
  ([#8674](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8674))
  ([28e3d72](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/28e3d72))
- **structured-list:** extend component from carbon-web-components
  ([#8493](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8493))
  ([0027943](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/0027943)),
  closes
  [#8388](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8388)
- **toc:** add an event to trigger harvesting of anchor tags
  ([#8329](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8329))
  ([4c2540b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/4c2540b))
- **universal-banner:** introducing component
  ([#8237](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8237))
  ([58d7bb1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/58d7bb1)),
  closes
  [#6814](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6814)

## [1.17.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.17.0...@carbon/ibmdotcom-web-components@1.17.1) (2022-04-01)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.17.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.17.0-rc.1...@carbon/ibmdotcom-web-components@1.17.0) (2022-03-28)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.17.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.17.0-rc.0...@carbon/ibmdotcom-web-components@1.17.0-rc.1) (2022-03-17)

### Bug Fixes

- **plex:** replace `gstatic` font references with akamai
  ([#8502](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8502))
  ([e0b3a51](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/e0b3a51))

### Features

- **scrolling-utility:** Add new utility to mimic dotcom-shell functionality
  ([#8434](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8434))
  ([d06b45a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/d06b45a))

# [1.17.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.16.0...@carbon/ibmdotcom-web-components@1.17.0-rc.0) (2022-03-16)

### Bug Fixes

- **browserstack:** add axe-core npm dependencies
  ([#8354](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8354))
  ([757514b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/757514b))
- **card-group:** fix grid mode knob and prevent incorrect border colors
  ([#8373](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8373))
  ([815ed71](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/815ed71))
- **card-group:** prevent extra top "borders" in Safari
  ([#8320](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8320))
  ([ee94839](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ee94839))
- **card-in-card:** ensure that the card image is clickable
  ([#8361](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8361))
  ([487e8e9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/487e8e9))
- **card-pictogram:** show body copy on both pictogram positions
  ([#8359](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8359))
  ([96f027f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/96f027f))
- **carousel:** apply same height function to heading used in cds-card-cta
  ([#8336](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8336))
  ([a7f11f6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a7f11f6))
- **cloud-masthead:** remove extra spacing from masthead
  ([#8451](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8451))
  ([6793b47](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/6793b47))
- **content-block-horizontal:** ensure border attribute returns correctly
  ([#8382](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8382))
  ([49387fb](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/49387fb))
- **cta-section:** [CTA section - with content items]: Pictograms have extra
  spacing
  ([#8457](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8457))
  ([75e1c15](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/75e1c15))
- **deps:** update dependency @carbon/layout to v10.37.0
  ([#8405](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8405))
  ([a1b5292](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a1b5292))
- **deps:** update dependency carbon-components to v10.54.0
  ([#8408](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8408))
  ([588981c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/588981c))
- **e2e:** fix to fixtures in e2e integration tests
  ([#8350](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8350))
  ([47e207c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/47e207c))
- **filter-panel:** update heading when knob changes
  ([#8362](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8362))
  ([1a1079b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1a1079b))
- **masthead:** remove extra spacing above masthead
  ([#8452](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8452))
  ([4cadff9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/4cadff9))
- **table-of-contents:** Let VO interact with the destination content
  ([#8253](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8253))
  ([c8f4c56](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/c8f4c56))
- **tabs-extended:** change anchor-based tabs to button-based tabs
  ([#8365](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8365))
  ([2225471](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/2225471)),
  closes
  [#8357](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8357)
- **various modals:** address focus trapping issues
  ([#8232](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8232))
  ([af2a7af](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/af2a7af)),
  closes
  [#8146](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8146)
  [#7852](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7852)

### Features

- **accessibility-testing:** introduce cypress-axe-core
  ([#8233](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8233))
  ([48fb0f5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/48fb0f5)),
  closes
  [#8063](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8063)
- **filter-panel:** add view all button for filter groups
  ([#8258](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8258))
  ([d1ecf59](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/d1ecf59)),
  closes
  [#7405](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7405)
- **toc:** add an event to trigger harvesting of anchor tags
  ([#8329](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8329))
  ([4c2540b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/4c2540b))
- **universal-banner:** introducing component
  ([#8237](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8237))
  ([58d7bb1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/58d7bb1)),
  closes
  [#6814](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6814)

# [1.16.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.16.0-rc.3...@carbon/ibmdotcom-web-components@1.16.0) (2022-02-28)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.16.0-rc.3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.16.0-rc.2...@carbon/ibmdotcom-web-components@1.16.0-rc.3) (2022-02-25)

### Bug Fixes

- **rollup:** fix to named exports declaration for marked dependency
  ([#8384](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8384))
  ([e8fae65](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/e8fae65))

# [1.16.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.16.0-rc.1...@carbon/ibmdotcom-web-components@1.16.0-rc.2) (2022-02-24)

### Bug Fixes

- **cypress:** adding back plugins file
  ([#8280](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8280))
  ([24dcf25](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/24dcf25))

# [1.16.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.16.0-rc.0...@carbon/ibmdotcom-web-components@1.16.0-rc.1) (2022-02-14)

### Bug Fixes

- **card-in-card:** add null check for card-in-card-image
  ([#8191](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8191))
  ([4289269](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/4289269))
- **cloud-masthead:** replace cookie auth with window object status
  ([#8149](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8149))
  ([1dc66b7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1dc66b7))
- **cloud-masthead:** update the services and utilities to use canary
  ([#8250](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8250))
  ([9a73de0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9a73de0))
- **content-block-mixed:** remove conflicting element IDs
  ([#8219](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8219))
  ([6ecdee9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/6ecdee9)),
  closes
  [#8011](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8011)
- **content-section:** update child elements alignment to the top
  ([#8182](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8182))
  ([4358e2d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/4358e2d)),
  closes
  [#7804](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7804)
- **deps:** fix to marked dependency issues
  ([#8172](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8172))
  ([c1bb7f5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/c1bb7f5))
- **deps:** update dependency carbon-components to v10.52.0
  ([#8209](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8209))
  ([3ec4a16](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/3ec4a16))
- **deps:** update dependency carbon-web-components to v1.21.0
  ([#8210](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8210))
  ([0261303](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/0261303))
- **feature-section-card-link:** remove incorrect role
  ([#8197](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8197))
  ([e68d4a1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/e68d4a1)),
  closes
  [#8010](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8010)
- **filter-panel:** return to original heading after clearing filters
  ([#8153](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8153))
  ([5e4dcdd](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/5e4dcdd)),
  closes
  [#8020](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8020)
- **footer:** change cypress intercept for translation to use raw data
  ([#8244](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8244))
  ([444b310](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/444b310))
- **footer:** stabilization of e2e tests
  ([#8241](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8241))
  ([7fddf06](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7fddf06))
- **leadspace-with-search:** refactor for correct styles to be added
  ([#8152](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8152))
  ([5e84f6f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/5e84f6f)),
  closes
  [#7781](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7781)
- **link-with-icon:** adjust left icon placement style & clean up
  ([#8238](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8238))
  ([0a0c5ea](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/0a0c5ea))
- **masthead:** change hasProfile to accept a string instead of boolean
  ([#8202](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8202))
  ([20de023](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/20de023))
- **tabs-extended:** add vertical arrow key support
  ([#8243](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8243))
  ([0b17c94](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/0b17c94)),
  closes
  [#7719](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7719)
- **video-player:** move focus to iframe after Kaltura embed
  ([#8181](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8181))
  ([c4f18c1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/c4f18c1)),
  closes
  [#8077](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8077)

### Features

- **cta:** optional video thumbnail
  ([#8200](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8200))
  ([929191c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/929191c)),
  closes
  [#7805](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7805)
- **filter-panel:** add view all button for filter groups
  ([#8188](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8188))
  ([6a55992](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/6a55992)),
  closes
  [#7405](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7405)
- **search-with-typeahead:** add scoped search support
  ([#8096](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8096))
  ([8a26e56](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8a26e56)),
  closes
  [#7627](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7627)

# [1.16.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.15.0...@carbon/ibmdotcom-web-components@1.16.0-rc.0) (2022-02-01)

### Bug Fixes

- **a11y:** remove invalid role attribute to be a11y compliance
  ([#8157](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8157))
  ([e7a3b1a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/e7a3b1a))
- **card-cta:** adjusting the conditional aria-label video duration
  ([#8145](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8145))
  ([bcf3a4d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/bcf3a4d))
- **card-in-card:** prevent new tab from opening twice on Firefox
  ([#8072](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8072))
  ([dee1a57](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/dee1a57))
- **codesandbox:** fixed duplicate workspace names
  ([683d5c0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/683d5c0))
- **content-item-horizontal-thumbnail:** adjust mobile spacing
  ([#8067](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8067))
  ([dc2a715](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/dc2a715))
- **cta:** add imports to be able to render cdn files
  ([#8156](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8156))
  ([b71f989](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b71f989))
- **cta-section:** add background color
  ([#8144](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8144))
  ([badcf44](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/badcf44)),
  closes
  [#7798](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7798)
- **deps:** update dependency @carbon/layout to v10.35.0
  ([#8120](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8120))
  ([f0f8b05](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/f0f8b05))
- **deps:** update dependency carbon-components to v10.51.0
  ([#8125](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8125))
  ([594594d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/594594d))
- **e2e:** mock ibm-common.js in e2e tests
  ([#8147](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8147))
  ([a32b3e5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a32b3e5))
- **left-nav:** fix expanded menu section focus trapping
  ([#8074](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8074))
  ([5ea1260](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/5ea1260)),
  closes
  [#4776](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4776)
- **masthead:** add padding top to masthead-composite & cloud-masthead-container
  ([#8068](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8068))
  ([ef58349](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ef58349))
- **table-of-contents:** fix erroneous heading check
  ([#8059](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8059))
  ([d3b7cc0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/d3b7cc0)),
  closes
  [#7663](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7663)
- **tabs-extended:** tooltip calculation
  ([#8099](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8099))
  ([c56be11](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/c56be11)),
  closes
  [#8098](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8098)
- **video:** use component width to build video thumbnail
  ([#7914](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7914))
  ([1cb82ee](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1cb82ee)),
  closes
  [#7660](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7660)

### Features

- **leadspace:** add support for background-media usage
  ([#7773](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7773))
  ([276bc73](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/276bc73)),
  closes
  [#7148](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7148)
- **masthead:** add grouped search support
  ([#8004](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8004))
  ([7235567](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7235567)),
  closes
  [#7822](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7822)

# [1.15.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.15.0-rc.1...@carbon/ibmdotcom-web-components@1.15.0) (2022-01-31)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.15.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.15.0-rc.0...@carbon/ibmdotcom-web-components@1.15.0-rc.1) (2022-01-24)

### Bug Fixes

- **dotcom-shell:** stop intersection logic if modal is open
  ([#8083](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8083))
  ([defe120](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/defe120)),
  closes
  [#8078](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8078)
- **feature-section:** responsive card styles
  ([#8104](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8104))
  ([1ffadf5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1ffadf5)),
  closes
  [#8103](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8103)
- **locale-modal:** fix focus trapping
  ([#8089](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8089))
  ([92858a4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/92858a4)),
  closes
  [#8086](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8086)
- **masthead:** ensure sectionUrl is passed in and has default value
  ([#8084](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8084))
  ([7020394](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7020394)),
  closes
  [#8082](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8082)
- **static-card:** react wrapper story not showing
  ([#8106](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8106))
  ([e01681f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/e01681f)),
  closes
  [#8105](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8105)

# [1.15.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.14.1...@carbon/ibmdotcom-web-components@1.15.0-rc.0) (2022-01-18)

### Bug Fixes

- **browserstack:** add missing dependency ws
  ([#8006](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8006))
  ([875ad0f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/875ad0f))
- **card:** announce content change on keyboard focus
  ([#8031](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8031))
  ([8e8abbb](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8e8abbb)),
  closes
  [#7899](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7899)
  [#7900](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7900)
  [#7900](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7900)
- **card:** ensure copy can render markdown
  ([#7871](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7871))
  ([7b35d2d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7b35d2d)),
  closes
  [#7481](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7481)
- **card-group:** update storybook
  ([#7924](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7924))
  ([26285d6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/26285d6)),
  closes
  [#6338](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6338)
- **card-section-carousel:** update carousel width
  ([#7940](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7940))
  ([91c92cc](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/91c92cc)),
  closes
  [#7767](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7767)
- **card-section-image:** fix to image check in e2e tests
  ([#7897](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7897))
  ([08eea4f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/08eea4f)),
  closes
  [#7880](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7880)
- **carousel:** add null check for carousel same height method
  ([#7769](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7769))
  ([ee6882c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ee6882c))
- **ContentBlockHorizontal:** add border-bottom option & knob
  ([#7832](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7832))
  ([af04dfd](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/af04dfd)),
  closes
  [#7640](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7640)
- **cta-section:** ensure buttons are not allowed as cta types
  ([#7782](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7782))
  ([61ea69e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/61ea69e)),
  closes
  [#7439](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7439)
- **cta-section:** use correct bottom spacing and spacing between item rows
  ([#7764](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7764))
  ([ab025c2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ab025c2))
- **deps:** update dependency @carbon/layout to v10.34.0
  ([#7906](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7906))
  ([a29e414](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a29e414))
- **feature-card:** make entire card clickable on mobile viewports
  ([#7853](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7853))
  ([4df5f68](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/4df5f68)),
  closes
  [#7806](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7806)
- **feature-cta:** add wait to test
  ([#7992](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7992))
  ([4fc3854](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/4fc3854))
- **karma-accessibility-checker:** errors from stories
  ([#8012](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/8012))
  ([e0d86a1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/e0d86a1))
- **leadspace:** fix gradient rotation for leadspace centered
  ([#7777](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7777))
  ([b4f1200](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b4f1200)),
  closes
  [#7573](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7573)
- **localemodal:** disable region button when no countries present
  ([#7840](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7840))
  ([927c32e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/927c32e)),
  closes
  [#7831](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7831)
- **masthead:** account for platform name in active item logic
  ([#7890](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7890))
  ([6bb7703](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/6bb7703))
- **masthead:** align react and wc mobile menu styles
  ([#7925](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7925))
  ([d7bc1d0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/d7bc1d0)),
  closes
  [#7116](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7116)

### Features

- **card-pictogram:** add design updates to improve mobile accessibility & hover
  interactions
  ([#7795](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7795))
  ([694a227](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/694a227))
- **karma-accessibility-checker:** add to web components
  ([#7997](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7997))
  ([5ac82c6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/5ac82c6)),
  closes
  [#7599](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7599)
- **masthead:** hide and show upon scroll on mobile
  ([#7982](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7982))
  ([630172b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/630172b)),
  closes
  [#6046](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6046)

## [1.14.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.14.1-rc.0...@carbon/ibmdotcom-web-components@1.14.1) (2021-12-13)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

## [1.14.1-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.14.0...@carbon/ibmdotcom-web-components@1.14.1-rc.0) (2021-12-09)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.14.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.13.0-rc.0...@carbon/ibmdotcom-web-components@1.14.0) (2021-12-01)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.13.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.13.0-rc.0...@carbon/ibmdotcom-web-components@1.13.0) (2021-12-01)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.13.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.12.0...@carbon/ibmdotcom-web-components@1.13.0-rc.0) (2021-11-24)

### Bug Fixes

- **browserstack:** add `cypress-wait-until` for browserstack automate
  ([#7586](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7586))
  ([b351f4f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b351f4f))
- **browserstack:** various browserstack e2e test fixes
  ([#7592](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7592))
  ([b9cb7f9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b9cb7f9))
- **card:** added text wrapping to cta text
  ([#7451](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7451))
  ([5cf7ef3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/5cf7ef3)),
  closes
  [#6935](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6935)
- **card:** update storybook knobs
  ([#7665](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7665))
  ([88ff4d3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/88ff4d3)),
  closes
  [#5651](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5651)
- **carousel:** prevent scrolling to empty page & ensure scrolling to focused
  item's page
  ([#7733](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7733))
  ([cdc6fb4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/cdc6fb4))
- **content-item-horizontal:** use accessible focus order
  ([#7528](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7528))
  ([07da36c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/07da36c))
- **digitalData:** add `globalInit` function to `dotcom-shell-composite`
  ([#7714](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7714))
  ([9f5203d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9f5203d))
- **feature-card:** correct icon display in Safari
  ([#7653](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7653))
  ([9940217](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9940217))
- **leaving-ibm:** update open attribute; fixes
  [#7740](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7740)
  ([#7742](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7742))
  ([9685ee9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9685ee9))
- **masthead:** add z-index value to address overlapping issue seen within the
  Drupal
  ([#7691](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7691))
  ([1fcadde](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1fcadde))
- **masthead:** display L0 nav with L1 when scrolling up
  ([#7591](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7591))
  ([a5bb87e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a5bb87e))
- **Masthead:** add optional chaining to root.location to remove error in NextJS
  when rendering server-side
  ([#7681](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7681))
  ([845cf31](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/845cf31)),
  closes
  [#7678](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7678)

### Features

- **background-media:** add support for background videos
  ([#7533](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7533))
  ([129e382](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/129e382)),
  closes
  [#7500](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7500)
- **card:** add logo variant
  ([#7647](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7647))
  ([e0b60f3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/e0b60f3))
- **card:** create react wrapper story and codesandbox
  ([#7538](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7538))
  ([8aa629b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8aa629b)),
  closes
  [#7295](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7295)
- **card-group:** add react wrapper stories and example
  ([#7706](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7706))
  ([7858d99](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7858d99)),
  closes
  [#6905](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6905)
- **carousel-card-section-offset:** add print styles to Carousel and Card
  Section Offset
  ([#7649](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7649))
  ([aa44e88](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/aa44e88))
- **content-item-horizontal:** create featured media variant
  ([#7650](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7650))
  ([9a274ac](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9a274ac))
- **Layout:** remove Layout component and switch to style mixins
  ([#7656](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7656))
  ([7d2aba1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7d2aba1)),
  closes
  [#7327](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7327)
- **leadspace & button group:** add print friendly styles
  ([#7608](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7608))
  ([8d0eea3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8d0eea3))
- **masthead:** ensure active l1 item is seen on load
  ([#7655](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7655))
  ([4823109](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/4823109)),
  closes
  [#6473](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6473)
- **masthead:** scroll to active menu item on L0
  ([#7690](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7690))
  ([7f81671](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7f81671)),
  closes
  [#6473](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6473)
  [#7655](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7655)

# [1.12.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.12.0-rc.2...@carbon/ibmdotcom-web-components@1.12.0) (2021-11-10)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.12.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.12.0-rc.1...@carbon/ibmdotcom-web-components@1.12.0-rc.2) (2021-11-04)

### Bug Fixes

- **search-with-typeahead:** remove focusOut code
  ([b4c8172](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b4c8172))
- **search-with-typeahead:** remove focusout code
  ([#7596](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7596))
  ([a507d68](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a507d68)),
  closes
  [#7587](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7587)
  [#7200](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7200)

# [1.12.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.12.0-rc.0...@carbon/ibmdotcom-web-components@1.12.0-rc.1) (2021-11-03)

### Bug Fixes

- **search-with-typeahead:** fixed mobile focus bug
  ([#7589](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7589))
  ([7a59aea](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7a59aea)),
  closes
  [#7587](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7587)
  [#6321](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6321)

# [1.12.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.11.0...@carbon/ibmdotcom-web-components@1.12.0-rc.0) (2021-10-29)

### Bug Fixes

- **browserstack:** update cypress configs for browserstack
  ([#7543](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7543))
  ([6ff8ac1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/6ff8ac1))
- **card:** Update card styling & layout
  ([#7463](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7463))
  ([a420912](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a420912)),
  closes
  [#6229](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6229)
  [#6255](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6255)
- **card-cta:** apply hover effect to video thumbnail
  ([#7380](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7380))
  ([b22689c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b22689c))
- **card-section-carousel:** react wrapper story
  ([#7503](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7503))
  ([7c9789f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7c9789f))
- **carousel:** ensuring copy is aligned
  ([#7522](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7522))
  ([ecab536](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ecab536)),
  closes
  [#6412](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6412)
- **content-item-horizontal:** fixed grid issues
  ([#7361](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7361))
  ([15b89af](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/15b89af))
- **content-section:** expose content section
  ([#7351](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7351))
  ([42c64f5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/42c64f5)),
  closes
  [#6699](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6699)
- **cta:** fix video name & desc SB rendering issue
  ([#7382](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7382))
  ([beaf3f4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/beaf3f4))
- **cta-block:** fix medium breakpoint layout and spacing
  ([#7398](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7398))
  ([240e8de](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/240e8de))
- **filter-panel:** prevent accordion state resetting on input selection
  ([#7452](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7452))
  ([0a41071](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/0a41071)),
  closes
  [#6677](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6677)
  [#7441](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7441)
  [#6677](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6677)
- **footer:** address different style issues
  ([#7392](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7392))
  ([cad1915](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/cad1915)),
  closes
  [#7189](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7189)
- **leadspace with search:** sticky behavior not working
  ([#7517](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7517))
  ([9884ac0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9884ac0))
- **locale-modal:** fix to properly type in locale modal e2e tests
  ([#7477](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7477))
  ([cc8e573](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/cc8e573))
- **masthead-e2e:** update overflow test
  ([#7511](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7511))
  ([25fddcd](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/25fddcd))
- **quote:** Load Plex Serif font into Storybook previews
  ([#7437](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7437))
  ([4a5bf3e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/4a5bf3e))

### Features

- **filter-panel:** introducing react wrapper
  ([#7470](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7470))
  ([b828912](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b828912)),
  closes
  [#6644](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6644)
- **leadspace-with-search:** added sticky scroll functionality
  ([#7421](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7421))
  ([d79ffdd](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/d79ffdd)),
  closes
  [#6820](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6820)
- **storybook:** position elements to top left
  ([#7397](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7397))
  ([c6e8e22](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/c6e8e22)),
  closes
  [#6515](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6515)

# [1.11.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.11.0-rc.2...@carbon/ibmdotcom-web-components@1.11.0) (2021-10-18)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.11.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.11.0-rc.1...@carbon/ibmdotcom-web-components@1.11.0-rc.2) (2021-10-13)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.11.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.11.0-rc.0...@carbon/ibmdotcom-web-components@1.11.0-rc.1) (2021-10-12)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.11.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.10.0...@carbon/ibmdotcom-web-components@1.11.0-rc.0) (2021-10-08)

### Bug Fixes

- **button-group:** added documentation
  ([#7195](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7195))
  ([7cc16c8](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7cc16c8))
- **button-group:** refactor button group spacing rules
  ([#7330](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7330))
  ([6177276](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/6177276))
- **card:** add Tag group to the bottom of the card component
  ([#7315](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7315))
  ([02ab728](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/02ab728))
- **card cta:** Add video duration to aria-label if present
  ([#7323](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7323))
  ([4d74912](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/4d74912)),
  closes
  [#7288](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7288)
- **card-in-card:** add icon style for missing play icon and documentation
  around video variation and video title overriding
  ([#7342](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7342))
  ([58d6350](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/58d6350)),
  closes
  [#7341](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7341)
- **cloud-masthead:** adjust has-contact attribute to accept string
  ([#7322](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7322))
  ([ce66561](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ce66561))
- **cloud-masthead:** adjust the Profile icon to 20px
  ([#7207](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7207))
  ([c05fd38](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/c05fd38))
- **cloud-masthead:** API authentication method is not working on Cloud Docs dev
  application
  ([#7199](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7199))
  ([8b1f200](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8b1f200)),
  closes
  [#7181](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7181)
- **cloud-masthead:** ensure megamenu bottom graident sticks to bottom
  ([#7217](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7217))
  ([c430667](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/c430667)),
  closes
  [#7232](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7232)
- **cloud-masthead:** ensure megamenu closes when user clicks below it
  ([#7253](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7253))
  ([8ec77dd](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8ec77dd))
- **cloud-mega-menu:** adding missing hover bg color
  ([#7212](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7212))
  ([5382a90](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/5382a90))
- **content-block:** expose story
  ([#7294](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7294))
  ([af8eeb1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/af8eeb1)),
  closes
  [#6702](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6702)
- **content-group-horizontal:** deleted story content group horizontal
  ([#7192](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7192))
  ([194e65b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/194e65b))
- **content-item:** expose component in storybook
  ([#7233](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7233))
  ([43208ad](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/43208ad)),
  closes
  [#6700](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6700)
- **content-item-horizontal:** update styles and layout
  ([#7318](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7318))
  ([54b6d1e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/54b6d1e)),
  closes
  [#7264](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7264)
- **cta:** allow CTAs to set target attribute value
  ([#7286](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7286))
  ([370780b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/370780b)),
  closes
  [#7119](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7119)
- **cta-section:** use sans-serif font for statistics
  ([#7292](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7292))
  ([28e31b8](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/28e31b8))
- **featured-section:** adjust target new tab issue by extending cds-card-cta
  ([#7250](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7250))
  ([9fe5d78](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9fe5d78))
- **footer:** addressing accessibility issues
  ([#7214](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7214))
  ([602d4b5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/602d4b5)),
  closes
  [#7129](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7129)
- **footer:** react and web components storybooks fixed
  ([#7259](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7259))
  ([7a9ae86](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7a9ae86)),
  closes
  [#7201](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7201)
- **leadspace:** added the `short` variation to the storybook docs
  ([#7198](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7198))
  ([66755bc](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/66755bc)),
  closes
  [#7197](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7197)
- **leadspace:** allow lead space height to grow with content
  ([#7184](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7184))
  ([9271f6e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9271f6e)),
  closes
  [#7155](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7155)
  [#6336](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6336)
- **link-list:** remove video duration only for link list
  ([#7360](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7360))
  ([3002205](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/3002205)),
  closes
  [#6086](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6086)
  [/github.com/carbon-design-system/carbon-for-ibm-dotcom/pull/7342#issuecomment-938006980](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/issuecomment-938006980)
- **link-list:** update heading font size for video card
  ([#7289](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7289))
  ([c2c896a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/c2c896a)),
  closes
  [#6086](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6086)
- **locale-modal-composite:** set region item as invalid if locale not
  configured
  ([#7302](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7302))
  ([3fe20dc](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/3fe20dc)),
  closes
  [#6761](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6761)
- **masthead:** Close left-nav and megamenu when on clickout or escape
  ([#7161](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7161))
  ([b5bb210](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b5bb210)),
  closes
  [#7159](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7159)
- **masthead:** fix focus wrapping and menu-section paging
  ([#7223](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7223))
  ([237b3b9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/237b3b9)),
  closes
  [#6625](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6625)
- **masthead:** Improve masthead accessibility by removing menu-type roles.
  ([#7284](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7284))
  ([0270f52](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/0270f52)),
  closes
  [#4777](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4777)
  [#7128](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7128)
  [#7285](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7285)
- **search-with-typeahead:** Prevent search form closure on focusout
  ([#7200](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7200))
  ([ecb040b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ecb040b)),
  closes
  [#6321](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6321)
  [#7069](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7069)
  [#7069](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7069)
- **tab-extended:** remove tab content area padding + update demo content
  ([#7350](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7350))
  ([702812e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/702812e))
- **tabs-extended:** Add keyboard navigation
  ([#7188](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7188))
  ([af6c063](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/af6c063)),
  closes
  [#5816](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5816)
- **webpack:** adding splitchunk optimization for react storybook and upgrade
  terser plugin
  ([#7298](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7298))
  ([f8553fe](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/f8553fe))

### Features

- **card-cta:** allow video poster image to be turned off
  ([#7222](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7222))
  ([b828a9a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b828a9a)),
  closes
  [/github.com/carbon-design-system/carbon-for-ibm-dotcom-website/wiki/CTA#video-data-logic-2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/video-data-logic-2)
- **card-section-offset:** created react wrapper
  ([#7344](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7344))
  ([7f4482e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7f4482e)),
  closes
  [#6288](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6288)
- **cloud-masthead:** Provide Optional Redirect Prop to Cloud Masthead to
  support the Docs/KC team
  ([#7349](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7349))
  ([e30c36b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/e30c36b)),
  closes
  [#7337](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7337)
  [/github.ibm.com/Bluemix/docs-components-react/blob/235c94a48cf3d97279ed27353fc80313406fa5c6/src/components/DocsHeader/DocsHeader.js#L174](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/L174)
- **content-group:** expose content-group in storybook
  ([#7182](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7182))
  ([7a30258](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7a30258)),
  closes
  [#6701](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6701)
- **data-transpose:** changes in light reflect to shadow dom
  ([#7305](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7305))
  ([2c640ba](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/2c640ba)),
  closes
  [#6813](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6813)
- **data-transpose:** data attribute transpositions
  ([#7261](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7261))
  ([6d123b7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/6d123b7)),
  closes
  [#6813](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6813)
- **feature-section:** introducing react wrapper
  ([#7266](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7266))
  ([6996d0d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/6996d0d)),
  closes
  [#6290](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6290)
- **Image:** add `border` prop
  ([#7255](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7255))
  ([60942cf](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/60942cf)),
  closes
  [#6315](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6315)
  [#6529](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6529)
- **print-styles:** adding print styles to components
  ([#7260](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7260))
  ([a042f5e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a042f5e)),
  closes
  [#6808](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6808)
- **services:** translation and locale to handle `lc` only locales
  ([#7306](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7306))
  ([186e06f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/186e06f)),
  closes
  [#7168](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7168)

# [1.10.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.10.0-rc.2...@carbon/ibmdotcom-web-components@1.10.0) (2021-09-27)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.10.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.10.0-rc.1...@carbon/ibmdotcom-web-components@1.10.0-rc.2) (2021-09-24)

### Bug Fixes

- **cloud-masthead:** set masthead position to fixed on menu open
  ([#7247](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7247))
  ([227087f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/227087f))

# [1.10.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.10.0-rc.0...@carbon/ibmdotcom-web-components@1.10.0-rc.1) (2021-09-22)

### Bug Fixes

- **left-nav:** calculate offsetTop to set top of left-nav
  ([#7215](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7215))
  ([37ca44d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/37ca44d)),
  closes
  [#7211](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7211)

# [1.10.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.9.0...@carbon/ibmdotcom-web-components@1.10.0-rc.0) (2021-09-17)

### Bug Fixes

- **card-section-simple:** aligning component in storybook
  ([#7062](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7062))
  ([7f6451e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7f6451e)),
  closes
  [#5857](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5857)
- **cloud-masthead:** ensure that true is passed to the has-contact attribute
  ([#7107](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7107))
  ([52bce53](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/52bce53))
- **content-group-pictogram:** icon size fix and alignment
  ([#7086](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7086))
  ([3321d9e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/3321d9e))
- **cta-block:** clean up spacing
  ([#7157](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7157))
  ([cb235c7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/cb235c7)),
  closes
  [#5779](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5779)
- **feature-card:** resolve styling issues
  ([#7149](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7149))
  ([99775d1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/99775d1)),
  closes
  [#6424](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6424)
- **feature-card:** update stable selector
  ([#7146](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7146))
  ([28fca6b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/28fca6b)),
  closes
  [#6417](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6417)
  [/github.com/carbon-design-system/carbon-for-ibm-dotcom/blob/main/packages/react/src/components/FeatureCard/FeatureCard.js#L39-L42](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/L39-L42)
- **feature-card:** updating color tokens
  ([#7118](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7118))
  ([60eb023](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/60eb023)),
  closes
  [#6350](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6350)
- **footer:** expressive sunset cleanup
  ([#7103](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7103))
  ([4d54b7b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/4d54b7b)),
  closes
  [#7094](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7094)
- **footer:** update footer a11y labels
  ([#7042](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7042))
  ([adcef7e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/adcef7e)),
  closes
  [#6025](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6025)
- **Logo-grid:** changed the card heading style to expressive
  ([#7045](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7045))
  ([56978ee](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/56978ee)),
  closes
  [#6211](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6211)
- **masthead:** expressive sunset cleanup
  ([#7100](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7100))
  ([ac46dc5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ac46dc5)),
  closes
  [#7087](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7087)
- **masthead:** handle overflow tabbing
  ([#7085](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7085))
  ([8641ad2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8641ad2)),
  closes
  [#5894](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5894)
- **masthead:** remove aria-selected from menu items
  ([#7030](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7030))
  ([dacbc19](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/dacbc19)),
  closes
  [#6888](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6888)
- **masthead:** Wrap menu content when longer than the mobile or medium
  breakpoint
  ([#7126](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7126))
  ([a6762e7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a6762e7)),
  closes
  [#3518](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3518)
  [#4003](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4003)
- **search-with-typeahead:** Prevent focusOut on button click in safari
  ([#7069](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7069))
  ([ef6b9b7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ef6b9b7)),
  closes
  [#5920](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5920)
- **video-player:** set tabindex of 0 to cds-video-player
  ([#7105](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7105))
  ([9cb6aef](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9cb6aef))

### Features

- **content-block-simple:** add react wrapper
  ([#7095](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7095))
  ([e76240e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/e76240e))
- **content-group-banner:** create react wrapper
  ([#7115](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7115))
  ([80f37b6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/80f37b6)),
  closes
  [#5372](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5372)
- **CTA:** enabling custom video title
  ([#6983](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6983))
  ([37473d7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/37473d7)),
  closes
  [#6868](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6868)
  [#7033](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7033)
- **expressive-theme:** sunset of the expressive theme
  ([#7012](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7012))
  ([265f563](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/265f563))
- **leadspace:** add short variation
  ([#7026](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7026))
  ([a29c1af](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a29c1af)),
  closes
  [#6929](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6929)
- **lightbox-media-viewer:** title & description override
  ([#7083](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7083))
  ([4cf9bbc](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/4cf9bbc)),
  closes
  [#6878](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6878)
- **link-list-section:** create react wrapper
  ([#7162](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7162))
  ([b19a5e6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b19a5e6)),
  closes
  [#6732](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6732)
- **masthead:** Add a logic that highlights the current and parent menu items
  within the Masthead dropdown + Mega Menu based on the URL
  ([#6937](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6937))
  ([24c9624](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/24c9624)),
  closes
  [#6638](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6638)
- **table-of-contents:** introducing react wrapper
  ([#6998](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6998))
  ([ff8dfbe](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ff8dfbe)),
  closes
  [#5077](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5077)

## 1.23.3 (2021-09-01)

### Bug Fixes

- **table-of-contents:** prevent extra space above Table of Contents
  ([#6981](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6981))
  ([3e47c0a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/3e47c0a)),
  closes
  [#5577](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5577)

### Features

- **image:** support optional image borders
  ([#7035](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7035))
  ([f5817f8](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/f5817f8)),
  closes
  [#6528](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6528)

## 1.23.3-rc.0 (2021-09-01)

### Bug Fixes

- **cloud-masthead:** adjust the cookie to PROD ID & overlapping issue on v18 L1
  Nav
  ([#7037](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7037))
  ([8f6a4d0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8f6a4d0))
- **cloud-masthead:** set unique id for megamenu tabs instead of using title
  ([#7024](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7024))
  ([9008a53](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9008a53)),
  closes
  [#6975](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6975)

### Features

- **video-player-composite:** support image and caption overrides
  ([#7025](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7025))
  ([d2850a7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/d2850a7)),
  closes
  [#6195](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6195)

# [1.9.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.9.0-rc.3...@carbon/ibmdotcom-web-components@1.9.0) (2021-09-08)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.9.0-rc.3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.9.0-rc.2...@carbon/ibmdotcom-web-components@1.9.0-rc.3) (2021-09-07)

### Bug Fixes

- **image-with-caption:** update expressive modal prop to expressive-size
  ([#7071](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7071))
  ([a1efad2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a1efad2)),
  closes
  [#7073](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7073)

# [1.9.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.9.0-rc.1...@carbon/ibmdotcom-web-components@1.9.0-rc.2) (2021-09-02)

### Bug Fixes

- **dotcom-shell:** ensure locale modal opens with scrollbars on
  ([#7053](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7053))
  ([2ed205f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/2ed205f)),
  closes
  [#7050](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7050)

# [1.9.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.9.0-rc.0...@carbon/ibmdotcom-web-components@1.9.0-rc.1) (2021-09-02)

### Bug Fixes

- **cloud-masthead:** adjust the cookie to PROD ID & overlapping issue on v18 L1
  Nav
  ([#7037](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7037))
  ([#7043](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7043))
  ([40bec7a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/40bec7a))

# [1.9.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.8.2...@carbon/ibmdotcom-web-components@1.9.0-rc.0) (2021-08-27)

### Bug Fixes

- **background-media:** add generate react wrapper comment
  ([#6993](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6993))
  ([ff46fc1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ff46fc1))
- **card:** pictogram theme colors and heading font style
  ([#6990](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6990))
  ([da12df6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/da12df6)),
  closes
  [#6985](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6985)
  [#6959](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6959)
- **card-in-card:** create react wrapper
  ([#6920](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6920))
  ([9086cc5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9086cc5)),
  closes
  [#5339](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5339)
- **card-link:** create react wrapper and update tabs-extended wrapper
  ([#6992](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6992))
  ([ae9dc02](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ae9dc02)),
  closes
  [#6615](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6615)
- **cloud-masthead:** prevent masthead shifting on top of page
  ([#6947](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6947))
  ([933a89e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/933a89e)),
  closes
  [#6831](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6831)
- **content-item-horizontal:** create react wrapper
  ([#6903](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6903))
  ([a600476](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a600476)),
  closes
  [#5338](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5338)
- **cta-block:** adjust header padding values to spec
  ([#6907](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6907))
  ([71db2c3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/71db2c3)),
  closes
  [#6904](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6904)
- **cta-section:** create react wrapper
  ([#6973](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6973))
  ([ca9e75b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ca9e75b)),
  closes
  [#5222](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5222)
- **dotcom-shell:** ensure accurate ToC positioning, resolves
  [#6172](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6172)
  ([#6880](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6880))
  ([04b2973](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/04b2973))
- **filter-panel:** use correct element name
  ([#6913](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6913))
  ([fa7d925](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/fa7d925)),
  closes
  [#6912](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6912)
- **footer:** Remove role=complimentary from footer legal-nav
  ([#6967](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6967))
  ([877bff0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/877bff0)),
  closes
  [#6784](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6784)
- **footer:** Set cds-footer role to contentinfo
  ([#6964](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6964))
  ([8c4b25c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8c4b25c)),
  closes
  [#6890](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6890)
- **link-list-section:** Center align link list items in multi column layouts
  ([#6910](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6910))
  ([38adebc](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/38adebc)),
  closes
  [#6830](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6830)
- **masthead:** sticky behavior when l1 is present
  ([#6838](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6838))
  ([179fb10](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/179fb10))
- **parcel:** removing sass build in parcel for content-block-card-static
  ([#6906](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6906))
  ([7f27394](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7f27394))
- **tabs-extended:** remove disabled label color override
  ([#6963](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6963))
  ([1832890](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1832890)),
  closes
  [#6939](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6939)
- **tabs-extended-media:** add react wrapper
  ([#6919](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6919))
  ([82f03b2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/82f03b2)),
  closes
  [#5395](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5395)

### Features

- **card-group:** change same height util to apply to whole group instead of per
  row
  ([#6900](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6900))
  ([24dc4c6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/24dc4c6))
- **card-group:** modify to allow Card link design pattern & allow CTA on Card
  Link
  ([#6934](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6934))
  ([14be07f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/14be07f)),
  closes
  [/github.com/carbon-design-system/carbon-for-ibm-dotcom-website/wiki/Tabs-extended#22](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/22)
- **card-link-copy:** adding optional copy
  ([#6839](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6839))
  ([04bdd94](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/04bdd94)),
  closes
  [/github.com/carbon-design-system/carbon-for-ibm-dotcom/blob/86e62a820d41f43fdd5ce7cb674b128e454c2b1a/packages/web-components/src/components/card/**stories**/card.stories.ts#L46](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/L46)
- **leadspace-with-search:** introducing component
  ([#6779](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6779))
  ([9d211c9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9d211c9)),
  closes
  [#6144](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6144)
  [#6145](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6145)
- **lightbox-media-viewer:** style updates
  ([#6881](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6881))
  ([78a2092](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/78a2092)),
  closes
  [#6386](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6386)
  [#6842](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6842)
- **masthead:** add custom profile login feature
  ([#6895](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6895))
  ([71de1f0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/71de1f0)),
  closes
  [#6263](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6263)
- **tab-extended-vertical:** add "Vertical" Orientation
  ([#6826](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6826))
  ([08bc40a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/08bc40a)),
  closes
  [/github.com/carbon-design-system/carbon-for-ibm-dotcom-website/wiki/Tabs-extended#22](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/22)
- **typescript:** upgrade to typescript v4.3.5
  ([#6943](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6943))
  ([04da1bb](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/04da1bb)),
  closes
  [#6792](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6792)

## [1.8.3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.8.3-rc.0...@carbon/ibmdotcom-web-components@1.8.3) (2021-09-01)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

## [1.8.3-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.8.2...@carbon/ibmdotcom-web-components@1.8.3-rc.0) (2021-09-01)

### Bug Fixes

- **cloud-masthead:** adjust the cookie to PROD ID & overlapping issue on v18 L1
  Nav
  ([#7037](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7037))
  ([8f6a4d0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8f6a4d0))

## [1.8.3-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.8.2...@carbon/ibmdotcom-web-components@1.8.3-rc.0) (2021-09-01)

### Bug Fixes

- **cloud-masthead:** adjust the cookie to PROD ID & overlapping issue on v18 L1
  Nav
  ([#7037](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/7037))
  ([8f6a4d0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8f6a4d0))

## [1.8.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.8.2-rc.0...@carbon/ibmdotcom-web-components@1.8.2) (2021-08-26)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

## [1.8.2-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.8.1...@carbon/ibmdotcom-web-components@1.8.2-rc.0) (2021-08-25)

### Bug Fixes

- **cloud-masthead-6956:** Safari text showing issue on cloud-top-nav-name
  ([#6962](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6962))
  ([efd6c07](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/efd6c07))

## [1.8.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.8.1-rc.0...@carbon/ibmdotcom-web-components@1.8.1) (2021-08-19)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

## [1.8.1-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.8.0...@carbon/ibmdotcom-web-components@1.8.1-rc.0) (2021-08-18)

### Bug Fixes

- **cloud-masthead-contact-btn:** change data-ibm-contact to contact-link
  ([#6915](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6915))
  ([257c2fe](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/257c2fe))

# [1.8.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.8.0-rc.3...@carbon/ibmdotcom-web-components@1.8.0) (2021-08-16)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.8.0-rc.3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.8.0-rc.2...@carbon/ibmdotcom-web-components@1.8.0-rc.3) (2021-08-12)

### Bug Fixes

- **video-player:** set correct attribute name and state
  ([#6877](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6877))
  ([fc53cce](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/fc53cce)),
  closes
  [#6869](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6869)

# [1.8.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.8.0-rc.1...@carbon/ibmdotcom-web-components@1.8.0-rc.2) (2021-08-11)

### Bug Fixes

- **masthead:** remove cloud masthead position fixing code
  ([#6864](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6864))
  ([fcdbcd8](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/fcdbcd8))

# [1.8.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.8.0-rc.0...@carbon/ibmdotcom-web-components@1.8.0-rc.1) (2021-08-10)

### Bug Fixes

- **cloud-masthead:** set position of masthead to fixed when expanded
  ([#6836](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6836))
  ([89ae56e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/89ae56e)),
  closes
  [#6831](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6831)
- **masthead:** flip megamenu link arrow icons in rtl
  ([#6835](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6835))
  ([ab45960](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ab45960)),
  closes
  [issue#6831](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6831)

# [1.8.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.7.0...@carbon/ibmdotcom-web-components@1.8.0-rc.0) (2021-08-06)

### Bug Fixes

- **footer:** remove redux langDisplay
  ([#6770](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6770))
  ([069bbe3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/069bbe3)),
  closes
  [#6709](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6709)
- **lead-space:** fix to the lead space code sandbox example
  ([#6806](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6806))
  ([53c72e3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/53c72e3))
- **link-with-icon:** add icon line wrap behavior by default
  ([#6812](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6812))
  ([77a673f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/77a673f)),
  closes
  [#5705](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5705)
- **web-components:** upgrade rollup to v2
  ([#6788](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6788))
  ([f9d7250](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/f9d7250))

### Features

- **loadNonLatinPlex:** introduce loadNonLatinPlex utility
  ([#6802](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6802))
  ([d312016](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/d312016))
- **search-with-typeahead:** introducing component
  ([#6731](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6731))
  ([957a17c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/957a17c)),
  closes
  [#6143](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6143)
  [#6144](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6144)

# 1.12.0-beta.64.108 (2021-07-30)

### Bug Fixes

- **card:** update accessibility
  ([#6642](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6642))
  ([228b720](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/228b720)),
  closes
  [#6693](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6693)
  [#6596](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6596)
  [#6281](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6281)
  [#6512](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6512)
  [#5504](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5504)
  [#6005](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6005)
  [#4614](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4614)
  [#4714](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4714)
- **card-section-offset:** update to use card-cta-footer
  ([#6734](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6734))
  ([d6bbf0a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/d6bbf0a)),
  closes
  [#6733](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6733)
- **content-group-horizontal:** multiple style bugs
  ([#6494](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6494))
  ([9b4c0cc](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9b4c0cc))
- **locale-modal:** set region item to be tabbable for voiceover
  ([#6735](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6735))
  ([0ba339e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/0ba339e)),
  closes
  [#6077](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6077)
- **megamenu:** remove overflow auto
  ([#6751](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6751))
  ([d362763](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/d362763)),
  closes
  [#6752](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6752)
- **rtl:** fix to not have rtlcss styles get parsed out
  ([#6729](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6729))
  ([67b6132](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/67b6132)),
  closes
  [#6697](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6697)
- **table-of-contents:** compensate for masthead on scroll up
  ([#6730](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6730))
  ([ff6c4ca](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ff6c4ca)),
  closes
  [#6463](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6463)
- **tabs-extended:** display tooltip on truncated tab focus
  ([#6736](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6736))
  ([721e805](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/721e805)),
  closes
  [#6233](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6233)
  [#6155](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6155)

### Features

- **leadspace:** introduce web components react wrapper
  ([#6725](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6725))
  ([15f389b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/15f389b))

# [1.7.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.7.0-rc.2...@carbon/ibmdotcom-web-components@1.7.0) (2021-07-26)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.7.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.7.0-rc.1...@carbon/ibmdotcom-web-components@1.7.0-rc.2) (2021-07-23)

### Bug Fixes

- **cloud-masthead:** hc-2086 properly form request return object
  ([#6714](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6714))
  ([d1d5a47](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/d1d5a47)),
  closes
  [#6703](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6703)
- **rtl:** add codesandbox example for cloud masthead
  ([#6713](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6713))
  ([ce7d5a3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ce7d5a3))

# [1.7.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.7.0-rc.0...@carbon/ibmdotcom-web-components@1.7.0-rc.1) (2021-07-21)

### Bug Fixes

- **cta-card:** updating `video-cta-composite` to match new API
  ([#6683](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6683))
  ([95fa102](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/95fa102)),
  closes
  [#6674](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6674)
- **overflow:** ensure overflow looks and works properly in RTL
  ([#6681](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6681))
  ([0fb254a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/0fb254a)),
  closes
  [#6672](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6672)

### Features

- **env:** adding rtl staging environments
  ([#6684](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6684))
  ([56b813b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/56b813b))

# [1.7.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.6.0...@carbon/ibmdotcom-web-components@1.7.0-rc.0) (2021-07-16)

### Bug Fixes

- **card-in-card:** update z-index and various styles
  ([#6603](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6603))
  ([c4023d9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/c4023d9)),
  closes
  [#6602](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6602)
- **cloud-masthead:** Cloud Masthead + Mega Menu design enhancement follow up
  fixes
  ([#6631](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6631))
  ([970c626](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/970c626))
- **cta-block:** remove margin top from video container
  ([#6641](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6641))
  ([2deac94](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/2deac94)),
  closes
  [#6414](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6414)
- **e2e:** added timeout for render time on CI
  ([#6559](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6559))
  ([b95a636](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b95a636)),
  closes
  [#6251](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6251)
- **layout:** wrapping layout story in 12 columns grid
  ([#6353](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6353))
  ([ddf6f5e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ddf6f5e)),
  closes
  [#5793](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5793)
- **link-with-icon:** fixes layout styles
  ([#6479](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6479))
  ([664912d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/664912d)),
  closes
  [#6464](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6464)
- **locale-modal:** set locale modal to not disappear on mobile keyboard
  ([#6628](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6628))
  ([806a94d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/806a94d)),
  closes
  [#6076](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6076)
- **masthead:** fixes various masthead styles
  ([#6491](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6491))
  ([560ba34](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/560ba34)),
  closes
  [#6398](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6398)
  [#6399](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6399)
  [#6403](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6403)
  [#6404](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6404)
  [#6410](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6410)
  [#6411](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6411)
  [#6418](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6418)
  [#6419](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6419)
  [#6398](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6398)
  [#6399](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6399)
  [#6403](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6403)
  [#6404](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6404)
  [#6410](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6410)
  [#6411](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6411)
  [#6418](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6418)
  [#6419](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6419)
- **masthead:** set text wrapping for menu dropdown items
  ([#6640](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6640))
  ([1a8b77a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1a8b77a))
- **playwright:** removal of playwright and integration tests
  ([#6613](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6613))
  ([13825e4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/13825e4))

### Features

- **background-media:** add "Background media" UI component
  ([#6548](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6548))
  ([b7ade47](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b7ade47))
- **card-section-offset:** create component
  ([#6632](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6632))
  ([d42d4bf](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/d42d4bf)),
  closes
  [#6241](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6241)
- **cloud-masthead:** HC-1993 Expose a new authentication checking method for
  the docs/console team
  ([#6416](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6416))
  ([7e3b5f3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7e3b5f3))
- **content-block-horizontal:** name change and deprecation
  ([#6489](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6489))
  ([cdfca6b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/cdfca6b)),
  closes
  [#5869](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5869)
- **filter panel:** update accessibility and fixing styles package
  ([#6654](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6654))
  ([2ffa595](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/2ffa595))
- **filter-panel:** introduce filter panel component
  ([#6443](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6443))
  ([55b977a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/55b977a))
- **left-nav:** refactor into left-nav-sections and include animations
  ([#6393](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6393))
  ([17a70e4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/17a70e4)),
  closes
  [#4831](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4831)
  [#6209](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6209)
  [#5135](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5135)
- **masthead:** globalization support
  ([#6586](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6586))
  ([4d94e15](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/4d94e15))

# [1.6.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.6.0-rc.2...@carbon/ibmdotcom-web-components@1.6.0) (2021-07-06)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.6.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.6.0-rc.1...@carbon/ibmdotcom-web-components@1.6.0-rc.2) (2021-07-02)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.6.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.6.0-rc.0...@carbon/ibmdotcom-web-components@1.6.0-rc.1) (2021-06-29)

### Bug Fixes

- **card-static:** cta link not working in safari
  ([#6506](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6506))
  ([b873e77](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b873e77))

# [1.6.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.5.0-beta.61.29...@carbon/ibmdotcom-web-components@1.6.0-rc.0) (2021-06-25)

### Bug Fixes

- **card-group:** fix offset and optional gradient
  ([#6435](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6435))
  ([1a3924a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1a3924a)),
  closes
  [#6016](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6016)
- **cdn:** enable CSS custom properties in CDN artifacts
  ([#6433](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6433))
  ([d224759](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/d224759))
- **cdn:** fix to properly pass in feature flags into rollup config
  ([#6458](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6458))
  ([f9da958](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/f9da958)),
  closes
  [#6447](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6447)
- **cloud-megamenu:** modify regex to only remove punctuation special characters
  ([#6451](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6451))
  ([b69946b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b69946b)),
  closes
  [#6340](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6340)
- **cta:** aligned feature card stories
  ([#6301](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6301))
  ([f87a172](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/f87a172)),
  closes
  [#5542](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5542)
- **cta-block:** added padding on mobile breakpoint
  ([#6330](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6330))
  ([8e949a8](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8e949a8))
- **link-list:** remove border hang
  ([#6223](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6223))
  ([aa1e3b4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/aa1e3b4)),
  closes
  [#6128](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6128)
- **text-cta:** change handleSlotChange to use Event
  ([#6462](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6462))
  ([dd7b2cd](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/dd7b2cd))

### Features

- **card:** ensure card footer is accessible with card static
  ([#6467](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6467))
  ([867cfa4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/867cfa4)),
  closes
  [#6280](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6280)
- **card-group:** add option for 2-4 cards per row
  ([#6367](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6367))
  ([940ec1e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/940ec1e)),
  closes
  [#5286](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5286)
  [#5520](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5520)
- **content-item-horizontal-thumbnail:** add thumbnail variation
  ([#6425](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6425))
  ([5c304af](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/5c304af))
- **feature-section:** add "Feature section" layout component
  ([#6344](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6344))
  ([80134c8](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/80134c8))
- **footer:** added adjunct links
  ([#6432](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6432))
  ([7866358](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7866358)),
  closes
  [#5588](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5588)

# [1.5.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.5.0-rc.1...@carbon/ibmdotcom-web-components@1.5.0) (2021-06-14)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.5.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.5.0-rc.0...@carbon/ibmdotcom-web-components@1.5.0-rc.1) (2021-06-10)

### Bug Fixes

- **card-group:** use default import for sameHeight utility function
  ([#6318](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6318))
  ([1c8f59b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1c8f59b))
- **leadspace:** overlapping bug
  ([#6336](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6336))
  ([e5a1789](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/e5a1789)),
  closes
  [#6323](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6323)

# [1.5.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.5.0-beta.60.60...@carbon/ibmdotcom-web-components@1.5.0-rc.0) (2021-06-04)

### Features

- **content-block-card-static:** created component
  ([#6198](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6198))
  ([3ff3fe4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/3ff3fe4)),
  closes
  [#5961](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5961)

## [1.4.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.4.1-rc.1...@carbon/ibmdotcom-web-components@1.4.1) (2021-06-01)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

## [1.4.1-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.4.1-rc.0...@carbon/ibmdotcom-web-components@1.4.1-rc.1) (2021-05-27)

### Bug Fixes

- **typescript:** upgrade typescript to 3.9 in web-components and services-store
  packages
  ([#6219](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6219))
  ([323f770](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/323f770)),
  closes
  [#5852](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5852)

## [1.4.1-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.4.0...@carbon/ibmdotcom-web-components@1.4.1-rc.0) (2021-05-22)

### Bug Fixes

- **custom-events:** onloadend type defined
  ([#6158](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6158))
  ([970c4f9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/970c4f9)),
  closes
  [#5852](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5852)

# [1.4.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.4.0-rc.2...@carbon/ibmdotcom-web-components@1.4.0) (2021-05-18)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.4.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.4.0-rc.1...@carbon/ibmdotcom-web-components@1.4.0-rc.2) (2021-05-17)

### Bug Fixes

- **footer:** remove combo-box.scss import
  ([#6105](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6105))
  ([8fa5a78](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8fa5a78)),
  closes
  [#6104](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6104)

# [1.4.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.4.0-rc.0...@carbon/ibmdotcom-web-components@1.4.0-rc.1) (2021-05-12)

### Bug Fixes

- **cta-card:** cta-type updating icon in storybook knob
  ([#6015](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6015))
  ([3708a71](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/3708a71)),
  closes
  [#6010](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6010)
- **left-nav:** add body scroll lock logic to left nav
  ([#6030](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6030))
  ([1e8d442](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1e8d442)),
  closes
  [#6026](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6026)
- **locale-modal:** fixes search icon position
  ([#6029](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6029))
  ([f8162c7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/f8162c7)),
  closes
  [#6008](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6008)
- **masthead:** chevron size and margin
  ([#6061](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/6061))
  ([95331f0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/95331f0))

# [1.4.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.5.0-beta.58.45...@carbon/ibmdotcom-web-components@1.4.0-rc.0) (2021-05-07)

### Bug Fixes

- **callout-quote:** added hang
  ([#5886](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5886))
  ([dfcec82](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/dfcec82)),
  closes
  [#5433](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5433)

## [1.3.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.3.1-rc.2...@carbon/ibmdotcom-web-components@1.3.1) (2021-04-27)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

## [1.3.1-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.3.1-rc.1...@carbon/ibmdotcom-web-components@1.3.1-rc.2) (2021-04-27)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

## [1.3.1-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.3.1-rc.0...@carbon/ibmdotcom-web-components@1.3.1-rc.1) (2021-04-26)

### Bug Fixes

- **dependencies:** changed @carbon/telemetry to be a dependency
  ([#5898](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5898))
  ([95014d3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/95014d3))

## [1.3.1-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.3.0...@carbon/ibmdotcom-web-components@1.3.1-rc.0) (2021-04-22)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.3.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.3.0-rc.2...@carbon/ibmdotcom-web-components@1.3.0) (2021-04-21)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.3.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.3.0-rc.1...@carbon/ibmdotcom-web-components@1.3.0-rc.2) (2021-04-21)

### Bug Fixes

- **masthead-search:** ensure clicking on suggestion works
  ([#5851](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5851))
  ([0f09020](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/0f09020)),
  closes
  [#5850](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5850)

# [1.3.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.3.0-rc.0...@carbon/ibmdotcom-web-components@1.3.0-rc.1) (2021-04-20)

### Bug Fixes

- **callout-with-media:** change styles for carbon themes
  ([#5828](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5828))
  ([eebf5c1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/eebf5c1)),
  closes
  [#5818](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5818)
- **locale-modal:** prefix selector for input focus
  ([#5822](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5822))
  ([439b4c6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/439b4c6)),
  closes
  [#5817](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5817)
- **masthead:** ensure search closes properly & close on blur
  ([#5812](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5812))
  ([b989f4a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b989f4a)),
  closes
  [#5800](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5800)

# [1.3.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.5.0-beta.56.39...@carbon/ibmdotcom-web-components@1.3.0-rc.0) (2021-04-14)

### Bug Fixes

- **card-pictogram:** fixed visual bugs & storybook refinements
  ([#5736](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5736))
  ([7423b61](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/7423b61))
- **dotcom-shell:** add scroll eventListener
  ([#5747](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5747))
  ([f2bd6f2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/f2bd6f2))

### Features

- **cloud-masthead:** add Cloud-specific container and composite components
  ([#5593](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5593))
  ([ae52b30](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ae52b30))
- **cloud-megamenu:** megamenu tabbing functionality foundation
  ([#5751](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5751))
  ([1a0f59d](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1a0f59d)),
  closes
  [#5741](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5741)
- **cta-section:** created component
  ([#5767](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5767))
  ([e714d24](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/e714d24)),
  closes
  [#5218](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5218)
- **tabs-extended-media:** introduce tabs extended with media component
  ([#5759](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5759))
  ([ccfed2b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/ccfed2b))

# [1.2.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.2.0-rc.1...@carbon/ibmdotcom-web-components@1.2.0) (2021-03-23)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.2.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.2.0-rc.0...@carbon/ibmdotcom-web-components@1.2.0-rc.1) (2021-03-17)

### Bug Fixes

- **leadspace:** fixes carbon theme issue on small breakpoints
  ([#5526](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5526))
  ([1ff5f78](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1ff5f78)),
  closes
  [#5503](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5503)

# [1.2.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.5.0-beta.54.96...@carbon/ibmdotcom-web-components@1.2.0-rc.0) (2021-03-12)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

## [1.1.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.1.1-rc.0...@carbon/ibmdotcom-web-components@1.1.1) (2021-03-01)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

## [1.1.1-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.1.0-rc.1...@carbon/ibmdotcom-web-components@1.1.1-rc.0) (2021-02-25)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.1.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.1.0-rc.1...@carbon/ibmdotcom-web-components@1.1.0) (2021-02-23)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.1.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.1.0-rc.0...@carbon/ibmdotcom-web-components@1.1.0-rc.1) (2021-02-17)

### Bug Fixes

- **card:** remove aria-hidden from copy
  ([#5196](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5196))
  ([d1a547a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/d1a547a)),
  closes
  [#5194](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5194)
- **expressive-modal:** ensure waiting for transitionend event
  ([#5189](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5189))
  ([a50a2e6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a50a2e6)),
  closes
  [#5173](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/5173)

# [1.1.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.5.0-beta.53.48...@carbon/ibmdotcom-web-components@1.1.0-rc.0) (2021-02-12)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.0.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.0.0-rc.2...@carbon/ibmdotcom-web-components@1.0.0) (2021-01-27)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.0.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@1.0.0-rc.1...@carbon/ibmdotcom-web-components@1.0.0-rc.2) (2021-01-22)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [1.0.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.8.0-rc.0...@carbon/ibmdotcom-web-components@1.0.0-rc.1) (2021-01-20)

### Bug Fixes

- **content-block-mixed:** fixed pictogram color on g90 and g100 theme
  ([#4949](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4949))
  ([1dc940f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1dc940f)),
  closes
  [#4933](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4933)
- **profile:** update profile requx actions, types, and reducers naming and unit
  tests
  ([#4926](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4926))
  ([c824634](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/c824634)),
  closes
  [#4701](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4701)
- **TOC:** update mobile sticky styles
  ([#4953](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4953))
  ([9cd1900](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9cd1900))

# [0.8.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.5.0-beta.51.51...@carbon/ibmdotcom-web-components@0.8.0-rc.0) (2021-01-16)

### Features

- **profile:** change profile api endpoint
  ([#4909](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4909))
  ([e9cffaa](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/e9cffaa)),
  closes
  [#4701](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4701)

# [0.7.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.7.0-rc.1...@carbon/ibmdotcom-web-components@0.7.0) (2020-12-15)

### Bug Fixes

- **legal-nav:** align cookie preference to other nav items
  ([#4680](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4680))
  ([678b8e7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/678b8e7)),
  closes
  [#4676](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4676)
- **masthead:** avoid rendering L0 if L1 is there
  ([#4679](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4679))
  ([9bfe360](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9bfe360)),
  closes
  [#4677](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4677)

# [0.7.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.7.0-rc.0...@carbon/ibmdotcom-web-components@0.7.0-rc.1) (2020-12-08)

### Bug Fixes

- **footer:** added label to locale button for better description
  ([#4669](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4669))
  ([051a08e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/051a08e)),
  closes
  [#4667](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4667)
- **locale-modal:** remove listbox role for accessibility
  ([#4670](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4670))
  ([f6b0c5e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/f6b0c5e)),
  closes
  [#4668](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4668)
- **locale-modal:** replaced href target to avoid storybook refresh
  ([#4647](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4647))
  ([9ba076e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9ba076e))
- **LocaleModale:** region card layout
  ([#4637](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4637))
  ([fc785a0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/fc785a0)),
  closes
  [#4628](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4628)

# [0.7.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.5.0-beta.48.54...@carbon/ibmdotcom-web-components@0.7.0-rc.0) (2020-12-04)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [0.6.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.6.0-rc.4...@carbon/ibmdotcom-web-components@0.6.0) (2020-11-25)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [0.6.0-rc.4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.6.0-rc.3...@carbon/ibmdotcom-web-components@0.6.0-rc.4) (2020-11-23)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [0.6.0-rc.3](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.6.0-rc.2...@carbon/ibmdotcom-web-components@0.6.0-rc.3) (2020-11-20)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [0.6.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.6.0-rc.1...@carbon/ibmdotcom-web-components@0.6.0-rc.2) (2020-11-19)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [0.6.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.6.0-rc.0...@carbon/ibmdotcom-web-components@0.6.0-rc.1) (2020-11-18)

### Bug Fixes

- **Masthead:** regular dropdown menu visible outside of masthead nav bar
  ([#4510](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4510))
  ([30c6724](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/30c6724)),
  closes
  [#4504](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4504)

# [0.6.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.5.0-beta.46.61...@carbon/ibmdotcom-web-components@0.6.0-rc.0) (2020-11-13)

### Bug Fixes

- **cta-section:** aligning link list with other text elements
  ([#4461](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4461))
  ([65ad517](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/65ad517)),
  closes
  [#3366](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3366)
- **Images:** update FPO images url
  ([#4482](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4482))
  ([13b0181](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/13b0181))
- **modal:** remove close button offset for full-width mode
  ([#4299](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4299))
  ([9dee28b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9dee28b)),
  closes
  [#4030](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4030)

### Features

- **card-section:** introducing web component versions
  ([#4471](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4471))
  ([9272002](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9272002)),
  closes
  [#3776](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3776)
  [#3778](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3778)
- **content-group-cards:** create web component
  ([#4487](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4487))
  ([331174b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/331174b)),
  closes
  [#3794](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3794)
- **content-group-horizontal:** create web component
  ([#4435](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4435))
  ([513382f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/513382f)),
  closes
  [#3796](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3796)
- **cta-section:** web component version
  ([#4338](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4338))
  ([cfffb86](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/cfffb86)),
  closes
  [#3749](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3749)
  [#3368](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3368)
- **leaving-ibm:** Leaving IBM modal web component
  ([#4453](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4453))
  ([9d79668](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9d79668)),
  closes
  [#3327](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3327)
- **Masthead:** add mobile megamenu
  ([#4443](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4443))
  ([c01540f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/c01540f)),
  closes
  [#3849](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3849)
- **megamenu:** megamenu desktop web component
  ([#4384](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4384))
  ([a9707fd](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a9707fd)),
  closes
  [#3284](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3284)

# [0.5.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.5.0-rc.0...@carbon/ibmdotcom-web-components@0.5.0) (2020-10-20)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [0.5.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.5.0-beta.5028...@carbon/ibmdotcom-web-components@0.5.0-rc.0) (2020-10-09)

### Features

- **link-with-icon:** added icon-placement property
  ([#4117](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4117))
  ([91a009b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/91a009b)),
  closes
  [#4114](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/4114)

# [0.4.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.4.0-rc.1...@carbon/ibmdotcom-web-components@0.4.0) (2020-09-22)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [0.4.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.4.0-rc.0...@carbon/ibmdotcom-web-components@0.4.0-rc.1) (2020-09-16)

### Bug Fixes

- **left-nav:** set the list of nav items
  ([#3956](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3956))
  ([1b3e2bc](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1b3e2bc)),
  closes
  [#3940](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3940)

# [0.4.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.3.2...@carbon/ibmdotcom-web-components@0.4.0-rc.0) (2020-09-11)

### Bug Fixes

- **Card:** fix icon placement option and styles
  ([#3919](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3919))
  ([cba5762](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/cba5762)),
  closes
  [#3917](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3917)
- **card-footer:** fix duplicate content
  ([#3916](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3916))
  ([17d9952](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/17d9952))
- **footer-nav-group:** fix missing rotate feature of chevron
  ([#3878](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3878))
  ([62ada29](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/62ada29)),
  closes
  [#3530](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3530)
- **masthead-search:** fire custom event
  ([#3900](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3900))
  ([1842cd9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1842cd9)),
  closes
  [#3894](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3894)

### Features

- **Card:** create web component
  ([#3887](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3887))
  ([574d764](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/574d764)),
  closes
  [#3855](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3855)
  [#3556](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3556)
- **content-block:** introduction
  ([#3870](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3870))
  ([1484022](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1484022)),
  closes
  [#3640](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3640)
  [#3734](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3734)
  [#3792](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3792)
- **cta:** introduce card CTA
  ([#3855](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3855))
  ([e3a53c6](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/e3a53c6)),
  closes
  [#3556](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3556)
- **horizontal-rule:** hr web component
  ([#3856](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3856))
  ([feab658](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/feab658)),
  closes
  [#3536](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3536)
- **lightbox-media-viewer:** introduce image viewer
  ([#3869](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3869))
  ([8aa9831](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8aa9831)),
  closes
  [#3550](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3550)
- **link-list:** test added
  ([#3924](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3924))
  ([19557c7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/19557c7)),
  closes
  [#3372](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3372)
- **LinkList:** Component created
  ([#3564](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3564))
  ([6140ae7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/6140ae7)),
  closes
  [#3372](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3372)
- **masthead:** support for dynamic language switch
  ([#3915](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3915))
  ([5cd27da](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/5cd27da)),
  closes
  [#3899](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3899)
- **search:** add redirect and typeahead hooks
  ([#3918](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3918))
  ([84c0481](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/84c0481)),
  closes
  [#3766](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3766)

## 1.10.2 (2020-09-08)

### Bug Fixes

- **CardLink:** remove specific styles
  ([#3835](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3835))
  ([a6a2580](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a6a2580)),
  closes
  [#3473](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3473)
- **dotcom-shell:** fix style imports
  ([#3810](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3810))
  ([8304c76](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8304c76))
- **Masthead:** hide nav items from screen readers when not displayed
  ([#3542](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3542))
  ([1387a46](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1387a46)),
  closes
  [#3159](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3159)
- **masthead-menu-button:** fix toggle event
  ([#3840](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3840))
  ([916bbc7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/916bbc7)),
  closes
  [#3834](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3834)

### Features

- **FeatureCardBlockLarge:** web component version
  ([#3829](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3829))
  ([9844f92](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9844f92)),
  closes
  [#3558](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3558)
- **Icon:** icon web component
  ([#3830](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3830))
  ([dd5dae7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/dd5dae7)),
  closes
  [#3538](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3538)
- **image:** created web component image component
  ([#3750](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3750))
  ([b6ffdd4](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b6ffdd4))
- **masthead:** extract out the search feature
  ([#3757](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3757))
  ([8bcdd8a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8bcdd8a)),
  closes
  [#3397](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3397)

# 1.11.0-beta.4847 (2020-08-28)

### Bug Fixes

- **Card:** moved scss to the styles package
  ([#3688](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3688))
  ([b978d18](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b978d18))
- **card-link:** witdth in web-component story now matches react
  ([#3591](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3591))
  ([13fb347](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/13fb347)),
  closes
  [#3407](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3407)
- **left-nav:** fix left nav not being able to open
  ([#3664](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3664))
  ([5779b83](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/5779b83))
- **locale-search:** fix clear button
  ([#3715](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3715))
  ([06f8cb7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/06f8cb7)),
  closes
  [#3714](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3714)
- **locale-search:** reset query on page navigation
  ([#3768](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3768))
  ([fdbd16a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/fdbd16a)),
  closes
  [#3769](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3769)
- **LocaleModal:** merge styles
  ([#3612](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3612))
  ([95b00a1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/95b00a1)),
  closes
  [#3482](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3482)
  [#3406](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3406)
- **masthead-search:** performance improvements
  ([#3710](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3710))
  ([5674d18](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/5674d18)),
  closes
  [#3707](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3707)

### Features

- **FeatureCard:** new web component
  ([#3725](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3725))
  ([a1419a7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a1419a7)),
  closes
  [#3554](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3554)
- **package.json:** add update snapshot npm script to web-components
  package.json
  ([#3621](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3621))
  ([1a9d286](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1a9d286))

## [0.3.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.3.2-rc.2...@carbon/ibmdotcom-web-components@0.3.2) (2020-09-08)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

## [0.3.2-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.3.2-rc.1...@carbon/ibmdotcom-web-components@0.3.2-rc.2) (2020-09-03)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

## [0.3.2-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.3.2-rc.0...@carbon/ibmdotcom-web-components@0.3.2-rc.1) (2020-09-02)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

## [0.3.2-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.3.1...@carbon/ibmdotcom-web-components@0.3.2-rc.0) (2020-09-01)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

## [0.3.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.3.1-rc.0...@carbon/ibmdotcom-web-components@0.3.1) (2020-08-28)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

## [0.3.1-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.3.0...@carbon/ibmdotcom-web-components@0.3.1-rc.0) (2020-08-27)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [0.3.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.3.0-rc.2...@carbon/ibmdotcom-web-components@0.3.0) (2020-08-26)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [0.3.0-rc.2](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.3.0-rc.1...@carbon/ibmdotcom-web-components@0.3.0-rc.2) (2020-08-26)

### Bug Fixes

- **footer:** adding locale modal import to the footer
  ([#3724](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3724))
  ([faf1047](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/faf1047))
- **locale-modal:** add missing import
  ([#3727](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3727))
  ([91bc399](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/91bc399))

# [0.3.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.3.0-rc.0...@carbon/ibmdotcom-web-components@0.3.0-rc.1) (2020-08-25)

### Features

- **footer:** introduce cookie preference placeholder
  ([#3656](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3656))
  ([a5ce796](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/a5ce796)),
  closes
  [#3583](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3583)
  [#3624](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3624)

# [0.3.0-rc.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.2.0...@carbon/ibmdotcom-web-components@0.3.0-rc.0) (2020-08-19)

### Bug Fixes

- **footer:** fix for store initialization
  ([#3595](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3595))
  ([3194a6a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/3194a6a)),
  closes
  [#3589](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3589)
  [#3590](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3590)
  [#3594](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3594)
- **Footer:** add aria label to IBM logo in footer
  ([#3613](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3613))
  ([3bc71e9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/3bc71e9)),
  closes
  [#3609](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3609)
- **masthead:** added entry point to self-init redux store
  ([#3579](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3579))
  ([5a40b84](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/5a40b84))

# 1.10.0-beta.4732 (2020-08-14)

### Bug Fixes

- **cta:** prevent lightbox from opening for non-video
  ([#3508](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3508))
  ([6659a35](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/6659a35)),
  closes
  [#3440](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3440)
- **devenv:** use ibm-common.js
  ([#3578](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3578))
  ([36b148c](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/36b148c)),
  closes
  [#3575](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3575)
- **lightbox-media-viewer:** fix the size
  ([#3507](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3507))
  ([e51f270](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/e51f270)),
  closes
  [#3349](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3349)
- **lightboxMediaViewer:** handle video close
  ([#3500](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3500))
  ([aef7d8f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/aef7d8f)),
  closes
  [#3331](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3331)
- **link:** change disabled handling
  ([#3506](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3506))
  ([4a87bf0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/4a87bf0)),
  closes
  [#3405](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3405)
- **localModal:** scroll to top
  ([#3501](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3501))
  ([22056a9](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/22056a9)),
  closes
  [#3476](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3476)

### Features

- **dotcom-shell:** introduction
  ([#3505](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3505))
  ([0a0601b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/0a0601b))
- **footer:** introduction
  ([#3411](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3411))
  ([93db39f](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/93db39f)),
  closes
  [#2862](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/2862)
- **left-nav:** support focus wrapping
  ([#3348](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3348))
  ([8414000](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8414000)),
  closes
  [#3160](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3160)
- **masthead:** support profile API
  ([#3463](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3463))
  ([1f41b05](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1f41b05)),
  closes
  [#3432](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3432)

# 1.10.0-beta.4670 (2020-07-31)

### Bug Fixes

- **components:** revert type size back to one of v1.8.0
  ([#3293](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3293))
  ([b97771b](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b97771b)),
  closes
  [#3287](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3287)
- **masthead:** add label to profile trigger button
  ([#3205](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3205))
  ([21aafc1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/21aafc1)),
  closes
  [#3156](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3156)
- **Masthead:** missing aria-label on masthead search
  ([#3256](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3256))
  ([b30261a](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/b30261a)),
  closes
  [#3158](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3158)

### Features

- **locale-modal:** introduction
  ([#3185](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3185))
  ([1357b6e](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1357b6e)),
  closes
  [#2883](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/2883)

# Change Log

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [0.2.0](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.2.0-rc.1...@carbon/ibmdotcom-web-components@0.2.0) (2020-07-29)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# [0.2.0-rc.1](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/compare/@carbon/ibmdotcom-web-components@0.2.0-rc.0...@carbon/ibmdotcom-web-components@0.2.0-rc.1) (2020-07-22)

**Note:** Version bump only for package @carbon/ibmdotcom-web-components

# 0.2.0-rc.0 (2020-07-17)

### Bug Fixes

- **masthead:** add style for search close state
  ([#3135](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3135))
  ([0dd4878](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/0dd4878)),
  closes
  [#3109](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3109)
- **masthead:** ensure overlay does not scroll
  ([#3103](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3103))
  ([431ab80](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/431ab80))
- **modal:** fix button position in full width mode
  ([#3104](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3104))
  ([9f75538](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/9f75538)),
  closes
  [#3092](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3092)
- **modal:** suppport keyboard gesture for close button
  ([#3134](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3134))
  ([500dea7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/500dea7))
- **webcomponents:** updating package to public
  ([#2930](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/2930))
  ([8912671](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/8912671)),
  closes
  [#2932](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/2932)

### Features

- **CardLink:** adding CardLink to web components
  ([#3143](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3143))
  ([829e623](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/829e623)),
  closes
  [#2987](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/2987)
- **cta:** introduce text CTA for Web Components
  ([#3128](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3128))
  ([fd497a7](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/fd497a7))
- **expressive-modal:** introduce Web Components
  ([#3024](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3024))
  ([1299b15](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/1299b15)),
  closes
  [#2988](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/2988)
- **masthead:** introduce web components
  ([#2960](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/2960))
  ([3e3c3c5](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/3e3c3c5)),
  closes
  [#2861](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/2861)
- **styles:** remove feature flag for expressive theme
  ([#3142](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/3142))
  ([58f0c81](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/58f0c81))
- **WebComponents:** add Web Components package
  ([#2820](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/2820))
  ([6372912](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/commit/6372912)),
  closes
  [#2810](https://github.com/carbon-design-system/carbon-for-ibm-dotcom/tree/main/packages/web-components/issues/2810)
