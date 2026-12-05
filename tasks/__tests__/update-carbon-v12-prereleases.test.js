/**
 * Copyright IBM Corp. 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

'use strict';

const {
  parsePrerelease,
  comparePrerelease,
  selectChannel,
  resolveEntry,
} = require('../update-carbon-v12-prereleases');

const NAME = '@carbon/example';

describe('update-carbon-v12-prereleases', () => {
  describe('parsePrerelease / comparePrerelease', () => {
    it('parses the three prerelease channels', () => {
      expect(parsePrerelease('12.0.0-alpha.7')).toMatchObject({
        major: 12,
        channel: 'alpha',
        n: 7,
      });
      expect(parsePrerelease('2.0.0-beta.1').channel).toBe('beta');
      expect(parsePrerelease('2.0.0-rc.0').channel).toBe('rc');
    });

    it('returns null for unrecognised versions', () => {
      expect(parsePrerelease('12.0.0')).toBeNull();
      expect(parsePrerelease('^12.0.0-alpha.2')).toBeNull();
      expect(parsePrerelease('latest')).toBeNull();
    });

    it('orders by channel, then X.Y.Z, then n', () => {
      const p = parsePrerelease;
      expect(
        comparePrerelease(p('2.0.0-beta.1'), p('3.0.0-alpha.9'))
      ).toBeGreaterThan(0);
      expect(
        comparePrerelease(p('3.0.0-alpha.1'), p('2.0.0-alpha.9'))
      ).toBeGreaterThan(0);
      expect(
        comparePrerelease(p('3.0.0-alpha.2'), p('3.0.0-alpha.10'))
      ).toBeLessThan(0);
      expect(comparePrerelease(p('3.0.0-rc.1'), p('3.0.0-rc.1'))).toBe(0);
    });
  });

  describe('selectChannel (auto-detect)', () => {
    it('uses alpha when only alpha is present', () => {
      expect(selectChannel(NAME, { 'v12-alpha': '1.0.0-alpha.3' })).toEqual({
        channel: 'alpha',
        tag: 'v12-alpha',
        version: '1.0.0-alpha.3',
      });
    });

    it('prefers beta over alpha', () => {
      const tags = { 'v12-alpha': '1.0.0-alpha.9', 'v12-beta': '1.0.0-beta.1' };
      expect(selectChannel(NAME, tags).channel).toBe('beta');
    });

    it('prefers rc when all three are present', () => {
      const tags = {
        'v12-alpha': '1.0.0-alpha.9',
        'v12-beta': '1.0.0-beta.4',
        'v12-rc': '1.0.0-rc.0',
      };
      expect(selectChannel(NAME, tags)).toMatchObject({
        channel: 'rc',
        version: '1.0.0-rc.0',
      });
    });

    it('ignores a stale alpha tag once beta is published', () => {
      const tags = {
        'v12-alpha': '1.0.0-alpha.99',
        'v12-beta': '1.0.0-beta.0',
      };
      expect(selectChannel(NAME, tags)).toMatchObject({
        channel: 'beta',
        version: '1.0.0-beta.0',
      });
    });

    it('throws when no tag is present, naming the package and tags', () => {
      expect(() => selectChannel(NAME, { latest: '1.0.0' })).toThrow(
        /@carbon\/example.*v12-rc, v12-beta, v12-alpha/
      );
    });
  });

  describe('resolveEntry (auto-detect)', () => {
    const selected = (version, channel = 'alpha') => ({
      channel,
      tag: `v12-${channel}`,
      version,
    });

    it('updates to a newer version', () => {
      expect(
        resolveEntry(NAME, '1.0.0-alpha.2', selected('1.0.0-alpha.5'), false)
      ).toEqual({ status: 'update', newVersion: '1.0.0-alpha.5' });
    });

    it('moves from alpha to beta', () => {
      expect(
        resolveEntry(
          NAME,
          '1.0.0-alpha.20',
          selected('1.0.0-beta.0', 'beta'),
          false
        )
      ).toEqual({ status: 'update', newVersion: '1.0.0-beta.0' });
    });

    it('reports up to date when equal', () => {
      expect(
        resolveEntry(NAME, '1.0.0-alpha.5', selected('1.0.0-alpha.5'), false)
      ).toEqual({ status: 'up-to-date', newVersion: '1.0.0-alpha.5' });
    });

    it('skips when the pin is already ahead of the tag', () => {
      expect(
        resolveEntry(NAME, '1.0.0-beta.1', selected('1.0.0-alpha.9'), false)
      ).toEqual({ status: 'skipped', newVersion: '1.0.0-beta.1' });
    });

    it('throws on an unrecognised current pin', () => {
      expect(() =>
        resolveEntry(NAME, '^1.0.0', selected('1.0.0-alpha.5'), false)
      ).toThrow(/Cannot parse the current version of @carbon\/example/);
    });
  });

  describe('--channel override', () => {
    it('selects only the named channel when present', () => {
      const tags = { 'v12-alpha': '1.0.0-alpha.9', 'v12-beta': '1.0.0-beta.1' };
      expect(selectChannel(NAME, tags, 'alpha')).toMatchObject({
        channel: 'alpha',
        version: '1.0.0-alpha.9',
      });
    });

    it('throws without falling back when the named tag is missing', () => {
      const tags = { 'v12-alpha': '1.0.0-alpha.9' };
      expect(() => selectChannel(NAME, tags, 'rc')).toThrow(
        /@carbon\/example.*Tried: v12-rc\./
      );
    });

    it('applies and labels a downgrade', () => {
      const selected = {
        channel: 'beta',
        tag: 'v12-beta',
        version: '1.0.0-beta.1',
      };
      expect(resolveEntry(NAME, '1.0.0-rc.0', selected, true)).toEqual({
        status: 'downgrade',
        newVersion: '1.0.0-beta.1',
      });
    });

    it('applies an unrecognised pin without a label or error', () => {
      const selected = {
        channel: 'alpha',
        tag: 'v12-alpha',
        version: '1.0.0-alpha.9',
      };
      expect(resolveEntry(NAME, '^1.0.0', selected, true)).toEqual({
        status: 'update',
        newVersion: '1.0.0-alpha.9',
      });
    });

    it('reports up to date when equal', () => {
      const selected = {
        channel: 'alpha',
        tag: 'v12-alpha',
        version: '1.0.0-alpha.9',
      };
      expect(resolveEntry(NAME, '1.0.0-alpha.9', selected, true).status).toBe(
        'up-to-date'
      );
    });
  });
});
