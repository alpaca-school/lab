# 砂糖ゲームの小物（SVG）を作るスクリプト。STYLE_GUIDE.md の色・線に合わせる。
# 使い方: python3 props.py   → 同じフォルダにSVGを書き出す
import os, re
D = os.path.dirname(os.path.abspath(__file__))
L = '#5a4636'; SW = 4
INDIGO, CORAL, SAND, TEAL, YEL, LEAF, CANE, JUICE, KOKU = '#2f4f8a', '#ff7a6b', '#f4e3c3', '#2bb3a3', '#ffd84a', '#bfe3a6', '#9ccf7a', '#d9c25a', '#6b4e2d'
def st(extra=''):
    # extra に stroke-width があれば、それで上書き（属性の二重指定はSVGとして壊れる）
    w = re.search(r'stroke-width="([^"]+)"', extra)
    rest = re.sub(r'\s*stroke-width="[^"]+"', '', extra)
    return f'stroke="{L}" stroke-width="{w.group(1) if w else SW}" stroke-linejoin="round" stroke-linecap="round" {rest}'
def svg(name, w, h, body, label):
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="{label}">\n{body}\n</svg>\n'
    open(os.path.join(D, name + '.svg'), 'w', encoding='utf-8').write(s)
def shadow(cx, cy, rx): return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="5" fill="#5a4636" opacity=".15"/>'

# 1 くすり壺 112x138
svg('kusuri-tsubo', 112, 138, f'''{shadow(56,131,40)}
<g id="glow" {st()}>
<path d="M30 44 Q6 80 24 116 Q56 134 88 116 Q106 80 82 44 Z" fill="{INDIGO}"/>
<path d="M16 86 Q56 100 96 86 L92 100 Q56 114 20 100 Z" fill="#fff" stroke="none" opacity=".9"/>
<ellipse cx="56" cy="44" rx="28" ry="9" fill="{SAND}"/>
<path d="M32 40 Q34 18 56 18 Q78 18 80 40 Q56 50 32 40 Z" fill="{YEL}"/>
<circle cx="56" cy="14" r="7" fill="{YEL}"/>
<path d="M30 52 Q56 62 82 52" fill="none"/>
</g>
<g fill="{LEAF}" {st('stroke-width="3"')}><path d="M56 70 q-14 -4 -12 -18 q14 0 12 18z"/><path d="M56 70 q14 -4 12 -18 q-14 0 -12 18z"/></g>''', 'くすりのつぼ')

# 2 砂糖の小皿 90x60
svg('sato-kozara', 90, 60, f'''{shadow(45,54,38)}
<g {st()}>
<path d="M6 30 Q8 52 45 52 Q82 52 84 30 Z" fill="{SAND}"/>
<ellipse cx="45" cy="30" rx="39" ry="11" fill="#fff"/>
<path d="M22 30 Q30 8 45 10 Q60 8 68 30 Q45 38 22 30 Z" fill="#fffaf0"/>
</g>
<g fill="#fff" opacity=".9"><circle cx="38" cy="20" r="2"/><circle cx="52" cy="17" r="2"/><circle cx="46" cy="25" r="2"/></g>''', '砂糖の小皿')

# 3 天びん 220x170 （id=beam を回すと傾く）
svg('tenbin', 220, 170, f'''{shadow(110,163,60)}
<g {st()}>
<path d="M80 160 Q110 140 140 160 Z" fill="{INDIGO}"/>
<rect x="104" y="40" width="12" height="108" rx="6" fill="{SAND}"/>
</g>
<g id="beam" style="transform-origin:110px 40px">
<g {st()}><rect x="18" y="32" width="184" height="12" rx="6" fill="{YEL}"/>
<circle cx="110" cy="38" r="9" fill="{CORAL}"/>
<path d="M26 44 L10 100 M26 44 L42 100" fill="none" stroke-width="3"/>
<path d="M194 44 L178 100 M194 44 L210 100" fill="none" stroke-width="3"/>
<path d="M2 100 Q26 128 50 100 Z" fill="{SAND}"/>
<path d="M170 100 Q194 128 218 100 Z" fill="{SAND}"/></g>
</g>''', '天びん')

# 4 サトウキビ 65x230
nodes = ''.join(f'<path d="M24 {y} q9 5 18 0" fill="none" {st("stroke-width=\"3\"")}/>' for y in (70, 104, 138, 172, 206))
svg('satokibi', 65, 230, f'''{shadow(33,226,16)}
<g {st()}>
<path d="M33 66 Q4 40 6 8 Q30 22 33 66Z" fill="{LEAF}"/>
<path d="M33 66 Q62 40 60 8 Q36 22 33 66Z" fill="{LEAF}"/>
<path d="M33 66 Q26 30 33 4 Q40 30 33 66Z" fill="{CANE}"/>
<rect x="22" y="60" width="22" height="162" rx="11" fill="{CANE}"/>
</g>
{nodes}
<rect x="28" y="72" width="4" height="140" rx="2" fill="#fff" opacity=".35"/>''', 'サトウキビ')

# 5 刈ったサトウキビ 180x100
def stalk(y, x0, x1):
    ns = ''.join(f'<path d="M{x} {y-7} q5 7 0 14" fill="none" {st("stroke-width=\"3\"")}/>' for x in range(x0 + 30, x1 - 10, 34))
    return f'<rect x="{x0}" y="{y-10}" width="{x1-x0}" height="20" rx="10" fill="{CANE}" {st()}/>{ns}'
svg('kattasatokibi', 180, 100, f'{shadow(90,94,70)}{stalk(30,8,172)}{stalk(54,2,166)}{stalk(78,14,176)}', '刈ったサトウキビ')

# 6 しぼり機 260x190（機構は簡略。ローラー数は描かない）
svg('shiboriki', 260, 190, f'''{shadow(130,184,100)}
<g {st()}>
<path d="M40 74 L220 74 L232 160 L28 160 Z" fill="#c98f5a"/>
<path d="M40 74 L220 74 L222 88 L38 88 Z" fill="#a8703f"/>
<path d="M70 74 L82 28 L178 28 L190 74 Z" fill="{SAND}"/>
<ellipse cx="130" cy="30" rx="48" ry="9" fill="#8a5a32"/>
<rect x="96" y="106" width="68" height="38" rx="12" fill="{INDIGO}"/>
<path d="M232 120 L252 132 L248 144 L228 140 Z" fill="#c98f5a"/>
<circle cx="130" cy="125" r="9" fill="{YEL}"/>
</g>
<g id="crank" style="transform-origin:130px 125px" {st()}><path d="M130 125 L186 62" fill="none" stroke-width="7"/><circle cx="188" cy="60" r="10" fill="{CORAL}"/></g>
<g fill="{CANE}" {st('stroke-width="3"')}><rect x="94" y="18" width="30" height="14" rx="7" transform="rotate(-12 109 25)"/><rect x="132" y="16" width="30" height="14" rx="7" transform="rotate(10 147 23)"/></g>''', 'しぼり機（かんたんな絵）')

# 7 汁を受ける容器 90x70
svg('shiru-uke', 90, 70, f'''{shadow(45,65,36)}
<g {st()}>
<path d="M8 22 Q10 64 45 64 Q80 64 82 22 Z" fill="{SAND}"/>
<ellipse cx="45" cy="22" rx="37" ry="10" fill="{SAND}"/>
<ellipse id="juice" cx="45" cy="24" rx="30" ry="7" fill="{JUICE}" stroke-width="3"/>
</g>
<ellipse cx="34" cy="22" rx="8" ry="2" fill="#fff" opacity=".5"/>''', '汁を受ける容器')

# 8 なべ 250x155
svg('nabe', 250, 155, f'''{shadow(125,150,100)}
<g {st()}>
<path d="M22 62 Q22 142 125 142 Q228 142 228 62 Z" fill="{INDIGO}"/>
<ellipse cx="125" cy="62" rx="103" ry="22" fill="#3a3a48"/>
<ellipse id="juice" cx="125" cy="64" rx="92" ry="16" fill="{JUICE}" stroke-width="3"/>
<ellipse cx="16" cy="70" rx="14" ry="9" fill="{CORAL}"/>
<ellipse cx="234" cy="70" rx="14" ry="9" fill="{CORAL}"/>
</g>
<path d="M44 92 Q50 124 84 134" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".35"/>
<ellipse cx="96" cy="60" rx="14" ry="3" fill="#fff" opacity=".45"/>''', 'なべ')

# 9 火・かまど 180x120
svg('kamado', 180, 120, f'''{shadow(90,116,78)}
<g {st()}>
<path d="M14 112 L14 70 Q14 54 34 54 L146 54 Q166 54 166 70 L166 112 Z" fill="#c98f5a"/>
<path d="M60 112 L60 84 Q60 70 90 70 Q120 70 120 84 L120 112 Z" fill="#4a3a30"/>
<rect x="30" y="58" width="120" height="10" rx="5" fill="#a8703f" stroke-width="3"/>
</g>
<g id="flame" style="transform-origin:90px 112px" {st()}>
<path d="M90 112 Q66 112 70 90 Q72 78 80 70 Q80 82 88 84 Q84 66 98 52 Q100 70 112 80 Q118 98 110 112 Z" fill="{CORAL}"/>
<path d="M90 112 Q78 112 82 98 Q86 90 92 86 Q96 96 100 100 Q102 108 98 112 Z" fill="{YEL}" stroke-width="3"/></g>''', '火とかまど')

# 10 黒糖を固める型 220x120
svg('kata', 220, 120, f'''{shadow(110,114,92)}
<g {st()}>
<rect x="10" y="40" width="200" height="66" rx="16" fill="#c98f5a"/>
<rect x="24" y="30" width="172" height="40" rx="12" fill="#a8703f"/>
<rect x="36" y="38" width="148" height="26" rx="9" fill="#5a3f2a" stroke-width="3"/>
</g>
<rect x="44" y="42" width="60" height="5" rx="2.5" fill="#fff" opacity=".25"/>''', '黒糖の型')

# 11 黒糖のかたまり 130x74
svg('kokuto', 130, 74, f'''{shadow(65,70,52)}
<g {st()}>
<path d="M14 30 Q14 16 30 14 L100 14 Q116 16 116 30 L118 52 Q118 64 104 64 L28 64 Q12 64 12 52 Z" fill="{KOKU}"/>
</g>
<path d="M26 24 Q60 18 96 24" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".3"/>
<g fill="#4a3320" opacity=".55"><circle cx="40" cy="44" r="3.5"/><circle cx="72" cy="50" r="3"/><circle cx="96" cy="40" r="3.5"/><circle cx="58" cy="36" r="2.5"/></g>''', '黒糖のかたまり')
