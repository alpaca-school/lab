import { R } from './Ruby.jsx'
import { CHAPTERS } from './story.js'
export const Btn = ({ kind = 'primary', t, children, ...p }) => <button type="button" className={'btn ' + kind} {...p}>{t ? <R t={t} /> : children}</button>
export function Hud({ title, count, chapter, home, tools }) {
  return <><header className="hud">
    <button type="button" className="icon" aria-label="タイトルに もどる" onClick={home}>🏠</button>
    <div className="count" role={count ? 'status' : undefined}>{count || <R t={title} />}</div>
    {tools}
  </header>
  {chapter != null && <div className="steps" role="img" aria-label={`5話の うちの ${chapter + 1}話め`}>{CHAPTERS.map((_, i) => <i key={i} className={i < chapter ? 'did' : i === chapter ? 'on' : ''} />)}</div>}</>
}
export const Sheet = ({ children }) => <div className="sheet">{children}</div>
export const rate = n => n === 0 ? 3 : n <= 2 ? 2 : 1
