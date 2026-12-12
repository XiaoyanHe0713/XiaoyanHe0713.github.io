// Render three complete static homepages. No packages or network access needed.
const fs = require('node:fs');
const path = require('node:path');
const messages = require('../home/copy.js');
const template = fs.readFileSync(path.join(__dirname,'home.tpl'),'utf8');
const escapeHTML = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;')
    .replaceAll('>','&gt;').replaceAll('"','&quot;');
const locales = [
  ['en', 'en', 'en_US', '/'],
  ['zh', 'zh-Hans', 'zh_CN', '/zh/'],
  ['ja', 'ja', 'ja_JP', '/ja/']
];
for (const [key,row] of Object.entries(messages)) {
  if (row.length !== locales.length || row.some(s=>!s.trim())) throw Error('Incomplete copy: '+key);
}
locales.forEach(([id,locale,social,route],index)=>{
  const dir = path.join(__dirname, '..', route);
  const vars = {path:route, locale, social, en:'', zh:'', ja:'', [id]:' aria-current="true"'};
  const html = template.replace(/@@(\w+)/g,(_,key)=>vars[key])
    .replace(/{{(\w+)}}/g,(_,key)=>escapeHTML(messages[key][index]));
  if (/@@|{{|undefined/.test(html)) throw Error('Unfilled variable in '+locale);
  fs.mkdirSync(dir, {recursive:true});
  fs.writeFileSync(path.join(dir,'index.html'),html);
  console.log('Rendered',route);
});
