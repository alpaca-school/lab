import fs from 'fs'; import k from 'kanji-data';
const g4_2020='茨媛岡潟岐熊香佐埼崎滋鹿縄井沖栃奈梨阪阜';
const to6='胃腸恩券承舌銭退敵俵預';
const grade=c=>g4_2020.includes(c)?4:to6.includes(c)?6:(k.get(c)?.grade??99);
let bad=[];
for(const f of ['src/data.js','src/app.jsx','src/tree.js','src/TreeView.jsx']){
  let s=fs.readFileSync(f,'utf8').replace(/\/\/ .*$/gm,'').replace(/\/\*[\s\S]*?\*\//g,'').replace(/export const SOURCES[\s\S]*?\n\];/,'').replace(/aria-label="[^"]*"/g,'').replace(/\.replace\('\{(蒸|芯)\|[^']*', '[^']*'\)/g,'').replace(/\{(蒸|芯)\|(む|しん)\}/g,'$2');
  s=s.replace(/<ruby>([^<]+)<rt>[^<]*<\/rt><\/ruby>/g,'{$1|x}');
  s.replace(/\{([^|{}]+)\|[^}]+\}/g,(m,b)=>{ if(b!=='泡盛') for(const c of b) if(/\p{Script=Han}/u.test(c)&&grade(c)>5) bad.push(f+' 学年外:'+m); return ''; });
  const rest=s.replace(/\{[^|{}]+\|[^}]+\}/g,'');
  rest.split('\n').forEach((l,i)=>{ const h=l.match(/\p{Script=Han}+/gu); if(h) bad.push(f+':'+(i+1)+' ルビなし '+h.join(',')); });
}
console.log(bad.length?bad.join('\n'):'漢字OK');
