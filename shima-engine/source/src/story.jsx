// お話の絵と紙芝居の文。お話は作り話（史実は「本当のお話」として画面で分ける）
import React from 'react'
import ganjuu from './ganjuu.svg'

const house = (x, y, lit) => <g transform={`translate(${x} ${y})`}>
  <rect x="-22" y="-22" width="44" height="26" fill="#f3e2c2" />
  <path d="M-30 -20 L0 -40 L30 -20 Z" fill="#b8442c" />
  <rect x="-9" y="-16" width="18" height="14" fill={lit ? '#ffd65a' : '#27324f'} />
</g>
const oba = (x, y, wave) => <g transform={`translate(${x} ${y})`}>
  <path d="M-16 34 Q-14 6 0 6 Q14 6 16 34 Z" fill="#35618f" />
  {wave && <path d="M11 16 Q24 8 24 -6" stroke="#e9bd93" strokeWidth="6" fill="none" strokeLinecap="round" />}
  <circle cy="-6" r="14" fill="#e9bd93" /><circle cy="-22" r="7" fill="#d9d9d9" />
  <path d="M-14 -7 Q-13 -22 0 -21 Q13 -22 14 -7 Q0 -17 -14 -7Z" fill="#d9d9d9" />
  <path d="M-8 -5 q3 -3 6 0 M2 -5 q3 -3 6 0 M-6 2 q6 5 12 0" stroke="#4a3322" strokeWidth="1.8" fill="none" strokeLinecap="round" />
</g>
const friend = (x, y, s = 62) => <image href={ganjuu} x={x} y={y} width={s} height={s} />
const boat = (x, y, big, move = 'bob') => <g className={move}><g transform={`translate(${x} ${y}) scale(${big ? 1.5 : 1})`}>
  <path d="M-30 0 L30 0 L20 14 L-22 14 Z" fill={big ? '#c4452e' : '#8a5a33'} />
  <rect x="-14" y="-14" width="22" height="14" fill="#f4f1e8" /><rect x="10" y="-22" width="7" height="22" fill="#444" />
</g></g>

const LABEL = {
  dark: '停電して まっくらな 島', oba: 'くらい 家で 待つ おばあ', road: '島へ 向かう ガンジュー',
  fire: 'くらい 家の 前の ガンジュー', row: '小さな 船と 小島', pompon: 'はまの 古い 船', big: '大きな 船', light: '明かりが ともった 島と、手を ふる おばあ',
}

export function Pic({ kind }) {
  const day = kind === 'pompon'
  return <svg className="pic" viewBox="0 0 320 130" role="img" aria-label={LABEL[kind]}>
    <rect width="320" height="130" rx="14" fill={day ? '#a9dcf0' : '#16294a'} />
    {!day && <g fill="#fff6c8"><circle cx="40" cy="22" r="1.6" /><circle cx="130" cy="14" r="1.2" /><circle cx="210" cy="30" r="1.6" /><circle cx="292" cy="16" r="10" /></g>}
    <rect y="96" width="320" height="34" fill={day ? '#2f93b5' : '#1d4a6e'} />
    {[104, 116, 126].map((y, i) => <path key={y} className="flow" d={`M${-30 + i * 9} ${y} H340`} stroke={day ? '#bfe6f2' : '#5b8fc0'} strokeWidth="2" fill="none" strokeDasharray="14 22" />)}
    {kind === 'dark' && <><ellipse cx="160" cy="102" rx="140" ry="18" fill="#2f5d45" />{house(80, 90)}{house(165, 84)}{house(250, 90)}</>}
    {kind === 'oba' && <><ellipse cx="150" cy="106" rx="120" ry="18" fill="#2f5d45" />{house(100, 92)}{oba(190, 72)}</>}
    {kind === 'fire' && <><ellipse cx="150" cy="106" rx="130" ry="18" fill="#2f5d45" />{house(90, 92)}{friend(170, 40)}<path className="flick" d="M255 100 q-14 -16 0 -34 q2 14 10 16 q8 10 -2 18Z" fill="#ff9a2e" /></>}
    {kind === 'road' && <><ellipse cx="45" cy="104" rx="70" ry="16" fill="#2f5d45" /><ellipse cx="285" cy="104" rx="70" ry="16" fill="#2f5d45" />{house(280, 92)}{friend(18, 42)}{boat(140, 96, false, 'sail')}</>}
    {kind === 'row' && <><ellipse cx="270" cy="104" rx="60" ry="15" fill="#2f5d45" />{friend(84, 38)}{boat(118, 100)}</>}
    {kind === 'pompon' && <><ellipse cx="200" cy="112" rx="150" ry="24" fill="#ecd29a" />{boat(190, 88)}{friend(60, 46)}<circle className="puff" cx="208" cy="52" r="6" fill="#ddd" /><circle className="puff" style={{ animationDelay: '.6s' }} cx="220" cy="38" r="8" fill="#ddd" /></>}
    {kind === 'big' && <>{boat(150, 92, true)}{friend(234, 44)}<g fill="#3d7a4a"><rect x="96" y="66" width="18" height="16" rx="3" /><rect x="72" y="66" width="18" height="16" rx="3" /></g></>}
    {kind === 'light' && <><ellipse cx="160" cy="104" rx="150" ry="18" fill="#3d7a4a" />{house(50, 90, true)}{house(120, 84, true)}{house(270, 90, true)}{oba(195, 70, true)}{friend(214, 48, 52)}</>}
  </svg>
}

export const PROLOGUE = [
  { kind: 'dark', head: 'ある 台風《たいふう》の 夜《よる》', text: ['台風《たいふう》で 電気《でんき》が 消《き》えた 夜《よる》、ドキドキした こと、ある？', 'この島《しま》も、まっくらに なっちゃった。'] },
  { kind: 'oba', head: 'おばあが 待《ま》っている', text: ['海《うみ》の 向《む》こうの 島《しま》で、おばあが くらい 家《いえ》に ひとり。', '「ガンジュー、まだかねぇ」'] },
  { kind: 'road', head: '明《あ》かりを とどけよう', text: ['火《ひ》を つくって、船《ふね》を 動《うご》かして、おばあの 島《しま》へ！', 'きみが エンジン係《がかり》。失敗《しっぱい》しても、何回《なんかい》でも だいじょうぶ。'] },
]
