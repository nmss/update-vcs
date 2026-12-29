import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import gitLabel from '../git-label.js';

test('show a Git branch beside the path, including names with slashes', async t => {
	const dir = mkdtempSync(join(tmpdir(), 'update-vcs test-'));
	t.after(() => rmSync(dir, { recursive: true, force: true }));
	const git = (...args) => execFileSync('git', args, { cwd: dir, stdio: 'pipe' });

	git('init', '--template=', '-b', 'feature/one');
	assert.equal(await gitLabel(dir), `${dir} [feature/one]`);

	// A raw object ID represents a detached HEAD. No commit or checkout is needed.
	writeFileSync(join(dir, '.git', 'HEAD'), '1'.repeat(40) + '\n');
	assert.equal(await gitLabel(dir), dir);
});

test('a failed branch lookup leaves the original path intact', async () => {
	const missing = join(tmpdir(), 'update-vcs-missing', 'missing-repository');
	assert.equal(await gitLabel(missing), missing);
});
