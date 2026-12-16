import { useLayoutEffect, useRef } from 'react'

// 漢字《よみ》の ふりがなを LabCore.renderRubyText で表示する。
// LabCore の記法は かな も 親文字に ふくめるため、漢字の前に ゼロ幅スペースを入れて 区切る。
export const pre = t => String(t ?? '').replace(/([㐀-鿿々〆ヶ]+)《/g, '​$1《')
export const plain = t => String(t ?? '').replace(/《[^》]*》/g, '')

export function R({ t, as: Tag = 'span', className, ...rest }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return
    if (window.LabCore && window.LabCore.renderRubyText) window.LabCore.renderRubyText(el, pre(t))
    else el.textContent = plain(t)
  }, [t])
  return <Tag ref={ref} className={className} {...rest} />
}
