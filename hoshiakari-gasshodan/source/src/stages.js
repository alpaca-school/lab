// x,y はあそび場の幅・高さに対する割合。曲は music.js の SONGS と同じ順。
const START = ['shizu', 0.5, 0.81]
export const STAGES = [
  { name: '{夜|よる}のはまべ', start: START, friends: [['sarabanji', 0.2, 0.62], ['kagi', 0.8, 0.6], ['ganjuu', 0.24, 0.34], ['umi', 0.76, 0.32]], stars: [[0.66, 0.74], [0.1, 0.48], [0.5, 0.27]], sky: 3 },
  { name: '{星|ほし}の{森|もり}', start: START, friends: [['umi', 0.8, 0.66], ['yama', 0.2, 0.55], ['ganjuu', 0.78, 0.38], ['kagi', 0.25, 0.3]], stars: [[0.28, 0.73], [0.5, 0.45], [0.55, 0.28]], sky: 5 },
  { name: 'みんなのおか', start: START, friends: [['yama', 0.21, 0.68], ['sarabanji', 0.8, 0.53], ['umi', 0.2, 0.39], ['ganjuu', 0.62, 0.3]], stars: [[0.76, 0.72], [0.5, 0.52], [0.34, 0.26]], sky: 7 },
]
// 起こす順ではなく、友だちの位置ごとに楽器がきまる
export const PARTS = [['uta', '🎵 うた'], ['suzu', '🔔 すず'], ['bass', '🎸 ベース'], ['wa', '🎹 ハモリ'], ['taiko', '🥁 たいこ']]
export const ORION = [[0.2, 0.08], [0.78, 0.14], [0.4, 0.5], [0.5, 0.46], [0.6, 0.42], [0.24, 0.92], [0.82, 0.86]]
export const ORION_LINES = [[0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [0, 1]]
