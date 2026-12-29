/**
 * @license
 *
 * Copyright IBM Corp. 2020, 2024
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { LitElement, html } from 'lit';
import { property, state } from 'lit/decorators.js';
import HostListener from '@carbon/web-components/es/globals/decorators/host-listener.js';
import HostListenerMixin from '@carbon/web-components/es/globals/mixins/host-listener.js';
import settings from '@carbon/ibmdotcom-utilities/es/utilities/settings/settings.js';
import KalturaPlayerAPI from '@carbon/ibmdotcom-services/es/services/KalturaPlayerV7/KalturaPlayer.js';
import HybridRenderMixin from '../../globals/mixins/hybrid-render';
import { MediaData } from '../../internal/vendor/@carbon/ibmdotcom-services-store/types/kalturaPlayerAPIv7';
import {
  VIDEO_PLAYER_CONTENT_STATE,
  VIDEO_PLAYER_PLAYING_MODE,
} from './video-player';
// Above import is interface-only ref and thus code won't be brought into the build
import './video-player';
import { carbonElement as customElement } from '@carbon/web-components/es/globals/decorators/carbon-element.js';
import { BUTTON_POSITION } from './defs';
import ifNonEmpty from '@carbon/web-components/es/globals/directives/if-non-empty.js';

const { stablePrefix: c4dPrefix } = settings;

/**
 * Component that renders video player from its metadata, etc.
 *
 * @element c4d-video-player-composite-v7
 * @csspart video-player - The video player. Usage `c4d-video-player-composite-v7::part(video-player)`
 */
@customElement(`${c4dPrefix}-video-player-composite-v7`)
class C4DVideoPlayerComposite extends HybridRenderMixin(
  HostListenerMixin(LitElement)
) {
  /**
   * The placeholder for `_loadVideoData()` Redux action that may be mixed in.
   *
   * @internal
   */
  _loadVideoData?: (videoId: string) => Promise<MediaData>;

  /**
   * The placeholder for `_loadVideoData()` Redux action that may be mixed in.
   *
   * @internal
   */
  _embedMedia?: (videoId: string) => Promise<any>;

  /**
   * Listener registered on `at-content-rendering-succeeded/failed` while waiting
   * for Adobe Target to settle before setting up the IntersectionObserver.
   * Stored so it can be removed in `disconnectedCallback`.
   */
  private _atSettleHandler?: () => void;

  /**
   * Fallback timer ID used when Adobe Target never fires its settle events.
   */
  private _atFallback?: number;

  /**
   * Observer watching for removal of the AEP Web SDK (alloy) prehiding style
   * (`<style id="alloy-prehiding">`), which signals that personalization
   * decisions have been rendered. Used instead of the at.js
   * `at-content-rendering-*` events on pages running alloy, which never fires
   * those events.
   */
  private _atPrehidingObserver?: MutationObserver;

  /**
   * Placeholder divs parked in `document.body` by `_embedVideoImpl` (mixed in
   * by the container) while a Kaltura embed is queued or in flight. Tracked so
   * `disconnectedCallback` can remove them: once removed, the
   * `getElementById(targetId)` guard in `legacyPromiseKWidget` returns null
   * and the dead embed drains from `_ibmKalturaEmbedQueue` immediately instead
   * of fully embedding a hidden orphaned player.
   *
   * @internal
   */
  _ibmPendingEmbedDivs?: Set<HTMLElement>;

  /**
   * The placeholder for `_setAutoplayPreference()` Redux action that may be mixed in.
   */
  // @ts-ignore
  _setAutoplayPreference: (preference: boolean) => void;

  /**
   * The placeholder for `_getAutoplayPreference()` Redux action that may be mixed in.
   */
  // @ts-ignore
  _getAutoplayPreference: () => null | boolean;

  /**
   * Activate the DOM nodes for the embedded video of the given video ID, and deactivates others.
   *
   * @param videoId The video ID to activate.
   */
  protected _activateEmbeddedVideo(videoId: string) {
    const { embeddedVideos = {} } = this;
    Object.keys(embeddedVideos).forEach((key) => {
      const kalturaPlayer = embeddedVideos[key];
      key === videoId ? kalturaPlayer.play() : kalturaPlayer.pause();
    });
  }

  /**
   * The video player.
   */
  protected get _videoPlayer() {
    const { selectorVideoPlayer } = this
      .constructor as typeof C4DVideoPlayerComposite;
    return this.querySelector(selectorVideoPlayer);
  }

  /**
   * Clean-up and create intersection observers.
   *
   * When this.intersectionMode, we use intersection observers to track when
   * the video container is in view, and embed / play / pause the video
   * accordingly.
   *
   * @param [options] The options.
   * @param [options.create] `true` to create necessary intersection observers.
   */
  private _cleanAndCreateObserverIntersection({
    create,
  }: { create?: boolean } = {}) {
    // Cleanup.
    if (this._observerIntersectionIntoView) {
      this._observerIntersectionIntoView.unobserve(this);
    }
    if (this._observerIntersectionOutOfView) {
      this._observerIntersectionOutOfView.unobserve(this);
    }
    // Create new intersection observers.
    if (create) {
      this._observerIntersectionIntoView = new IntersectionObserver(
        this._intersectionIntoViewHandler.bind(this),
        {
          root: this.closest('c4d-carousel'),
          rootMargin: '0px',
          threshold: 0.9,
        }
      );
      this._observerIntersectionOutOfView = new IntersectionObserver(
        this._intersectionOutOfViewHandler.bind(this),
        {
          root: this.closest('c4d-carousel'),
          rootMargin: '0px',
          threshold: 0.5,
        }
      );
      this._observerIntersectionIntoView.observe(this);
      this._observerIntersectionOutOfView.observe(this);
    }
  }

  /**
   * Observer for when the video container enters into view.
   *
   * Autoplay the video, resecting the users stored autoplay preference.
   */
  private _intersectionIntoViewHandler(entries: IntersectionObserverEntry[]) {
    const { videoId } = this;
    entries.forEach(async (entry) => {
      if (entry.isIntersecting && this._getAutoplayPreference() !== false) {
        await this.updateComplete;
        this._embedMedia?.(videoId)
          ?.then?.((player) => {
            if (player) {
              // Not a user gesture, so leave the stored preference alone.
              this.playAllVideos(false);
            }
          })
          ?.catch?.((err) => {
            if (process.env.NODE_ENV !== 'production') {
              console.warn('[VP-DEBUG] embed failed in IO handler', err);
            }
          });
      }
    });
  }

  /**
   * Observer for when the video container goes out of view.
   *
   * Auto-pause the video, video playback controlled by intersection observers
   * here are meant to be ambient, without audio. No reason for playback when
   * user is not seeing the video content.
   */
  private _intersectionOutOfViewHandler(entries: IntersectionObserverEntry[]) {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        this.pauseAllVideos(false);
      }
    });
  }

  /**
   * Handles `c4d-video-player-content-state-changed` event.
   * Such event is fired when user changes video content state, e.g. from thumbnail to video player.
   *
   * @param event The event.
   */
  @HostListener('eventContentStateChange')
  protected _handleContentStateChange(event: CustomEvent) {
    const { contentState, playingMode, videoId, ctaElement } = event.detail;

    // Store CTA element for potential forwarding
    if (ctaElement) {
      this.ctaElement = ctaElement;
    }

    if (
      contentState === VIDEO_PLAYER_CONTENT_STATE.VIDEO &&
      playingMode === VIDEO_PLAYER_PLAYING_MODE.INLINE &&
      videoId
    ) {
      this._embedMedia?.(videoId);
    }
  }

  @HostListener('eventPlaybackStateChange')
  protected _handlePlaybackStateChange(event: CustomEvent) {
    const { videoId } = event.detail;
    const { embeddedVideos = {} } = this;

    if (this.isPlaying) {
      embeddedVideos[videoId].pause();
      this.isPlaying = false;
    } else {
      embeddedVideos[videoId].play();
      this.isPlaying = true;
    }

    this._setAutoplayPreference(this.isPlaying);
    this.playbackTriggered = true;
  }

  @HostListener('eventTogglePlayback')
  protected _handleEventTogglePlayback(event: CustomEvent) {
    const { videoId } = event.detail;
    if (videoId) {
      this._setAutoplayPreference(!this.isPlaying);

      // First ensure that the media has actually been embedded.
      this._embedMedia?.(videoId);
      if (this.isPlaying) {
        this.pauseAllVideos();
      } else {
        this.playAllVideos();
      }
    }
  }

  /**
   * Keeps `isPlaying` in sync with the actual state of the embedded player, no
   * matter what started or stopped it (our button, the player's own UI, or
   * page scripts).
   *
   * @param videoId The video ID.
   * @param player The embedded Kaltura player.
   * @internal
   */
  _syncPlaybackState(videoId: string, player: any) {
    if (!player?.addEventListener) {
      return;
    }
    const sync = () => {
      // Looping videos emit `pause` at the end of each pass, right before
      // restarting. Ignore it so the toggle button doesn't flicker.
      const isLooping =
        player.ended && (this.intersectionMode || this.backgroundMode);
      if (videoId === this.videoId && !isLooping) {
        this.isPlaying = !player.paused;
      }
    };
    player.addEventListener('play', sync);
    player.addEventListener('pause', sync);
    // Playback may have started before the listeners were attached.
    if (!player.paused) {
      sync();
    }
  }

  pauseAllVideos(updateAutoplayPreference = true) {
    const { embeddedVideos = {} } = this;

    Object.keys(embeddedVideos).forEach((videoId) => {
      embeddedVideos[videoId]?.pause();
    });
    this.isPlaying = false;
    if (updateAutoplayPreference) {
      this._setAutoplayPreference(false);
    }
  }

  playAllVideos(updateAutoplayPreference = true) {
    const { embeddedVideos = {} } = this;

    Object.keys(embeddedVideos).forEach((videoId) => {
      embeddedVideos[videoId]?.play();
    });
    this.isPlaying = true;
    this.playbackTriggered = true;
    if (updateAutoplayPreference) {
      this._setAutoplayPreference(true);
    }
  }
  getIsVideoPlaying() {
    const iframe = this.querySelector('iframe');
    const playerContainer =
      iframe?.contentWindow?.document.querySelector('div.play-state');
    return !(playerContainer == null);
  }

  /**
   * `true` to autoplay the videos.
   */
  @property({ type: Boolean, attribute: 'auto-play' })
  autoPlay = false;

  /**
   * `true` load videos with sound muted.
   */
  @property({ type: Boolean, attribute: 'muted' })
  muted = false;

  /**
   * The embedded Kaltura player element (that has APIs), keyed by the video ID.
   */
  @property({ attribute: false })
  embeddedVideos?: { [videoId: string]: any };

  /**
   * Optional custom video caption.
   */
  @property({ reflect: true, attribute: 'caption' })
  caption?: '';

  /**
   * Custom video description. This property should only be set when `playing-mode="lightbox"`.
   */
  @property({ reflect: true, attribute: 'video-description' })
  customVideoDescription?: string;

  /**
   * The formatter for the video caption, composed with the video name and the video duration.
   * Should be changed upon the locale the UI is rendered with.
   */
  @property({ attribute: false })
  formatCaption?: ({
    duration,
    name,
  }: {
    duration?: string;
    name?: string;
  }) => string;

  /**
   * The formatter for the video duration.
   * Should be changed upon the locale the UI is rendered with.
   */
  @property({ attribute: false })
  formatDuration?: ({ duration }: { duration?: number }) => string;

  /**
   * `true` to hide the caption.
   */
  @property({ type: Boolean, attribute: 'hide-caption' })
  hideCaption = false;

  /**
   * `true` to disable the image zoom on hover effect.
   */
  @property({ type: Boolean, attribute: 'disable-image-zoom' })
  disableImageZoom = false;

  /**
   * `true` to autoplay, mute, and hide player UI.
   */
  @property({ type: Boolean, attribute: 'background-mode', reflect: true })
  backgroundMode = false;

  /**
   * Triggers playback on intersection with the viewport / carousel.
   */
  @property({ attribute: 'intersection-mode', reflect: true, type: Boolean })
  intersectionMode = false;

  /**
   * The position of the toggle playback button.
   */
  @property({ attribute: 'button-position', reflect: true })
  buttonPosition = BUTTON_POSITION.BOTTOM_RIGHT;

  /**
   * Track when we have triggered initial playback.
   */
  @state()
  playbackTriggered = false;

  /**
   * The video data, keyed by the video ID.
   */
  @property({ attribute: false })
  mediaData?: { [videoId: string]: MediaData };

  /**
   * The video ID.
   */
  @property({ attribute: 'video-id' })
  videoId = '';

  /**
   * The aspect ratio.
   */
  @property({ attribute: 'aspect-ratio' })
  aspectRatio?: '';

  /**
   * The current playback state
   */
  @property({ type: Boolean })
  isPlaying = false;

  /**
   * The video player's mode showing Inline or Lightbox.
   */
  @property({ reflect: true, attribute: 'playing-mode' })
  playingMode = VIDEO_PLAYER_PLAYING_MODE.INLINE;

  /**
   * Optional custom video thumbnail
   */
  @property({ reflect: true, attribute: 'thumbnail' })
  thumbnail?: '';

  /**
   * The video thumbnail width.
   */
  @property({ type: Number, attribute: 'video-thumbnail-width' })
  videoThumbnailWidth = 3;

  /**
   *  Determines if the direction is right-to-left
   */
  @property({ type: Boolean })
  isRTL = false;

  /**
   * Stored CTA element for forwarding to lightbox
   */
  @property({ attribute: false })
  ctaElement?: HTMLElement | null;

  private observer!: MutationObserver;

  /**
   * Observe when the video container enters into view.
   */
  private _observerIntersectionIntoView?: IntersectionObserver;

  /**
   * Observe when the video container goes out of view.
   */
  private _observerIntersectionOutOfView?: IntersectionObserver;

  connectedCallback() {
    super.connectedCallback();

    if (this.backgroundMode) {
      this.hideCaption = true;
    }

    if (this.autoPlay || this.backgroundMode) {
      const storedPreference = this._getAutoplayPreference();
      if (storedPreference === null) {
        this.isPlaying = !window.matchMedia('(prefers-reduced-motion: reduce)')
          .matches;
      } else {
        this.isPlaying = storedPreference;
      }
    }

    if (this.intersectionMode) {
      // alloy never fires at.js events, so we watch for #alloy-prehiding
      // removal instead; classic at.js fires at-content-rendering-*. No
      // signal pending means no personalization is coming, so skip the wait.
      const prehidingEl = document.getElementById('alloy-prehiding');
      const atObj = (window as any).adobe?.target;
      const realAtJs =
        !!atObj &&
        (typeof atObj.getOffers === 'function' ||
          typeof atObj.getOffer === 'function' ||
          typeof atObj.applyOffers === 'function');
      if (prehidingEl || realAtJs) {
        // Warm the Kaltura SDK while we wait for AT to settle, so loader.js
        // downloads in parallel with the AT defer instead of after it.
        KalturaPlayerAPI.checkScript().catch(() => {});
        let settled = false;
        const setupIO = () =>
          this._cleanAndCreateObserverIntersection({ create: true });
        const onATSettle = () => {
          if (settled) {
            return;
          }
          settled = true;
          document.removeEventListener(
            'at-content-rendering-succeeded',
            onATSettle
          );
          document.removeEventListener(
            'at-content-rendering-failed',
            onATSettle
          );
          if (this._atPrehidingObserver) {
            this._atPrehidingObserver.disconnect();
            this._atPrehidingObserver = undefined;
          }
          if (this._atFallback) {
            clearTimeout(this._atFallback);
            this._atFallback = undefined;
          }
          this._atSettleHandler = undefined;
          setupIO();
        };
        this._atSettleHandler = onATSettle;
        document.addEventListener(
          'at-content-rendering-succeeded',
          onATSettle,
          { once: true }
        );
        document.addEventListener('at-content-rendering-failed', onATSettle, {
          once: true,
        });
        if (prehidingEl) {
          // alloy: settle when the prehiding style is removed from the DOM.
          this._atPrehidingObserver = new MutationObserver(() => {
            if (!document.getElementById('alloy-prehiding')) {
              onATSettle();
            }
          });
          this._atPrehidingObserver.observe(
            prehidingEl.parentNode || document.documentElement,
            { childList: true }
          );
          // Guard against a race: removed between getElementById and observe().
          if (!document.getElementById('alloy-prehiding')) {
            onATSettle();
          }
        }
        // Fallback: if no settle signal ever arrives, set up IO after 4s so video still works
        if (!settled) {
          this._atFallback = setTimeout(onATSettle, 4000) as unknown as number;
        }
      } else {
        this._cleanAndCreateObserverIntersection({ create: true });
      }
    }

    // initializing the MutationObserver to observe for changes in the direction mode
    this.observer = new MutationObserver(() => {
      this.isRTL =
        this.dir === 'rtl' || getComputedStyle(this).direction === 'rtl';
    });

    // observing the 'dir' attr in the root element
    this.observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['dir'],
    });

    // Initial check for the direction
    this.isRTL =
      this.dir === 'rtl' || getComputedStyle(this).direction === 'rtl';
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._atSettleHandler) {
      document.removeEventListener(
        'at-content-rendering-succeeded',
        this._atSettleHandler
      );
      document.removeEventListener(
        'at-content-rendering-failed',
        this._atSettleHandler
      );
      this._atSettleHandler = undefined;
    }
    if (this._atPrehidingObserver) {
      this._atPrehidingObserver.disconnect();
      this._atPrehidingObserver = undefined;
    }
    if (this._atFallback) {
      clearTimeout(this._atFallback);
      this._atFallback = undefined;
    }
    // Removing these placeholders makes legacyPromiseKWidget's getElementById
    // guard fail fast, draining dead embeds from the queue instead of
    // blocking the next one behind a hidden orphaned player.
    if (this._ibmPendingEmbedDivs) {
      this._ibmPendingEmbedDivs.forEach((div) => div.remove());
      this._ibmPendingEmbedDivs.clear();
    }
    this._cleanAndCreateObserverIntersection();
    const { embeddedVideos = {} } = this;
    Object.values(embeddedVideos).forEach((player: any) => {
      try {
        player?.destroy?.();
      } catch (error) {
        // Ignore errors from destroy.
      }
    });
  }

  updated(changedProperties) {
    if (changedProperties.has('videoId')) {
      const { autoPlay, videoId, backgroundMode } = this;
      this._activateEmbeddedVideo(videoId);
      if (videoId) {
        this._loadVideoData?.(videoId);
        if (autoPlay || backgroundMode) {
          this._embedMedia?.(videoId);
        }
      }
    }
  }

  renderLightDOM() {
    // setting the direction mode of the video player.
    this.querySelector('.c4d--video-player__video')?.setAttribute(
      'dir-mode',
      `${this.isRTL ? 'rtl' : 'ltr'}`
    );

    const {
      aspectRatio,
      formatCaption,
      formatDuration,
      hideCaption,
      disableImageZoom,
      caption,
      customVideoDescription,
      mediaData = {},
      videoId,
      videoThumbnailWidth,
      thumbnail,
      playingMode,
      buttonPosition,
    } = this;

    const { [videoId]: currentVideoData = {} as MediaData } = mediaData;
    const { duration, name } = currentVideoData;
    const thumbnailUrl =
      thumbnail ||
      KalturaPlayerAPI.getThumbnailUrl({
        mediaId: videoId,
        width: videoThumbnailWidth,
      });
    return html`
      <c4d-video-player-v7
        part="video-player"
        duration="${ifNonEmpty(duration)}"
        ?hide-caption=${hideCaption}
        ?disable-image-zoom=${disableImageZoom}
        name="${ifNonEmpty(caption || name)}"
        video-description="${ifNonEmpty(customVideoDescription)}"
        thumbnail-url="${ifNonEmpty(thumbnailUrl)}"
        video-id="${ifNonEmpty(videoId)}"
        aspect-ratio="${ifNonEmpty(aspectRatio)}"
        playing-mode="${ifNonEmpty(playingMode)}"
        content-state="${this.playbackTriggered
          ? VIDEO_PLAYER_CONTENT_STATE.VIDEO
          : VIDEO_PLAYER_CONTENT_STATE.THUMBNAIL}"
        button-position="${buttonPosition}"
        .formatCaption="${ifNonEmpty(formatCaption)}"
        .formatDuration="${ifNonEmpty(formatDuration)}"
        .isPlaying=${this.isPlaying}>
      </c4d-video-player-v7>
    `;
  }

  render() {
    return html` <slot></slot> `;
  }

  /**
   * A selector selecting the video player component.
   */
  static get selectorVideoPlayer() {
    return `${c4dPrefix}-video-player-v7`;
  }

  /**
   * The name of the custom event fired after video content state is changed upon a user gesture.
   */
  static get eventContentStateChange() {
    return `${c4dPrefix}-video-player-content-state-changed`;
  }

  /**
   * The name of the custom event fired requesting playback state change.
   */
  static get eventPlaybackStateChange() {
    return `${c4dPrefix}-video-player-playback-state-changed`;
  }

  /**
   * The name of the custom event fired requesting to toggle playback.
   */
  static get eventTogglePlayback() {
    return `${c4dPrefix}-video-player-toggle-playback`;
  }
}

/* @__GENERATE_REACT_CUSTOM_ELEMENT_TYPE__ */
export default C4DVideoPlayerComposite;
