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
import C4DVideoPlayer from '../video-player';
import C4DVideoPlayerComposite from '../video-player-composite';
// Above import is interface-only ref and thus code won't be brought into the build
import '../video-player-composite';

const template = (props?) => {
  const {
    embeddedVideos,
    formatCaption,
    formatDuration,
    hideCaption,
    videoId,
    mediaData,
    playingMode,
  } = props ?? {};
  return html`
    <c4d-video-player-composite-v7
      ?hide-caption="${hideCaption}"
      video-id="${ifDefined(videoId)}"
      .embeddedVideos="${ifDefined(embeddedVideos)}"
      .formatCaption="${ifDefined(formatCaption)}"
      .formatDuration="${ifDefined(formatDuration)}"
      .mediaData="${ifDefined(mediaData)}"
      .playingMode="${ifDefined(playingMode)}">
    </c4d-video-player-composite-v7>
  `;
};

describe('c4d-video-player-composite-v7', function () {
  it('should send props to video player', async function () {
    const formatCaption = () => {};
    const formatDuration = () => {};
    render(
      template({
        formatCaption,
        formatDuration,
        hideCaption: true,
        videoId: 'video-id-foo',
      }),
      document.body
    );
    await Promise.resolve(); // Micro-task cycle for `VideoPlayer`
    await Promise.resolve(); // Update cycle to render with `VideoPlayer` results
    const videoPlayer = document.querySelector(
      'c4d-video-player-v7'
    ) as C4DVideoPlayer;
    expect(videoPlayer.formatCaption).toBe(formatCaption);
    expect(videoPlayer.formatDuration).toBe(formatDuration);
    expect(videoPlayer.hideCaption).toBe(true);
  });

  it('should render the video player', async function () {
    const mediaData = {
      'video-id-foo': {
        name: 'video-name-foo',
        duration: 120,
      },
    };

    render(template({ mediaData, videoId: 'video-id-foo' }), document.body);
    await Promise.resolve();
    expect(
      document.querySelector('c4d-video-player-composite-v7')
    ).toMatchSnapshot();
  });

  it('should activate/deactivate videos as user switches video', async function () {
    render(template({ videoId: 'video-id-foo' }), document.body);
    await Promise.resolve();

    const videoPlayerComposite = document.querySelector(
      'c4d-video-player-composite-v7'
    ) as C4DVideoPlayerComposite;
    videoPlayerComposite.querySelector('c4d-video-player-v7')!.innerHTML = `
      <div data-video-id="video-id-foo"></div>
      <div data-video-id="video-id-bar"></div>
      <div data-video-id="video-id-baz"></div>
    `;

    const embeddedVideoFoo = videoPlayerComposite.querySelector(
      '[data-video-id="video-id-foo"]'
    );
    const embeddedVideoBar = videoPlayerComposite.querySelector(
      '[data-video-id="video-id-bar"]'
    );
    const embeddedVideoBaz = videoPlayerComposite.querySelector(
      '[data-video-id="video-id-baz"]'
    );

    (embeddedVideoFoo as any).play = jasmine.createSpy();
    (embeddedVideoBar as any).play = jasmine.createSpy();
    (embeddedVideoBaz as any).play = jasmine.createSpy();
    (embeddedVideoFoo as any).pause = jasmine.createSpy();
    (embeddedVideoBar as any).pause = jasmine.createSpy();
    (embeddedVideoBaz as any).pause = jasmine.createSpy();

    videoPlayerComposite.videoId = 'video-id-bar';
    videoPlayerComposite.embeddedVideos = {
      'video-id-foo': embeddedVideoFoo,
      'video-id-bar': embeddedVideoBar,
      'video-id-baz': embeddedVideoBaz,
    };
    await Promise.resolve();
    expect((embeddedVideoFoo as any).pause).toHaveBeenCalled();
    expect((embeddedVideoBar as any).play).toHaveBeenCalledWith();
    expect((embeddedVideoBaz as any).pause).toHaveBeenCalledWith();
  });

  describe('syncing the playback state with the embedded player', function () {
    let composite;
    let player;

    const emit = (
      type: string,
      state: { paused: boolean; ended?: boolean }
    ) => {
      Object.assign(player, { ended: false }, state);
      player.dispatchEvent(new Event(type));
    };

    beforeEach(async function () {
      render(template({ videoId: 'video-id-foo' }), document.body);
      await Promise.resolve();
      composite = document.querySelector('c4d-video-player-composite-v7');
      composite.intersectionMode = true;
      player = Object.assign(new EventTarget(), { paused: true, ended: false });
      composite._syncPlaybackState('video-id-foo', player);
    });

    it('should follow the player, and update the button', async function () {
      const videoPlayer = composite.querySelector('c4d-video-player-v7');
      videoPlayer.intersectionMode = true;
      const label = async () => {
        await composite.updateComplete;
        await videoPlayer.updateComplete;
        return videoPlayer.shadowRoot
          .querySelector('button')
          .getAttribute('aria-label');
      };

      emit('play', { paused: false });
      expect(composite.isPlaying).toBe(true);
      expect(await label()).toBe('Pause');

      // Unrelated changes in the player's DOM must not reset the state.
      videoPlayer.appendChild(document.createElement('div'));
      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(await label()).toBe('Pause');

      emit('pause', { paused: true });
      expect(composite.isPlaying).toBe(false);
      expect(await label()).toBe('Play');
    });

    it('should ignore the pause emitted when an ambient video loops', function () {
      emit('play', { paused: false });
      emit('pause', { paused: true, ended: true });
      expect(composite.isPlaying).toBe(true);
    });

    it('should ignore players of other videos', function () {
      composite._syncPlaybackState(
        'video-id-bar',
        Object.assign(new EventTarget(), { paused: false })
      );
      expect(composite.isPlaying).toBe(false);
    });
  });

  afterEach(function () {
    render(undefined!, document.body);
  });
});
