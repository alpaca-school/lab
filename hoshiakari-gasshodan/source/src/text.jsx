import React from 'react'
// {漢字|かな} をルビにする
export function R({ t }) {
  return t.split(/(\{[^}]+\})/g).map((p, i) => {
    const m = p.match(/^\{([^|]+)\|([^}]+)\}$/)
    return m ? <ruby key={i}>{m[1]}<rt>{m[2]}</rt></ruby> : <React.Fragment key={i}>{p}</React.Fragment>
  })
}
