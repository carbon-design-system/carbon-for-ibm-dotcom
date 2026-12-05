#!/usr/bin/env node

/**
 * Copyright IBM Corp. 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

'use strict';

/**
 * Updates the `@carbon/*` v12 prerelease pins (alpha, beta, rc) in the
 * `styles` and `web-components` packages.
 *
 * `yarn up` cannot resolve dist-tags that start with "v" (such as `v12-alpha`),
 * so this script looks the versions up with `npm view` and edits `package.json`
 * directly. By default it picks the most advanced published channel per package
 * (rc, then beta, then alpha) and never moves a package backwards. Use
 * `--channel <alpha|beta|rc>` to force one channel for every package.
 *
 * Usage:
 *   node tasks/update-carbon-v12-prereleases.js [--dry-run] [--channel alpha|beta|rc]
 */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const chalk = require('chalk');
const { Command } = require('commander');

const rootDir = path.resolve(__dirname, '..');

/**
 * The v12 prerelease channels, ordered from least to most advanced.
 * The `v12-beta` and `v12-rc` tag names are assumed. Correct them here if
 * Carbon names them differently.
 */
const CHANNELS = [
  { name: 'alpha', tag: 'v12-alpha' },
  { name: 'beta', tag: 'v12-beta' },
  { name: 'rc', tag: 'v12-rc' },
];

/**
 * The `package.json` sections and packages to update.
 */
const TARGETS = [
  {
    file: 'packages/styles/package.json',
    section: 'dependencies',
    packages: [
      '@carbon/icons-react',
      '@carbon/layout',
      '@carbon/styles',
      '@carbon/themes',
      '@carbon/type',
    ],
  },
  {
    file: 'packages/web-components/package.json',
    section: 'dependencies',
    packages: [
      '@carbon/icons',
      '@carbon/layout',
      '@carbon/motion',
      '@carbon/styles',
      '@carbon/web-components',
    ],
  },
  {
    file: 'packages/web-components/package.json',
    section: 'optionalDependencies',
    packages: ['@carbon/icons-react'],
  },
  {
    file: 'packages/web-components/package.json',
    section: 'devDependencies',
    packages: [
      '@carbon/icon-helpers',
      '@carbon/icons-react',
      '@carbon/pictograms-react',
      '@carbon/react',
      '@carbon/type',
    ],
  },
];

const PRERELEASE_REGEX = /^(\d+)\.(\d+)\.(\d+)-(alpha|beta|rc)\.(\d+)$/;

/**
 * Parses a version of the form `X.Y.Z-<alpha|beta|rc>.<n>`.
 *
 * @param {string} version The version.
 * @returns {{major: number, minor: number, patch: number, channel: string, rank: number, n: number}|null}
 *   The parsed version, or `null` if it is not in a recognised format.
 */
function parsePrerelease(version) {
  const match = PRERELEASE_REGEX.exec(version);
  if (!match) {
    return null;
  }
  const [, major, minor, patch, channel, n] = match;
  return {
    major: Number(major),
    minor: Number(minor),
    patch: Number(patch),
    channel,
    rank: CHANNELS.findIndex(({ name }) => name === channel),
    n: Number(n),
  };
}

/**
 * Compares two parsed prerelease versions by channel rank, then `X.Y.Z`, then `<n>`.
 *
 * @param {object} a The first parsed version.
 * @param {object} b The second parsed version.
 * @returns {number} A negative number if `a < b`, a positive number if `a > b`, otherwise `0`.
 */
function comparePrerelease(a, b) {
  return (
    a.rank - b.rank ||
    a.major - b.major ||
    a.minor - b.minor ||
    a.patch - b.patch ||
    a.n - b.n
  );
}

/**
 * Picks the dist-tag to use for a package.
 *
 * @param {string} name The package name.
 * @param {{[key: string]: string}} distTags The package's dist-tags.
 * @param {string} [channelOverride] The `--channel` value. When set, only that channel's tag is used.
 * @returns {{channel: string, tag: string, version: string}} The selected channel, tag and version.
 */
function selectChannel(name, distTags, channelOverride) {
  const candidates = channelOverride
    ? CHANNELS.filter(({ name: channel }) => channel === channelOverride)
    : [...CHANNELS].reverse();
  const found = candidates.find(({ tag }) => distTags && distTags[tag]);
  if (!found) {
    const tried = candidates.map(({ tag }) => tag).join(', ');
    throw new Error(
      `No dist-tag found for ${name}. Tried: ${tried}. Available tags: ${Object.keys(
        distTags || {}
      ).join(', ')}`
    );
  }
  return {
    channel: found.name,
    tag: found.tag,
    version: distTags[found.tag],
  };
}

/**
 * Decides what to do with a single dependency entry.
 *
 * @param {string} name The package name.
 * @param {string} current The current pinned version.
 * @param {{channel: string, tag: string, version: string}} selected The selected channel and version.
 * @param {boolean} forced `true` if `--channel` was given.
 * @returns {{status: 'update'|'downgrade'|'up-to-date'|'skipped', newVersion: string}}
 *   The decision. `newVersion` is the version that should be written.
 */
function resolveEntry(name, current, selected, forced) {
  const currentParsed = parsePrerelease(current);
  const candidateParsed = parsePrerelease(selected.version);

  if (forced) {
    if (current === selected.version) {
      return { status: 'up-to-date', newVersion: current };
    }
    const isDowngrade =
      currentParsed &&
      candidateParsed &&
      comparePrerelease(candidateParsed, currentParsed) < 0;
    return {
      status: isDowngrade ? 'downgrade' : 'update',
      newVersion: selected.version,
    };
  }

  if (!currentParsed) {
    throw new Error(
      `Cannot parse the current version of ${name} ("${current}"). Expected X.Y.Z-<alpha|beta|rc>.<n>.`
    );
  }
  if (!candidateParsed) {
    throw new Error(
      `Cannot parse the ${selected.tag} version of ${name} ("${selected.version}"). Expected X.Y.Z-<alpha|beta|rc>.<n>.`
    );
  }
  const diff = comparePrerelease(candidateParsed, currentParsed);
  if (diff > 0) {
    return { status: 'update', newVersion: selected.version };
  }
  return { status: diff === 0 ? 'up-to-date' : 'skipped', newVersion: current };
}

/**
 * Reads the dist-tags of a package from the npm registry.
 *
 * @param {string} name The package name.
 * @returns {{[key: string]: string}} The dist-tags.
 */
function fetchDistTags(name) {
  let output;
  try {
    output = execFileSync('npm', ['view', name, 'dist-tags', '--json'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (error) {
    throw new Error(
      `npm view failed for ${name}: ${(error.stderr || error.message).trim()}`
    );
  }
  try {
    return JSON.parse(output);
  } catch (error) {
    throw new Error(`Could not parse npm view output for ${name}: ${output}`);
  }
}

/**
 * Resolves every target entry in memory. Nothing is written here.
 *
 * @param {object} options The options.
 * @param {string} [options.channel] The `--channel` value.
 * @returns {{files: Map<string, object>, entries: object[]}} The parsed files and the decided entries.
 */
function resolveAll({ channel }) {
  const names = [...new Set(TARGETS.flatMap(({ packages }) => packages))];
  const selections = new Map();
  names.forEach((name) => {
    selections.set(name, selectChannel(name, fetchDistTags(name), channel));
  });

  const files = new Map();
  const entries = [];
  TARGETS.forEach(({ file, section, packages }) => {
    if (!files.has(file)) {
      files.set(
        file,
        JSON.parse(fs.readFileSync(path.join(rootDir, file), 'utf8'))
      );
    }
    const contents = files.get(file);
    packages.forEach((name) => {
      const current = contents[section] && contents[section][name];
      if (!current) {
        throw new Error(`${name} is missing from ${section} in ${file}.`);
      }
      const selected = selections.get(name);
      entries.push({
        file,
        section,
        name,
        current,
        selected,
        ...resolveEntry(name, current, selected, Boolean(channel)),
      });
    });
  });
  return { files, entries };
}

/**
 * Prints the summary of the decided entries.
 *
 * @param {object[]} entries The entries.
 * @param {boolean} dryRun `true` if this is a dry run.
 */
function printSummary(entries, dryRun) {
  /* eslint-disable no-console */
  console.log(`\nSummary${dryRun ? ' (dry run, nothing written)' : ''}:`);
  let currentFile;
  entries.forEach(
    ({ file, section, name, current, newVersion, selected, status }) => {
      if (file !== currentFile) {
        console.log(`\n${file}`);
        currentFile = file;
      }
      const label = `  ${section}: ${name}`;
      switch (status) {
        case 'update':
          console.log(
            chalk.green(
              `${label}: ${current} -> ${newVersion} [${selected.channel}]`
            )
          );
          break;
        case 'downgrade':
          console.log(
            chalk.red(
              `${label}: ${current} -> ${newVersion} [${selected.channel}] DOWNGRADE`
            )
          );
          break;
        case 'skipped':
          console.log(
            `${label}: ${current} skipped, ${selected.version} [${selected.channel}] would downgrade`
          );
          break;
        default:
          console.log(`${label}: ${current} already up to date`);
      }
    }
  );
  /* eslint-enable no-console */
}

/**
 * Runs the script.
 *
 * @param {string[]} argv The command line arguments.
 */
function main(argv) {
  const program = new Command();

  program
    .option('--dry-run', 'print the planned changes without writing anything')
    .option(
      '--channel <channel>',
      `use only this channel's tag for every package (${CHANNELS.map(
        ({ name }) => name
      ).join('|')})`
    )
    .parse(argv);
  const { dryRun, channel } = program;

  if (channel && !CHANNELS.some(({ name }) => name === channel)) {
    throw new Error(
      `Invalid --channel "${channel}". Valid choices: ${CHANNELS.map(
        ({ name }) => name
      ).join(', ')}.`
    );
  }

  console.log('Looking for updated @carbon v12 prerelease dependencies...'); // eslint-disable-line no-console
  const { files, entries } = resolveAll({ channel });
  const changed = entries.filter(
    ({ status }) => status === 'update' || status === 'downgrade'
  );
  printSummary(entries, dryRun);

  if (dryRun || changed.length === 0) {
    if (!dryRun) {
      console.log('\nNothing to update.'); // eslint-disable-line no-console
    }
    return;
  }

  changed.forEach(({ file, section, name, newVersion }) => {
    files.get(file)[section][name] = newVersion;
  });
  new Set(changed.map(({ file }) => file)).forEach((file) => {
    fs.writeFileSync(
      path.join(rootDir, file),
      `${JSON.stringify(files.get(file), null, 2)}\n`
    );
  });

  console.log('\nRunning yarn install...'); // eslint-disable-line no-console
  execFileSync('yarn', ['install'], { cwd: rootDir, stdio: 'inherit' });
}

if (require.main === module) {
  try {
    main(process.argv);
  } catch (error) {
    console.error(error.message); // eslint-disable-line no-console
    process.exit(1);
  }
}

module.exports = {
  CHANNELS,
  TARGETS,
  parsePrerelease,
  comparePrerelease,
  selectChannel,
  resolveEntry,
};
