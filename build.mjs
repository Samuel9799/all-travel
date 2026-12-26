import {readFile,writeFile,mkdir} from 'node:fs/promises';
const html=await readFile('src/main.html','utf8');
const css=await readFile('src/brand.css','utf8');
const model=(await readFile('src/model.mjs','utf8')).replace(/export \{[^}]+\};\s*$/,'');
const js=model+'\n'+await readFile('src/app.js','utf8');
const output=html.replace('/* BRAND */',()=>css).replace('/* APP */',()=>js.replace(/<\/script/gi,'<\\/script'));
await writeFile('index.html',output);
await mkdir('public',{recursive:true});
await writeFile('public/index.html',output);
