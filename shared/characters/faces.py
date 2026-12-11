# ラボ共有キャラ 2D顔アイコン（SVG）生成。色は 3D の LOOKS と同じ。
import sys, os
out = sys.argv[1]
LINE = '#5a4636'
def h(c): return '#%06x' % c
def alpaca(L, bg, extra=''):
    fur, fluff, ear, mz, nose, eye = h(L['fur']), h(L['fluff']), h(L['ear']), h(L['muzzle']), h(L['nose']), h(L['eye'])
    bangs = L.get('bangs'); lashes = L.get('lashes'); flower = L.get('flower')
    s = f'''<circle cx="128" cy="128" r="124" fill="{bg}"/>
<g stroke="{LINE}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
<!-- くび -->
<path d="M92 196 Q88 238 80 256 L176 256 Q168 238 164 196 Z" fill="{fur}"/>
<!-- 耳 -->
<ellipse cx="80" cy="58" rx="15" ry="{38 if flower else 32}" fill="{ear}" transform="rotate(-24 80 70)"/>
<ellipse cx="176" cy="58" rx="15" ry="{38 if flower else 32}" fill="{ear}" transform="rotate(24 176 70)"/>
<!-- かお -->
<ellipse cx="128" cy="140" rx="64" ry="66" fill="{fur}"/>
<!-- もふもふ頭 -->
<path d="M70 112 Q62 82 88 74 Q96 52 120 60 Q136 44 154 62 Q180 58 182 84 Q200 98 186 116 Q160 104 128 108 Q96 104 70 112 Z" fill="{fluff}"/>
</g>'''
    if bangs:
        s += f'''<g stroke="{LINE}" stroke-width="5" stroke-linejoin="round"><path d="M92 112 Q100 92 116 100 Q128 86 140 100 Q156 92 164 112 Q146 124 128 118 Q110 124 92 112 Z" fill="{fluff}"/></g>'''
    s += f'''
<!-- ほっぺ -->
<ellipse cx="84" cy="160" rx="14" ry="9" fill="#f7a9a8" opacity=".8"/>
<ellipse cx="172" cy="160" rx="14" ry="9" fill="#f7a9a8" opacity=".8"/>
<!-- 目 -->
<g fill="{eye}"><ellipse cx="100" cy="138" rx="11" ry="13"/><ellipse cx="156" cy="138" rx="11" ry="13"/></g>
<g fill="#fff"><circle cx="104" cy="133" r="4"/><circle cx="160" cy="133" r="4"/><circle cx="97" cy="143" r="2"/><circle cx="153" cy="143" r="2"/></g>'''
    if lashes:
        s += f'''<g stroke="{eye}" stroke-width="4" stroke-linecap="round"><path d="M89 130 L82 124"/><path d="M167 130 L174 124"/></g>'''
    s += f'''
<!-- 口もと -->
<ellipse cx="128" cy="172" rx="30" ry="22" fill="{mz}" stroke="{LINE}" stroke-width="5"/>
<path d="M120 164 Q128 170 136 164" fill="none" stroke="{nose}" stroke-width="5" stroke-linecap="round"/>
<path d="M128 168 L128 176 M118 180 Q128 188 138 180" fill="none" stroke="{nose}" stroke-width="4" stroke-linecap="round"/>'''
    if flower:
        s += '<g transform="translate(176 92) rotate(-15)">' + ''.join(
            f'<ellipse cx="0" cy="-15" rx="10" ry="15" fill="#ff5b7f" stroke="{LINE}" stroke-width="3" transform="rotate({a})"/>' for a in range(0,360,72)
        ) + f'<circle r="7" fill="#ffd84a" stroke="{LINE}" stroke-width="3"/></g>'
    return s + extra
LOOKS = {
 'harly': dict(fur=0xebe8e3, fluff=0xf7f5f1, ear=0xdedad3, muzzle=0xd2ccc4, nose=0x4a3a30, eye=0x1e1410),
 'sarabanji': dict(fur=0xefe4cd, fluff=0xf8f1e0, ear=0xdfd2b7, muzzle=0xcdbb9b, nose=0x4a3a30, eye=0x1e1410),
 'kagi': dict(fur=0xfbf1e1, fluff=0xfffaf2, ear=0xf3d3c8, muzzle=0xe2c3b0, nose=0x5a3f3a, eye=0x2a1a14, bangs=True, lashes=True, flower=True),
}
BG = {'harly':'#cfe8f3','sarabanji':'#fde7b8','kagi':'#ffd9e2','ganjuu':'#d9efe0','shizu':'#e3e6f6'}
def ganjuu():
    fur, pk, dk, mz = '#d8dcde', '#e4b8b4', '#3b3538', '#8c7f82'
    return f'''<circle cx="128" cy="128" r="124" fill="{BG['ganjuu']}"/>
<g stroke="{LINE}" stroke-width="5" stroke-linejoin="round">
<path d="M90 196 Q86 238 78 256 L178 256 Q170 238 166 196 Z" fill="{fur}"/>
<path d="M66 96 L56 30 L104 78 Z" fill="{fur}"/><path d="M190 96 L200 30 L152 78 Z" fill="{fur}"/>
<path d="M70 86 L64 48 L92 76 Z" fill="{pk}" stroke-width="3"/><path d="M186 86 L192 48 L164 76 Z" fill="{pk}" stroke-width="3"/>
<circle cx="128" cy="138" r="70" fill="{fur}"/>
<path d="M76 104 Q80 70 112 70 Q128 56 146 70 Q178 70 180 104 Q150 92 128 96 Q104 92 76 104 Z" fill="{fur}"/>
<ellipse cx="128" cy="172" rx="34" ry="26" fill="{mz}"/>
</g>
<ellipse cx="82" cy="160" rx="15" ry="9" fill="{pk}"/><ellipse cx="174" cy="160" rx="15" ry="9" fill="{pk}"/>
<g fill="{dk}"><ellipse cx="100" cy="134" rx="12" ry="14"/><ellipse cx="156" cy="134" rx="12" ry="14"/><ellipse cx="120" cy="166" rx="4" ry="5"/><ellipse cx="136" cy="166" rx="4" ry="5"/></g>
<g fill="#fff"><circle cx="104" cy="129" r="4.5"/><circle cx="160" cy="129" r="4.5"/></g>
<path d="M116 180 Q128 190 140 180" fill="none" stroke="{dk}" stroke-width="4" stroke-linecap="round"/>'''
def shizu():
    skin, hair, robe, belt = '#f1c9a5', '#e8e4de', '#2f4f8a', '#e9c46a'
    return f'''<circle cx="128" cy="128" r="124" fill="{BG['shizu']}"/>
<g stroke="{LINE}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
<!-- 着物（藍） -->
<path d="M40 256 Q46 204 92 196 L164 196 Q210 204 216 256 Z" fill="{robe}"/>
<path d="M96 196 L128 238 L160 196" fill="none" stroke="#fff" stroke-width="7"/>
<path d="M96 196 L128 238 L160 196" fill="none"/>
<!-- おだんご -->
<circle cx="128" cy="44" r="24" fill="{hair}"/>
<!-- かお -->
<ellipse cx="128" cy="128" rx="66" ry="70" fill="{skin}"/>
<!-- かみ -->
<path d="M62 124 Q58 60 128 58 Q198 60 194 124 Q186 96 160 90 Q140 100 128 86 Q116 100 96 90 Q70 96 62 124 Z" fill="{hair}"/>
</g>
<!-- かすりもよう -->
<g fill="#fff" opacity=".85"><path d="M62 236 l6 -6 l6 6 l-6 6z"/><path d="M188 236 l6 -6 l6 6 l-6 6z"/><path d="M76 216 l5 -5 l5 5 l-5 5z"/><path d="M176 216 l5 -5 l5 5 l-5 5z"/></g>
<!-- ほっぺ -->
<ellipse cx="88" cy="150" rx="14" ry="9" fill="#f3a0a0" opacity=".8"/><ellipse cx="168" cy="150" rx="14" ry="9" fill="#f3a0a0" opacity=".8"/>
<!-- にっこり目 -->
<g fill="none" stroke="#2a1a14" stroke-width="6" stroke-linecap="round"><path d="M92 130 Q102 120 112 130"/><path d="M144 130 Q154 120 164 130"/></g>
<!-- しわ・口 -->
<g fill="none" stroke="#c98d6e" stroke-width="3" stroke-linecap="round"><path d="M86 140 q-6 2 -8 6"/><path d="M170 140 q6 2 8 6"/></g>
<path d="M112 164 Q128 178 144 164" fill="#e2756f" stroke="{LINE}" stroke-width="4" stroke-linecap="round"/>
<!-- 赤い花 -->
<g transform="translate(182 76)">''' + ''.join(f'<ellipse cx="0" cy="-14" rx="10" ry="14" fill="#e3242b" stroke="{LINE}" stroke-width="3" transform="rotate({a})"/>' for a in range(0,360,72)) + f'''<circle r="6" fill="#ffd84a" stroke="{LINE}" stroke-width="3"/></g>'''
def wrap(name, body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256" role="img" aria-label="{name}">\n<defs><clipPath id="c"><circle cx="128" cy="128" r="124"/></clipPath></defs>\n<g clip-path="url(#c)">\n{body}\n</g>\n<circle cx="128" cy="128" r="124" fill="none" stroke="{LINE}" stroke-width="5"/>\n</svg>\n'
NAMES = {'harly':'ハーリー','sarabanji':'サラバンジ','kagi':'カーギー','ganjuu':'ガンジュー','shizu':'シズおばぁ'}
for k in ['harly','sarabanji','kagi']:
    open(os.path.join(out,k+'.svg'),'w').write(wrap(NAMES[k], alpaca(LOOKS[k], BG[k])))
open(os.path.join(out,'ganjuu.svg'),'w').write(wrap(NAMES['ganjuu'], ganjuu()))
open(os.path.join(out,'shizu.svg'),'w').write(wrap(NAMES['shizu'], shizu()))
