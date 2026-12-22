/**
 * CI contract: the workflow tests what package.json promises. Every Node major
 * in engines.node runs in the matrix, the peer floor of @strapi/strapi has its
 * own job, and main is checked on push so the README badge shows main.
 */
import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const ci = readFileSync(join(root, '.github/workflows/ci.yml'), 'utf8');

test('the Node matrix covers every even Node major in engines.node', () => {
  const [, low, high] = pkg.engines.node.match(/>=\s*(\d+)\S*\s+<=\s*(\d+)/) || [];
  assert.ok(low && high, `cannot read engines.node "${pkg.engines.node}"`);
  const matrix = (ci.match(/node:\s*\[([^\]]*)\]/) || [])[1] || '';
  const tested = new Set(matrix.match(/\d+/g));
  const missing = [];
  for (let major = Number(low); major <= Number(high); major += 1) {
    if (major % 2 === 0 && !tested.has(String(major))) missing.push(major);
  }
  assert.deepEqual(missing, []);
});

test('a CI job installs the @strapi/strapi peer floor', () => {
  // The job may use a later patch of the floor's minor version when npm has
  // deprecated the first patches, but never a later minor.
  const floor = pkg.peerDependencies['@strapi/strapi'].replace(/^[\^~]/, '').split('.');
  const job = ((ci.match(/STRAPI_FLOOR:\s*([\d.]+)/) || [])[1] || '').split('.');
  assert.deepEqual(job.slice(0, 2), floor.slice(0, 2));
  assert.ok(Number(job[2]) >= Number(floor[2]), `job ${job.join('.')} below floor`);
  assert.match(ci, /"@strapi\/strapi@\$STRAPI_FLOOR"/);
});

test('CI runs on push to main', () => {
  assert.match(ci, /^ {2}push:\n {4}branches:\n {6}- main$/m);
});

test('workflows install from the lockfile without --legacy-peer-deps', () => {
  // The lockfile is generated with full peer resolution (npm 10), so plain
  // `npm ci` works on npm 10, 11 and 12. --legacy-peer-deps would hide a
  // regenerated lockfile that npm ci without the flag rejects again.
  // One exception: the informational React 19 job swaps React with
  // `npm install --no-save` after `npm ci`. React 19 is outside the peer range
  // on purpose, and neither plain npm nor --force gives a usable tree there.
  const react19 =
    /^ {8}run: npm install --no-save --legacy-peer-deps --ignore-scripts react@19 react-dom@19$/m;
  for (const file of ['ci.yml', 'release.yml', 'dependency-auto-merge.yml']) {
    const text = readFileSync(join(root, '.github/workflows', file), 'utf8').replace(react19, '');
    assert.doesNotMatch(text, /--legacy-peer-deps/, file);
    assert.match(text, /run: npm ci --ignore-scripts/, file);
  }
});

/**
 * Resolves `dep` from the lockfile entry at `from` the way Node does: the
 * nearest `node_modules/<dep>` in the entry's own folder or a parent folder.
 *
 * @param {Record<string, { version: string }>} packages `packages` of package-lock.json.
 * @param {string} from Lockfile key of the requiring package, for example `node_modules/a/node_modules/b`.
 * @param {string} dep Package name to resolve.
 * @returns {{ key: string, version: string } | null} The resolved entry, or null.
 */
const resolveInLock = (packages, from, dep) => {
  let dir = from;
  for (;;) {
    const key = dir ? `${dir}/node_modules/${dep}` : `node_modules/${dep}`;
    if (packages[key]) return { key, version: packages[key].version };
    if (!dir) return null;
    const parent = dir.replace(/\/?node_modules\/(?:@[^/]+\/)?[^/]+$/, '');
    if (parent === dir) return null;
    dir = parent;
  }
};

test('the lockfile keeps Strapi on date-fns 2 and gives an installed date-fns 4 to @base-ui/react', () => {
  // @strapi/* pin date-fns 2.30.0; @base-ui/react (via @strapi/design-system)
  // has an optional peer date-fns ^4. npm 10 installed that optional peer, and
  // a lockfile written with --legacy-peer-deps could leave @base-ui/react next
  // to the 2.30.0 copy, so plain `npm ci` failed with "lock file's
  // date-fns@2.30.0 does not satisfy date-fns@4.4.0". npm 11, which CI uses,
  // leaves optional peers out, so @base-ui/react may have no nested copy; it
  // then sees the 2.30.0 root copy only because its own `date-fns` import sits
  // in the unused temporal adapter. The guard: when the lockfile carries a
  // date-fns 4 copy for @base-ui/react, @base-ui/react must resolve it. npm may
  // hoist either copy to the root, so this checks what each package resolves,
  // not where the copies sit.
  const { packages } = JSON.parse(readFileSync(join(root, 'package-lock.json'), 'utf8'));
  const baseUi = Object.keys(packages).filter((key) => key.endsWith('node_modules/@base-ui/react'));
  assert.ok(baseUi.length > 0, '@base-ui/react is in the lockfile');
  const hasDateFns4 = Object.entries(packages).some(
    ([key, entry]) => key.endsWith('node_modules/date-fns') && /^4\./.test(entry.version)
  );
  if (hasDateFns4) {
    for (const key of baseUi) {
      const resolved = resolveInLock(packages, key, 'date-fns');
      assert.ok(resolved, `${key} resolves date-fns`);
      assert.match(resolved.version, /^4\./, `${key} resolves ${resolved.key}`);
    }
  }
  const strapi = Object.entries(packages).filter(
    ([key, entry]) => /node_modules\/@strapi\/[^/]+$/.test(key) && entry.dependencies?.['date-fns']
  );
  assert.ok(strapi.length > 0, 'some @strapi/* package depends on date-fns');
  for (const [key, entry] of strapi) {
    const resolved = resolveInLock(packages, key, 'date-fns');
    assert.ok(resolved, `${key} resolves date-fns`);
    assert.equal(
      resolved.version,
      entry.dependencies['date-fns'],
      `${key} resolves ${resolved.key}`
    );
  }
});
