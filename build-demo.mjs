import { readFileSync, writeFileSync, readdirSync } from 'fs';

const distDir = 'dist/assets';
const files = readdirSync(distDir);
const cssFile = files.find(f => f.endsWith('.css'));
const jsFile = files.find(f => f.endsWith('.js'));

const css = readFileSync(`${distDir}/${cssFile}`, 'utf8');
let js = readFileSync(`${distDir}/${jsFile}`, 'utf8');

// Escape </script> inside JS to prevent HTML parser breakage
js = js.replaceAll('</script>', '<\\/script>');

const out = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Builder School — Demo</title>
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script type="module">${js}</script>
</body>
</html>`;

writeFileSync('builder-school-demo.html', out, 'utf8');
console.log('Done! Size:', (Buffer.byteLength(out) / 1024).toFixed(0), 'KB');
