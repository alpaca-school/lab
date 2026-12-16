import { useLayoutEffect, useRef } from 'react'

// 漢字《よみ》の ふりがなを LabCore.renderRubyText で表示する。
// LabCore の記法は かな も 親文字に ふくめるため、漢字の前に ゼロ幅スペースを入れて 区切る。
export const pre = t => String(t ?? '').replace(/([㐀-鿿々〆ヶ]+)《/g, '​$1《')
export const plain = t => String(t ?? '').replace(/《[^》]*》/g, '')

export function R({ t, as: Tag = 'span', className, ...rest }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return
    if (window.LabCore && window.LabCore.renderRubyText) {
      window.LabCore.renderRubyText(el, pre(t))
    } else {
      // 共通ライブラリが読み込めない時も、ルビを消さずに描画する。
      el.replaceChildren()
      const src = pre(t)
      const pattern = /([\u3040-\u30ff\u3400-\u9fff々〆ヵヶー]+)《([^》\n]+)》/g
      let start = 0
      for (const m of src.matchAll(pattern)) {
        if (m.index > start) el.appendChild(document.createTextNode(src.slice(start, m.index)))
        const rb = document.createElement('ruby')
        rb.appendChild(document.createTextNode(m[1]))
        const rt = document.createElement('rt')
        rt.textContent = m[2]
        rb.appendChild(rt)
        el.appendChild(rb)
        start = m.index + m[0].length
      }
      if (start < src.length) el.appendChild(document.createTextNode(src.slice(start)))
    }
  }, [t])
  return <Tag ref={ref} className={className} {...rest} />
}
