import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const blogDirectory = join(process.cwd(), 'src', 'content', 'blog');

function todayLocal() {
	const now = new Date();
	return [
		now.getFullYear(),
		String(now.getMonth() + 1).padStart(2, '0'),
		String(now.getDate()).padStart(2, '0'),
	].join('-');
}

async function findMarkdownFiles(directory) {
	const entries = await readdir(directory, { withFileTypes: true });
	const files = await Promise.all(
		entries.map(async (entry) => {
			const path = join(directory, entry.name);
			if (entry.isDirectory()) return findMarkdownFiles(path);
			return entry.isFile() && entry.name.endsWith('.md') ? [path] : [];
		}),
	);

	return files.flat();
}

const pubDate = todayLocal();
const files = await findMarkdownFiles(blogDirectory);
let updatedCount = 0;

for (const file of files) {
	const contents = await readFile(file, 'utf8');
	const frontmatter = contents.match(/^---\r?\n([\s\S]*?)\r?\n---(?=\r?\n|$)/);

	if (!frontmatter) {
		throw new Error(`Missing YAML frontmatter in ${relative(process.cwd(), file)}`);
	}

	if (/^pubDate\s*:/m.test(frontmatter[1])) continue;

	const newline = frontmatter[0].includes('\r\n') ? '\r\n' : '\n';
	const updatedFrontmatter = frontmatter[0].replace(
		/\r?\n---$/,
		`${newline}pubDate: ${pubDate}${newline}---`,
	);

	await writeFile(file, contents.replace(frontmatter[0], updatedFrontmatter));
	console.log(`Added pubDate: ${pubDate} to ${relative(process.cwd(), file)}`);
	updatedCount += 1;
}

if (updatedCount === 0) {
	console.log('All blog posts already have a publication date.');
}
