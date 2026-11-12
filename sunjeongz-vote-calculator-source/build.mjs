import {readFile,writeFile,mkdir} from 'node:fs/promises';
const root=new URL('./',import.meta.url);
let template=await readFile(new URL('template.html',root),'utf8');
const core=await readFile(new URL('core.js',root),'utf8');
const ui=await readFile(new URL('ui.js',root),'utf8');
const hashes=JSON.parse(await readFile(new URL('password-hashes.json',root),'utf8'));
if(!Array.isArray(hashes)||hashes.length===0||hashes.some(hash=>!/^[a-f0-9]{64}$/.test(hash)))throw new Error('password-hashes.json must contain SHA-256 hashes.');
for(const [placeholder,file] of [['__PHOTO_MAIN__','together.jpg'],['__PHOTO_HERO__','together-alt.jpg']]){
  const bytes=await readFile(new URL(`assets/${file}`,root));
  template=template.replaceAll(placeholder,'data:image/jpeg;base64,'+bytes.toString('base64'));
}
template=template.replace('__CORE_SCRIPT__',()=>core).replace('__APP_SCRIPT__',()=>ui).replace('__PASSWORD_HASHES__',()=>JSON.stringify(hashes));
if(/__[A-Z_]+__/.test(template))throw new Error('Unfilled template placeholder.');
await mkdir(new URL('dist/',root),{recursive:true});
await writeFile(new URL('dist/index.html',root),template);
console.log(`Built dist/index.html (${Buffer.byteLength(template)} bytes).`);
