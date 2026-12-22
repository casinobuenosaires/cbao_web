import {readFileSync,writeFileSync} from 'node:fs';
const config=readFileSync(new URL('./src/config.js',import.meta.url),'utf8');
const css=readFileSync(new URL('./src/banner.css',import.meta.url),'utf8');
const ageImage='data:image/webp;base64,'+readFileSync(new URL('./assets/aviso-18.webp',import.meta.url)).toString('base64');
const core=readFileSync(new URL('./src/banner-core.js',import.meta.url),'utf8');
writeFileSync(new URL('./aviso-18/banner.js',import.meta.url), '/* CBA Aviso +18 v1.0.1 · Activo solo en juegos */\n(function(){\n'+config+'\nconst STYLES = '+JSON.stringify(css)+';\nconst AGE_IMAGE = '+JSON.stringify(ageImage)+';\n'+core+'\n})();\n');
