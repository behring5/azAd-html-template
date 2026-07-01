const fs = require('fs');
const path = require('path');
const sass = require('sass');
const CleanCSS = require('clean-css');
const { minify } = require('terser');
const archiver = require('archiver');

const rootDir = path.join(__dirname, '..');
const srcDir = path.join(rootDir, 'src');
const distDir = path.join(rootDir, 'dist');
const zipPath = path.join(rootDir, 'azAd-html-template.zip');

async function build() {
	fs.rmSync(distDir, { recursive: true, force: true });
	fs.mkdirSync(distDir, { recursive: true });

	buildCss();
	await buildJs();
	buildHtml();

	console.log('Build complete: ./dist');

	if (process.argv.includes('--zip')) {
		await zipDist();
		console.log(`Zip created: ${path.relative(rootDir, zipPath)}`);
	}
}

function zipDist() {
	return new Promise((resolve, reject) => {
		fs.rmSync(zipPath, { force: true });

		const output = fs.createWriteStream(zipPath);
		const archive = archiver('zip', { zlib: { level: 9 } });

		output.on('close', resolve);
		archive.on('error', reject);

		archive.pipe(output);
		archive.directory(distDir, false);
		archive.finalize();
	});
}

function buildCss() {
	const compiled = sass.compile(path.join(srcDir, 'style.scss'));
	const minified = new CleanCSS().minify(compiled.css);
	fs.writeFileSync(path.join(distDir, 'style.min.css'), minified.styles);
}

async function buildJs() {
	const azAd = fs.readFileSync(path.join(srcDir, 'azAd.js'), 'utf8');
	const template = fs.readFileSync(path.join(srcDir, 'azAd-html.js'), 'utf8');
	const merged = azAd + '\n' + template;

	const minified = await minify(merged);
	fs.writeFileSync(path.join(distDir, 'azAd-html.min.js'), minified.code);
}

function buildHtml() {
	let html = fs.readFileSync(path.join(srcDir, 'index.html'), 'utf8');
	html = html.replace(/[ \t]*<script src="\.\/azAd\.js"><\/script>\r?\n/, '');
	html = html.replace('./azAd-html.js', './azAd-html.min.js');
	fs.writeFileSync(path.join(distDir, 'index.html'), html);
}

build().catch((err) => {
	console.error(err);
	process.exit(1);
});
