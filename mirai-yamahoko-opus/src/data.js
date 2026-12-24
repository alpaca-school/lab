// {漢字|かな} が ルビに なる。漢字は 5年生まで。例外の 中核語: 山鉾・鉾・辻回し・祇園祭／地名・人の役: 那覇
// 事実は DESIGN_mirai-yamahoko.md §15 と、下の SOURCES に あるもの だけを つかう
export const SCENES = [
  { id: 'journey', name: '{京都|きょうと}へ' },
  { id: 'build', name: 'くむ' },
  { id: 'deco', name: 'かざる' },
  { id: 'pull', name: 'ひく' },
  { id: 'turn', name: 'まわす' },
  { id: 'mirai', name: 'みらい{鉾|ほこ}' },
]
export const STAMPS = [
  { id: 'journey', name: '{京都|きょうと}はかせ', get: '{京都|きょうと}の {町|まち}を {歩|ある}いた' },
  { id: 'build', name: 'くみ{名人|めいじん}', get: 'なわで {山鉾|やまほこ}を くんだ' },
  { id: 'deco', name: 'かざり{名人|めいじん}', get: '{自分|じぶん}の かざりを えらんだ' },
  { id: 'pull', name: 'いき{合|あ}わせ', get: 'みんなで つなを ひいた' },
  { id: 'turn', name: '{辻回|つじまわ}し', get: '90{度|ど} まわした' },
  { id: 'mirai', name: 'みらいを えらんだ', get: '{残|のこ}したい ものを えらんだ' },
]
export const SPOTS = [
  { id: 'machiya', x: -26, at: [-26, 4.6, -5.6], name: '{町家|まちや}', text: '{昔|むかし}ながらの {京都|きょうと}の {家|いえ}。{今|いま}も {大切|たいせつ}に されて いるよ。', color: '#7c4c2a' },
  { id: 'kado', x: -4, at: [0, 3.2, 0], name: '{四条|しじょう}の {交差点|こうさてん}', text: '{大|おお}きな {鉾|ほこ}が ここで まがるよ。あとで {来|く}るから おぼえてね！', color: '#c8402c' },
  { id: 'kamo', x: 17.5, at: [20, 3, 3.4], name: 'かも{川|がわ}', text: '{京都|きょうと}の {町|まち}を {流|なが}れる {川|かわ}。{町|まち}の まわりには {山|やま}が あるよ。', color: '#2a7fa8' },
  { id: 'yasaka', x: 28.5, at: [36, 8.4, 0], name: '{八坂|やさか}{神社|じんじゃ}', text: '{祇園祭|ぎおんまつり}は この {神社|じんじゃ}の お{祭|まつ}りだよ。', color: '#b93a28' },
]
export const WORDS = [
  { id: 'thanks', kyo: 'おおきに', oki: 'にふぇーでーびる', mean: 'ありがとう' },
  { id: 'welcome', kyo: 'おいでやす', oki: 'めんそーれ', mean: 'いらっしゃい' },
]
export const CARDS = [
  { id: 'miyako', k: '{京都|きょうと}', o: '{首里|しゅり}', q: 'どちらも、{昔|むかし}の {都|みやこ}だった？', same: true, why: 'どちらも {昔|むかし}の {都|みやこ}。{首里|しゅり}は りゅうきゅう{王国|おうこく}の {都|みやこ}だよ。' },
  { id: 'mawari', k: '{京都|きょうと}の {町|まち}', o: '{沖縄|おきなわ}{本島|ほんとう}', q: 'まわりに あるものは、{同|おな}じ？', same: false, why: '{京都|きょうと}の {町|まち}は {山|やま}に、{沖縄|おきなわ}の {島|しま}は {海|うみ}に かこまれて いるよ。' },
  { id: 'matsuri', k: '{山鉾|やまほこ}', o: '{旗頭|はたがしら}', q: '{町|まち}の みんなで ささえる お{祭|まつ}りが ある？', same: true, why: '{那覇|なは}の {大|おお}つな{引|ひ}きには、{旗頭|はたがしら}が {出|で}るよ。どちらも みんなで ささえて いるね。' },
]
export const DECO = {
  roof: [{ id: 'shu', name: 'しゅ{色|いろ}', c: '#b93a28' }, { id: 'kon', name: 'こん{色|いろ}', c: '#2b4478' }, { id: 'midori', name: 'みどり', c: '#2f7560' }, { id: 'kin', name: '{金色|きんいろ}', c: '#e3ab2f', special: true }],
  cloth: [{ id: 'nami', name: '{波|なみ}' }, { id: 'hana', name: '{花|はな}' }, { id: 'tori', name: '{鳥|とり}' }, { id: 'niji', name: 'にじ', special: true }],
  top: [{ id: 'tsuki', name: '{月|つき}' }, { id: 'taiyo', name: '{太陽|たいよう}' }, { id: 'hoshi', name: '{星|ほし}' }],
}
export const MIRAI = [
  { id: 'umi', name: 'きれいな {海|うみ}', c: '#1c8fc0', change: '{海|うみ}に サンゴと {魚|さかな}が ふえた！', act: 'ごみを 1つ ひろう' },
  { id: 'kotoba', name: 'しまくとぅば', c: '#2f4f8a', change: '{町|まち}に しまくとぅばが ひびく！', act: 'しまくとぅばで あいさつする' },
  { id: 'matsuri', name: 'まつり', c: '#c8402c', change: '{町|まち}に たいこの {音|おと}が ひびく！', act: '{地|ち}いきの まつりを {見|み}に {行|い}く' },
  { id: 'mori', name: 'みどりの {森|もり}と {水|みず}', c: '#2f8a4e', change: '{山|やま}に {木|き}が ふえて、{水|みず}が {流|なが}れた！', act: '{水|みず}を {大切|たいせつ}に つかう' },
  { id: 'yui', name: 'ゆいまーる', sub: '{助|たす}け{合|あ}い', c: '#d0662c', change: 'みんなが {集|あつ}まって きた！', act: 'こまって いる {人|ひと}に {声|こえ}を かける' },
  { id: 'heiwa', name: '{平和|へいわ}', c: '#6a5aa8', change: '{白|しろ}い {鳥|とり}が {空|そら}を とんだ！', act: '{友|とも}だちの {話|はなし}を さいごまで {聞|き}く' },
]
export const TALK = ['はいさい！', 'にふぇーでーびる', 'めんそーれ！']
export const STORY = [
  { h: '{祇園祭|ぎおんまつり}の はじまり', t: ['869{年|ねん}、{病気|びょうき}が はやりました。', 'そのとき、66{本|ぽん}の ほこを {立|た}てて いのったのが {始|はじ}まりと {伝|つた}えられて います。'], art: 'hoko66' },
  { h: 'どれくらい {大|おお}きい？', t: ['いちばん {大|おお}きな {鉾|ほこ}は やく 12トン。てっぺんまで やく 25メートルです。', '40〜50{人|にん}で {力|ちから}を {合|あ}わせて ひきます。'], art: 'size' },
  { h: 'くぎを {使|つか}わない', t: ['{木|き}を なわで しばって くみます。これを「なわがらみ」と いいます。', '{辻回|つじまわ}しでは、わった {竹|たけ}を しいて {水|みず}を かけ、90{度|ど} {向|む}きを {変|か}えます。'], art: 'nawa' },
  { h: '{動|うご}く {美|び}じゅつ{館|かん}', t: ['{山鉾|やまほこ}は {全部|ぜんぶ}で 34。{美|うつく}しい ぬので かざられて います。', 'ゲームでは、くみ{方|かた}や {辻回|つじまわ}しの じゅんばんを {短|みじか}く して います。'], art: 'cloth' },
]
export const ADULT = [
  { h: 'どんな {題材|だいざい}？', t: '{京都|きょうと}の {祇園祭|ぎおんまつり}と、{沖縄|おきなわ}の みらいを つなぐ お{話|はなし}です。' },
  { h: '{学|まな}べること', t: '{大|おお}きな ものは みんなで {力|ちから}を {合|あ}わせると {動|うご}くこと。{京都|きょうと}の {場所|ばしょ}と {町|まち}の ようす。{沖縄|おきなわ}との {同|おな}じ ところ・ちがう ところ。' },
  { h: 'あそんだ あとの {声|こえ}かけ', t: '「どの かざりが すき？」「みんなで {力|ちから}を {合|あ}わせた ことは ある？」「{沖縄|おきなわ}に {残|のこ}したい ものは {何|なに}？」' },
  { h: '{大切|たいせつ}に して いること', t: 'みらいの {問|と}いに {正|ただ}しい {答|こた}えは ありません。えらんだ {理由|りゆう}を {聞|き}いて みて ください。' },
  { h: 'きろくに ついて', t: 'とちゅうの きろくは、この {機|き}かいの {中|なか}だけに {残|のこ}ります。{名前|なまえ}などは {集|あつ}めません。' },
]
export const SOURCES = [
  ['京都観光Navi（祇園祭）', 'https://ja.kyoto.travel/event/major/gion/understand.php'],
  ['京阪（辻回しと音頭取り）', 'https://www.keihan.co.jp/navi/kyoto_tsu/tsu200807.html'],
  ['星野リゾート（掛け声）', 'https://hoshinoresorts.com/jp/guide/area/kinki/kyoto-shiga/gion/gionmatsuri2022/'],
  ['京都市（町と地形）', 'https://www.city.kyoto.lg.jp/tokei/cmsfiles/contents/0000282/282924/01_r.pdf'],
  ['nippon.com（京都）', 'https://www.nippon.com/ja/japan-topics/g00993/'],
  ['エアトリ（京都と空港）', 'https://www.airtrip.jp/travel-column/2780'],
  ['Natural Earth（地図）', 'https://www.naturalearthdata.com/about/terms-of-use/'],
  ['那覇市（大綱挽と旗頭）', 'https://www.city.naha.okinawa.jp/_res/projects/default_project/_page_/001/005/290/siryou20230927_2.pdf'],
  ['ANA（首里城）', 'https://www.ana.co.jp/ja/jp/japan-travel-planner/okinawa/0000005.html'],
  ['HIS（しまくとぅば）', 'https://article.his-j.com/kokunai/okinawa/post-5740/'],
  ['JLect（めんそーれ）', 'https://www.jlect.com/entry/51/mensooree/'],
  ['FUN! JAPAN（京ことば）', 'https://www.fun-japan.jp/jp/articles/14126'],
]
export const yomi = s => s.replace(/\{[^|}]+\|([^}]+)\}/g, '$1').replace(/ /g, '')
export const plain = s => s.replace(/\{([^|}]+)\|[^}]+\}/g, '$1')
