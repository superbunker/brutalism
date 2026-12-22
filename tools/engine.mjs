// Loads the engine straight out of index.html, so there is only one copy of it.
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const src = html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
export default new Function(src + '\nreturn Brutalism;')();
