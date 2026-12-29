import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);

export default async function gitLabel(pathname) {
	const label = pathname || '.';
	try {
		const { stdout } = await run('git', ['symbolic-ref', '--quiet', '--short', 'HEAD'], { cwd: label });
		const branch = stdout.trim();
		return branch ? `${label} [${branch}]` : label;
	} catch {
		// Detached HEAD or an unreadable repository should not block the update.
		return label;
	}
}
