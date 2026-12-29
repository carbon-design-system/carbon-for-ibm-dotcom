/**
 * @license
 *
 * Copyright IBM Corp. 2020, 2023
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { html, render } from 'lit/html.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import {
  VIDEO_PLAYER_CONTENT_STATE,
  VIDEO_PLAYER_PLAYING_MODE,
} from '../video-player';
// Above import is interface-only ref and thus code won't be brought into the build
import '../video-player';

const template = (props?) => {
  const {
    contentState,
    duration,
    formatCaption,
    formatDuration,
    hideCaption,
    disableImageZoom,
    name,
    thumbnailUrl,
    videoId,
    playingMode,
  } = props ?? {};
  return html`
    <c4d-video-player-v7
      content-state="${ifDefined(contentState)}"
      duration="${ifDefined(duration)}"
      ?hide-caption="${hideCaption}"
      ?disable-image-zoom="${disableImageZoom}"
      name="${ifDefined(name)}"
      thumbnail-url="${ifDefined(thumbnailUrl)}"
      video-id="${ifDefined(videoId)}"
      .formatCaption="${ifDefined(formatCaption)}"
      .formatDuration="${ifDefined(formatDuration)}"
      .playingMode="${ifDefined(playingMode)}">
    </c4d-video-player-v7>
  `;
};

describe('c4d-video-player-v7', function () {
  it('should render with minimum attributes', async function () {
    render(
      template({
        thumbnailUrl: 'about:blank',
      }),
      document.body
    );
    await Promise.resolve();
    expect(document.querySelector('c4d-video-player-v7')).toMatchSnapshot({
      mode: 'shadow',
    });
  });

  it('should render with various attributes', async function () {
    render(
      template({
        contentState: VIDEO_PLAYER_CONTENT_STATE.VIDEO,
        playingMode: VIDEO_PLAYER_PLAYING_MODE.INLINE,
        duration: 30,
        name: 'video-name-foo',
        videoId: 'video-id-foo',
      }),
      document.body
    );
    await Promise.resolve();
    expect(document.querySelector('c4d-video-player-v7')).toMatchSnapshot({
      mode: 'shadow',
    });
  });

  it('should not have disable-image-zoom attribute by default', async function () {
    render(
      template({
        thumbnailUrl: 'about:blank',
      }),
      document.body
    );
    await Promise.resolve();
    expect(
      document
        .querySelector('c4d-video-player-v7')!
        .hasAttribute('disable-image-zoom')
    ).toBe(false);
  });

  it('should reflect disable-image-zoom attribute when disableImageZoom is true', async function () {
    render(
      template({
        thumbnailUrl: 'about:blank',
        disableImageZoom: true,
      }),
      document.body
    );
    await Promise.resolve();
    expect(
      document
        .querySelector('c4d-video-player-v7')!
        .hasAttribute('disable-image-zoom')
    ).toBe(true);
  });

  it('should support hiding the caption (media title)', async function () {
    render(
      template({
        thumbnailUrl: 'about:blank',
        hideCaption: true,
      }),
      document.body
    );
    await Promise.resolve();
    expect(
      document
        .querySelector('c4d-video-player-v7')!
        .shadowRoot!.querySelector('.cds--video-player__video-caption')
    ).toBeNull();
  });

  it('should support custom caption (media title)/duration formatter for localization', async function () {
    render(
      template({
        duration: 60,
        name: 'video-name-foo',
        thumbnailUrl: 'about:blank',
        formatCaption({ duration, name }: { duration?: string; name: string }) {
          return `${name}-${duration}`;
        },
        formatDuration({ duration }: { duration?: number }) {
          return `${duration! / 60000}`;
        },
      }),
      document.body
    );
    await Promise.resolve();
    expect(
      document.querySelector('c4d-video-player-v7')!.getAttribute('aria-label')
    ).toBe('video-name-foo-1');
  });

  describe('toggling playback by clicking on the video', function () {
    let videoPlayer;
    let toggled;

    const setup = async (wrapper: HTMLElement = document.body) => {
      render(
        template({
          contentState: VIDEO_PLAYER_CONTENT_STATE.VIDEO,
          videoId: 'video-id-foo',
        }),
        wrapper
      );
      videoPlayer = wrapper.querySelector('c4d-video-player-v7');
      await videoPlayer.updateComplete;
      toggled = jasmine.createSpy();
      videoPlayer.addEventListener('c4d-video-player-toggle-playback', toggled);
    };

    const click = async (selector: string) => {
      await videoPlayer.updateComplete;
      videoPlayer.shadowRoot
        .querySelector(selector)
        .dispatchEvent(
          new MouseEvent('click', { bubbles: true, composed: true })
        );
    };

    it('should toggle once from the video area, and once from the button', async function () {
      await setup();
      videoPlayer.intersectionMode = true;
      await click('[part="video-container"]');
      expect(toggled).toHaveBeenCalledTimes(1);
      await click('button svg');
      expect(toggled).toHaveBeenCalledTimes(2);
    });

    it('should not toggle regular or decorative background videos', async function () {
      await setup();
      await click('[part="video-container"]');
      videoPlayer.intersectionMode = true;
      videoPlayer.backgroundMode = true;
      await click('[part="video-container"]');
      expect(toggled).not.toHaveBeenCalled();
    });

    it('should not toggle videos within a clickable card', async function () {
      const card = document.body.appendChild(
        document.createElement('c4d-card-in-card')
      );
      await setup(card);
      videoPlayer.intersectionMode = true;
      await click('[part="video-container"]');
      expect(toggled).not.toHaveBeenCalled();
      card.remove();
    });
  });

  afterEach(function () {
    render(undefined!, document.body);
  });
});
