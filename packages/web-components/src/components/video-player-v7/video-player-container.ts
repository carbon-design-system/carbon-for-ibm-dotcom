/**
 * @license
 *
 * Copyright IBM Corp. 2020, 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {
  ActionCreatorsMapObject,
  Dispatch,
  Store,
  bindActionCreators,
} from 'redux';
import {} from 'lit';
import { property } from 'lit/decorators.js';
import KalturaPlayerAPI from '@carbon/ibmdotcom-services/es/services/KalturaPlayerV7/KalturaPlayer.js';
import settings from '@carbon/ibmdotcom-utilities/es/utilities/settings/settings.js';
import store from '../../internal/vendor/@carbon/ibmdotcom-services-store/store.js';
import {
  MediaData,
  MediaPlayerAPIState,
} from '../../internal/vendor/@carbon/ibmdotcom-services-store/types/kalturaPlayerAPIv7';
import { loadMediaData } from '../../internal/vendor/@carbon/ibmdotcom-services-store/actions/kalturaPlayerAPIv7.js';
import { MediaPlayerAPIActions } from '../../internal/vendor/@carbon/ibmdotcom-services-store/actions/kalturaPlayerAPIv7';
import { Constructor } from '../../globals/defs';
import ConnectMixin from '../../globals/mixins/connect';
import StableSelectorMixin from '../../globals/mixins/stable-selector';
import C4DVideoPlayerComposite from './video-player-composite';
import { carbonElement as customElement } from '@carbon/web-components/es/globals/decorators/carbon-element.js';
import { LocaleAPI } from '@carbon/ibmdotcom-services/es/services/Locale/index';

const { stablePrefix: c4dPrefix } = settings;

/**
 * The Redux state used for `<c4d-video-player-container-v7>`.
 */
export interface VideoPlayerContainerState {
  /**
   * The Redux state for `KalturaPlayerAPI`.
   */
  kalturaPlayerAPI?: MediaPlayerAPIState;
}

/**
 * The properties for `<c4d-video-player-container-v7>` from Redux state.
 */
export interface VideoPlayerContainerStateProps {
  /**
   * The video data, keyed by the video ID.
   */
  mediaData?: { [videoId: string]: MediaData };
}

export type VideoPlayerActions = ReturnType<typeof loadMediaData>;

/**
 * @param state The Redux state for video player.
 * @returns The converted version of the given state, tailored for `<c4d-video-player-container-v7>`.
 */
export function mapStateToProps(
  state: VideoPlayerContainerState
): VideoPlayerContainerStateProps {
  const { kalturaPlayerAPI } = state;
  const { mediaData } = kalturaPlayerAPI ?? {};
  return !mediaData ? {} : { mediaData };
}

/**
 * @param dispatch The Redux `dispatch()` API.
 * @returns The methods in `<c4d-video-player-container-v7>` to dispatch Redux actions.
 */
export function mapDispatchToProps(dispatch: Dispatch<MediaPlayerAPIActions>) {
  return bindActionCreators<
    VideoPlayerActions,
    ActionCreatorsMapObject<VideoPlayerActions>
  >(
    {
      _loadVideoData: loadMediaData,
    },
    dispatch as Dispatch // TS definition of `bindActionCreators()` seems to have no templated `Dispatch`
  );
}

/**
 * @param Base The base class.
 * @returns A mix-in that implements video embedding API calls.
 */
export const C4DVideoPlayerContainerMixin = <
  T extends Constructor<HTMLElement>
>(
  Base: T
) => {
  /**
   * A mix-in class that sets up and cleans up event listeners defined by `@HostListener` decorator.
   */
  abstract class C4DVideoPlayerContainerMixinImpl extends StableSelectorMixin(
    Base
  ) {
    /**
     * The video player.
     */
    abstract _videoPlayer?: HTMLElement;

    /**
     * The embedded Kaltura player element (that has APIs), keyed by the video ID.
     */
    abstract embeddedVideos?: { [videoId: string]: any };

    /**
     * The request for the embedded Kaltura player element (that has APIs), keyed by the video ID.
     *
     * @protected
     */
    // Not using TypeScript `private` due to: microsoft/TypeScript#17744
    _requestsEmbedVideo: { [videoId: string]: Promise<any> } = {};

    /**
     * Placeholder divs parked in `document.body` by `_embedVideoImpl` while a
     * Kaltura embed is queued or in flight. `disconnectedCallback` (in the
     * composite) removes them so dead embeds drain from
     * `_ibmKalturaEmbedQueue` immediately after this component is removed
     * (e.g. when Adobe Target swaps DC for an XF).
     *
     * @internal
     */
    _ibmPendingEmbedDivs?: Set<HTMLElement>;

    /**
     * Custom video name
     */
    @property({ type: String, attribute: 'customvideoname' })
    customVideoName = '';

    /**
     * Language code
     */
    @property()
    lc = '';

    /**
     * Stored CTA element for forwarding to lightbox
     */
    @property({ attribute: false })
    ctaElement?: HTMLElement | null;

    /**
     * Captures and removes the CTA element from light DOM
     * @returns The captured CTA element or null
     */
    _captureCTA(): HTMLElement | null {
      const ctaElement = this.querySelector('[slot="cta"]');
      if (ctaElement && ctaElement.parentNode) {
        this.ctaElement = ctaElement.parentNode.removeChild(
          ctaElement
        ) as HTMLElement;
        return this.ctaElement;
      }
      return null;
    }

    /**
     * Returns the CTA element to the container
     */
    _returnCTA(): void {
      if (this.ctaElement) {
        this.appendChild(this.ctaElement);
      }
    }

    /**
     * Sets the state that the API call for embedding the video for the given video ID is in progress.
     *
     * @param videoId The video ID.
     * @param request The promise of the API call for embedding the video of the given video ID that is in progress.
     * @private
     */
    // Not using TypeScript `private` due to: microsoft/TypeScript#17744
    _setRequestEmbedVideoInProgress(videoId: string, request: Promise<any>) {
      const { _requestsEmbedVideo: oldRequestsEmbedVideo } = this;
      this._requestsEmbedVideo = {
        ...oldRequestsEmbedVideo,
        [videoId]: request,
      };
    }

    /**
     * Set the state that the API call for embedding the video for the given video ID is failed.
     *
     * @param videoId The video ID.
     * @param error An error from the API call for embedding the video of the given video ID.
     * @private
     */
    // Not using TypeScript `private` due to: microsoft/TypeScript#17744
    _setErrorRequestEmbedVideo(videoId: string, error: Error) {
      this._setRequestEmbedVideoInProgress(videoId, Promise.reject(error));
    }

    /**
     * Sets the given embedded Kaltura player element (that has APIs) for the given video ID.
     *
     * @param videoId The video ID.
     * @param kalturaPlayer The embedded Kaltura player element (that has APIs).
     * @private
     */
    // Not using TypeScript `private` due to: microsoft/TypeScript#17744
    _setEmbeddedVideo(videoId: string, kalturaPlayer: any) {
      this._setRequestEmbedVideoInProgress(
        videoId,
        Promise.resolve(kalturaPlayer)
      );
      const { embeddedVideos: oldEmbeddedVideos } = this;
      this.embeddedVideos = {
        ...oldEmbeddedVideos,
        [videoId]: kalturaPlayer,
      };
      (this as unknown as C4DVideoPlayerComposite)._syncPlaybackState?.(
        videoId,
        kalturaPlayer
      );
    }

    _setAutoplayPreference(preference: boolean) {
      const updatedValue = preference ? '1' : '0';
      localStorage.setItem(`${this.prefersAutoplayStorageKey}`, updatedValue);
    }

    _getAutoplayPreference() {
      const storedValue = localStorage.getItem(
        `${this.prefersAutoplayStorageKey}`
      );

      if (storedValue === null) {
        return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      } else {
        return Boolean(parseInt(storedValue, 10));
      }
    }

    _getPlayerOptions() {
      const { backgroundMode, intersectionMode, autoPlay, muted } =
        this as unknown as C4DVideoPlayerComposite;
      /**
       * The overwritten media title.
       *
       * Quick and dirty turn around as C4DVideoPlayerComposite uses caption
       * and C4DLightboxVideoPlayer uses customVideoName and none are
       * part of the same type
       *
       * <c4d-video-player-container-v7 customVideoName="overwritten media title here">...
       *
       */

      let mediaTitle: string;

      if (this.lc.toLowerCase() === 'en') {
        mediaTitle = this?.['customVideoName'] || this?.['caption'];
      } else {
        mediaTitle = ' ';
      }

      let playerOptions: any = {};
      const autoplayPreference = this._getAutoplayPreference();

      switch (true) {
        case autoPlay:
          playerOptions = {
            muted,
            autoPlay: autoplayPreference,
          };
          break;

        case backgroundMode || intersectionMode:
          playerOptions = {
            playerMode: 'background',
            loop: true,
            muted: true,
            autoPlay: autoplayPreference,
          };
          break;

        default:
          playerOptions = {
            muted,
          };
          break;
      }

      if (mediaTitle) {
        playerOptions = {
          ...playerOptions,
          mediaTitle,
        };
      }

      /**
       * In the video player, the player type
       * will always be video
       */
      playerOptions.playerType = 'VIDEO';

      return playerOptions;
    }

    /**
     * Sets up and sends the API call for embedding video for the given video ID.
     *
     * @param videoId The video ID.
     * @private
     */
    // Not using TypeScript `private` due to: microsoft/TypeScript#17744
    async _embedVideoImpl(videoId: string) {
      const doc = Object.prototype.hasOwnProperty.call(this, 'getRootNode')
        ? (this.getRootNode() as Document | ShadowRoot)
        : this.ownerDocument;
      // Given Kaltura replaces the `<div>` here with `<iframe>` with the video player,
      // rendering this `<div>` in `renderLightDOM()` will cause the video player being clobbered
      const playerId = Math.random().toString(36).slice(2);
      const div = document.createElement('div');
      div.id = playerId;
      div.className = `${c4dPrefix}--video-player__video`;
      const { _videoPlayer: videoPlayer } = this;
      if (!videoPlayer) {
        throw new TypeError(
          'Cannot find the video player component to put the video content into.'
        );
      }
      // Parked in document.body, not videoPlayer, so Lit's renderLightDOM()
      // can't detach it mid-embed (the queue wait can run 6-20s) and orphan
      // legacyPromiseKWidget's getElementById(playerId) lookup.
      div.style.cssText = 'position:fixed;left:-9999px;visibility:hidden';
      document.body.appendChild(div);
      // Tracked so disconnectedCallback can remove it if this component is
      // torn down mid-queue, freeing the embed instead of leaving it to
      // finish as a hidden orphan.
      if (!this._ibmPendingEmbedDivs) {
        this._ibmPendingEmbedDivs = new Set();
      }
      this._ibmPendingEmbedDivs.add(div);

      let embedVideoHandle;
      try {
        // Run the embed and the metadata fetch in parallel — saves a round-trip.
        const [handle, { width, height }] = await Promise.all([
          KalturaPlayerAPI.embedMedia(
            videoId,
            playerId,
            this._getPlayerOptions()
          ),
          KalturaPlayerAPI.api(videoId),
        ]);
        embedVideoHandle = handle;

        // If we were disconnected during the wait, discard the embed.
        if (!this.isConnected) {
          div.remove();
          this._ibmPendingEmbedDivs?.delete(div);
          return null;
        }

        // Move the div (now containing Kaltura's iframe) into the video player.
        // Re-fetch _videoPlayer in case Lit re-rendered and replaced the element
        // while we were awaiting the embed queue.
        const currentVideoPlayer = this._videoPlayer ?? videoPlayer;
        div.style.cssText = '';
        currentVideoPlayer.appendChild(div);
        this._ibmPendingEmbedDivs?.delete(div);

        currentVideoPlayer.style.setProperty(
          '--native-file-width',
          `${width}px`
        );
        currentVideoPlayer.style.setProperty(
          '--native-file-height',
          `${height}px`
        );
        currentVideoPlayer.style.setProperty(
          '--native-file-aspect-ratio',
          `${width} / ${height}`
        );
      } catch (error) {
        // Clean up hidden div if embed failed
        if (div.parentElement) {
          div.remove();
        }
        this._ibmPendingEmbedDivs?.delete(div);
        throw error;
      }

      const playerEl = doc!.getElementById(playerId);
      if (playerEl) {
        playerEl.dataset.videoId = videoId;
      }
      const videoEmbed = doc!.getElementById(playerId)?.firstElementChild;
      if (videoEmbed) {
        (videoEmbed as HTMLElement).focus({ preventScroll: true });
      }
      return embedVideoHandle;
    }

    /**
     * Sends the API call for embedding video for the given video ID, and tracks the progress and the error of the REST call.
     *
     * @param videoId The video ID.
     * @internal
     */
    _embedMedia = async (videoId: string) => {
      const { _requestsEmbedVideo: requestsEmbedVideo } = this;
      const requestEmbedVideo = requestsEmbedVideo[videoId];

      if (requestEmbedVideo) {
        return requestEmbedVideo;
      }

      const promiseEmbedVideo = this._embedVideoImpl(videoId);

      this._setRequestEmbedVideoInProgress(videoId, promiseEmbedVideo);
      try {
        this._setEmbeddedVideo(videoId, await promiseEmbedVideo);
      } catch (error) {
        this._setErrorRequestEmbedVideo(videoId, error as Error);
      }
      return promiseEmbedVideo;
    };

    /**
     * Calls the data-* attribute transpose function to target `c4d-video-player`'s button element.
     */
    async firstUpdated() {
      window.requestAnimationFrame(() => {
        const button = this.querySelector(
          'c4d-video-player-v7'
        )?.shadowRoot?.querySelector('button');
        if (!this.getAttribute('href') && this.getAttribute('video-id')) {
          this.setAttribute(
            'href',
            `https://mediacenter.ibm.com/id/${this.getAttribute('video-id')}`
          );
        }
        this.transposeAttributes(button, ['href']);
      });

      //get LC
      const { lc } = await LocaleAPI.getLocale();
      this.lc = lc;
    }

    prefersAutoplayStorageKey = `${c4dPrefix}-background-video-prefers-autoplay`;
  }

  return C4DVideoPlayerContainerMixinImpl;
};

/**
 * Container component for video player.
 *
 * @element c4d-video-player-container-v7
 */
@customElement(`${c4dPrefix}-video-player-container-v7`)
class C4DVideoPlayerContainer extends ConnectMixin<
  VideoPlayerContainerState,
  MediaPlayerAPIActions,
  VideoPlayerContainerStateProps,
  ActionCreatorsMapObject<VideoPlayerActions>
>(
  store as Store<VideoPlayerContainerState, MediaPlayerAPIActions>,
  mapStateToProps,
  mapDispatchToProps
)(C4DVideoPlayerContainerMixin(C4DVideoPlayerComposite)) {}

/* @__GENERATE_REACT_CUSTOM_ELEMENT_TYPE__ */
export default C4DVideoPlayerContainer;
