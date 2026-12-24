export const ORDERS = [
  { who: 'kagi', name: 'カーギー', bake: 'gold', tare: 'kokuto', say: '「こんがり」で、「こくとうだれ」が いいな！' },
  { who: 'shizu', name: 'シズおばぁ', bake: 'light', tare: 'amakara', say: '「うすめ」の やき​色《いろ》で、「あまからだれ」を おねがいね。' },
  { who: 'awacchi', name: 'あわっち', bake: 'dark', tare: 'amakara', say: '「しっかり」やいて、「あまからだれ」！ ぽこ！' },
];
export const BAKES = { light: 'うすめ', gold: 'こんがり', dark: 'しっかり' };
export const TARES = { amakara: { icon: '🍯', name: 'あまからだれ' }, kokuto: { icon: '🟤', name: 'こくとうだれ' } };
export const RECIPE = [
  { name: 'みず', total: '100mL', label: '100mL', tool: '計量《けいりょう》カップ', one: '50mL', per: 50, unit: 'mL', n: 2, max: 4 },
  { name: 'さとう', total: '大《おお》さじ3', label: '大《おお》さじ3ばい', tool: '大《おお》さじ', one: '1ぱい', per: 1, unit: 'はい', n: 3, max: 5 },
  { name: 'しょうゆ', total: '大《おお》さじ1', label: '大《おお》さじ1ぱい', tool: '大《おお》さじ', one: '1ぱい', per: 1, unit: 'はい', n: 1, max: 3 },
  { name: 'かたくりこ', total: '小《こ》さじ2', label: '小《こ》さじ2はい', tool: '小《こ》さじ', one: '1ぱい', per: 1, unit: 'はい', n: 2, max: 4 },
];
export const CARDS = [
  { id: 'recipe', icon: '📝', name: 'たれの レシピ', text: '水《みず》100mL、さとう 大《おお》さじ3、しょうゆ 大《おお》さじ1、かたくりこ 小《こ》さじ2。まぜてから 火《ひ》に かける。' },
  { id: 'pond', icon: '🫧', name: 'みたらし 池《いけ》の あわ', text: '言《い》いつたえ：1こ 出《で》て、少《すこ》し まって 4こ 出《で》た。' },
  { id: 'five', icon: '🍡', name: '5このくし', text: '1こは 頭《あたま》、4こは 手《て》と 足《あし》だと いわれるよ。' },
  { id: 'kagi', icon: '🦙', name: 'カーギーの えがお', text: 'ちゅうもん：こんがり・こくとうだれ' },
  { id: 'shizu', icon: '👵', name: 'シズおばぁの えがお', text: 'ちゅうもん：うすめ・あまからだれ' },
  { id: 'awacchi', icon: '💧', name: 'あわっちの えがお', text: 'ちゅうもん：しっかり・あまからだれ' },
];
export const SOURCES = [
  ['京都通《きょうとつう》百科事典《ひゃっかじてん》「御手洗《みたらし》祭《まつり》」（民間《みんかん》の​事典《じてん》）', 'https://www.kyototuu.jp/Sightseeing/MatsuriMitarashiMatsuri.html'],
  ['Discover Japan「加茂《かも》みたらし​団子《だんご》」（ざっし）', 'https://discoverjapan-web.com/article/119096'],
  ['macaroni「みたらし​団子《だんご》のたれ」（たれの​分量《ぶんりょう》の​目安《めやす》。ゲームではみりんを​省《はぶ》いています）', 'https://macaro-ni.jp/164107'],
  ['今治《いまばり》市《し》の​子《こ》ども​向《む》けレシピ（作《つく》り​方《かた》の​参考《さんこう》）', 'https://www.city.imabari.ehime.jp/kodomo/kirarin/mama/recipe/202403.pdf'],
];
