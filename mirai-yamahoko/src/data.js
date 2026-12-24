// テキストは {漢字|かな} でルビを指定する（漢字は5年生まで＋中核語の例外：山鉾・辻回し・祇園祭）
export const SCENES = [
  { id: 'sora', name: '{空|そら}の {旅|たび}' },
  { id: 'town', name: '{京都|きょうと}の {町|まち}' },
  { id: 'build', name: '{山鉾|やまほこ}を くむ' },
  { id: 'deco', name: 'かざる' },
  { id: 'pull', name: 'つなを ひく' },
  { id: 'turn', name: '{辻回|つじまわ}し' },
  { id: 'mirai', name: 'みらい{鉾|ほこ}' },
]
export const STAMPS = [
  { id: 'kyoto', name: '{京都|きょうと}はかせ' },
  { id: 'kumu', name: 'くみ{名人|めいじん}' },
  { id: 'kazaru', name: 'かざり{名人|めいじん}' },
  { id: 'iki', name: 'いき{合|あ}わせ' },
  { id: 'tsuji', name: '{辻回|つじまわ}し' },
  { id: 'mirai', name: 'みらいを えらんだ' },
]
export const SPOTS = [
  { id: 'yasaka', name: '{八坂|やさか}{神社|じんじゃ}', text: '{祇園祭|ぎおんまつり}は この {神社|じんじゃ}の お{祭|まつ}りだよ。' },
  { id: 'kamo', name: 'かも{川|がわ}', text: '{京都|きょうと}の {町|まち}を {流|なが}れる {川|かわ}。まわりの {三|みっ}つの {方角|ほうがく}は {山|やま}だよ。' },
  { id: 'machiya', name: '{町家|まちや}', text: '{昔|むかし}ながらの {京都|きょうと}の {家|いえ}。{今|いま}も {大切|たいせつ}に されて いるよ。' },
  { id: 'kado', name: '{四条|しじょう}の {交差点|こうさてん}', text: '{大|おお}きな {鉾|ほこ}が ここで まがる。これが {辻回|つじまわ}し！' },
]
export const WORDS = [
  { id: 'thanks', kyo: 'おおきに', oki: 'にふぇーでーびる', mean: 'ありがとう' },
  { id: 'welcome', kyo: 'おいでやす', oki: 'めんそーれ', mean: 'いらっしゃい' },
]
export const CARDS = [
  { q: '{首里|しゅり}も {京都|きょうと}も、{昔|むかし}は {都|みやこ}だった？', yes: 'どちらも {都|みやこ}', no: 'かたほうだけ', a: true, why: '{首里|しゅり}は りゅうきゅう{王国|おうこく}の {都|みやこ}。{京都|きょうと}は 1000{年|ねん}より {長|なが}く {日本|にほん}の {中心|ちゅうしん}だったよ。' },
  { q: '{町|まち}の まわりに あるものは、おなじ？', yes: 'おなじ', no: 'ちがう', a: false, why: '{沖縄|おきなわ}は {海|うみ}に かこまれた {島|しま}。{京都|きょうと}の {町|まち}は {山|やま}に かこまれて いるよ。' },
  { q: '{町|まち}の みんなで ささえる お{祭|まつ}りが あるのは？', yes: 'どちらにも ある', no: 'かたほうだけ', a: true, why: '{京都|きょうと}には {山鉾|やまほこ}。{那覇|なは}の {大|おお}つな{引|ひ}きには {旗頭|はたがしら}が あるよ。' },
]
export const DECO = {
  roof: [ { id: 'ai', name: 'こん{色|いろ}', c: 0x2c3e6b }, { id: 'aka', name: 'しゅ{色|いろ}', c: 0xb83a2b }, { id: 'midori', name: 'みどり', c: 0x2f6b4f }, { id: 'kin', name: '{金色|きんいろ}', c: 0xd9a520, gold: true } ],
  cloth: [ { id: 'nami', name: 'なみ', icon: '🌊' }, { id: 'hana', name: '{花|はな}', icon: '🌺' }, { id: 'tori', name: '{鳥|とり}', icon: '🕊️' } ],
  top: [ { id: 'tsuki', name: '{月|つき}', icon: '🌙' }, { id: 'taiyo', name: '{太陽|たいよう}', icon: '☀️' }, { id: 'hoshi', name: '{星|ほし}', icon: '⭐' } ],
}
export const MIRAI = [
  { id: 'umi', name: 'きれいな {海|うみ}', icon: '🐠', act: 'はまべで ごみを 1つ ひろう' },
  { id: 'kotoba', name: 'しまくとぅば', icon: '💬', act: 'おうちの {人|ひと}に ことばを 1つ {聞|き}く' },
  { id: 'matsuri', name: '{祭|まつ}り', icon: '🥁', act: '{地|ち}いきの {祭|まつ}りを {見|み}に {行|い}く' },
  { id: 'mori', name: '{森|もり}と {水|みず}', icon: '🌳', act: '{水|みず}を {出|だ}しっぱなしに しない' },
  { id: 'yui', name: 'ゆいまーる', icon: '🤝', act: 'こまって いる {人|ひと}に {声|こえ}を かける' },
  { id: 'heiwa', name: '{平和|へいわ}', icon: '🕊️', act: '{友|とも}だちの {話|はなし}を {最後|さいご}まで {聞|き}く' },
]
export const STORY = [
  { h: '{祇園祭|ぎおんまつり}の はじまり', t: '869{年|ねん}、{病気|びょうき}が はやりました。66{本|ぽん}の ほこを {立|た}てて いのったのが はじまりと {伝|つた}えられて います。' },
  { h: '{大|おお}きな {鉾|ほこ}', t: '{山鉾|やまほこ}は {全部|ぜんぶ}で 34。いちばん {大|おお}きな {鉾|ほこ}は やく 12トン、{高|たか}さは やく 25メートル。40〜50{人|にん}で つなを ひきます。くぎを {使|つか}わずに、なわで しばって くみます。' },
  { h: '{町|まち}の たから', t: '{山鉾|やまほこ}は {美|うつく}しい ぬので かざられ「{動|うご}く {美|び}じゅつ{館|かん}」と よばれます。{外国|がいこく}で {作|つく}られた おりものも あります。{町|まち}の {人|ひと}たちが {守|まも}り つづけて きました。' },
]
export const SOURCES = [
  ['首里城の写真：663highland（CC BY-SA 3.0）', 'https://commons.wikimedia.org/wiki/File:Naha_Shuri_Castle16s5s3200.jpg'],
  ['CC BY-SA 3.0（写真の利用条件）', 'https://creativecommons.org/licenses/by-sa/3.0/deed.ja'],
  ['Natural Earth（地図）', 'https://www.naturalearthdata.com/about/terms-of-use/'],
  ['内閣官房（京都御所）', 'https://www.cas.go.jp/jp/seisaku/showa100nen/portal/pdf/report3_kyoto.pdf'],
  ['エアトリ（京都と空港）', 'https://www.airtrip.jp/travel-column/2780'],
  ['京都観光Navi（祇園祭）', 'https://ja.kyoto.travel/event/major/gion/understand.php'],
  ['京都市（町と地形）', 'https://www.city.kyoto.lg.jp/tokei/cmsfiles/contents/0000282/282924/01_r.pdf'],
  ['nippon.com（京都）', 'https://www.nippon.com/ja/japan-topics/g00993/'],
  ['那覇市（大綱挽）', 'https://www.city.naha.okinawa.jp/_res/projects/default_project/_page_/001/005/290/siryou20230927_2.pdf'],
  ['ANA（首里城）', 'https://www.ana.co.jp/ja/jp/japan-travel-planner/okinawa/0000005.html'],
  ['HIS（しまくとぅば）', 'https://article.his-j.com/kokunai/okinawa/post-5740/'],
  ['JLect（めんそーれ）', 'https://www.jlect.com/entry/51/mensooree/'],
  ['琉球新報（ちゃーがんじゅー）', 'https://ryukyushimpo.jp/news/entry-378160.html'],
  ['琉球新報（みーどぅーさん）', 'https://ryukyushimpo.jp/news/entry-378162.html'],
  ['京阪（辻回しと音頭取り）', 'https://www.keihan.co.jp/navi/kyoto_tsu/tsu200807.html'],
  ['星野リゾート（掛け声）', 'https://hoshinoresorts.com/jp/guide/area/kinki/kyoto-shiga/gion/gionmatsuri2022/'],
  ['FUN! JAPAN（京ことば）', 'https://www.fun-japan.jp/jp/articles/14126'],
  ['つなぐJapan（京ことば）', 'https://www.tsunagujapan.com/ja/wow_01704/'],
]
export const plain = s => s.replace(/\{([^|}]+)\|[^}]+\}/g, '$1')
export const yomi = s => s.replace(/\{[^|}]+\|([^}]+)\}/g, '$1').replace(/ /g, '')
