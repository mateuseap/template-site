import { initHeader } from '@originlabsbr/halora/header'
import { startReveal } from '@originlabsbr/halora/reveal'
import { initTheme } from '@originlabsbr/halora/theme'
import { useEffect, useState } from 'react'
import project from '../project.json'

const ready = [
  { what: 'An address', how: 'HTTPS, with a certificate that renews itself.', icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18' },
  { what: 'A way to release', how: 'A push to main is tested, built and live in a few minutes.', icon: 'M12 19V5M5 12l7-7 7 7' },
  { what: 'Every screen', how: 'From 320 pixels up, light and dark, readable without colour.', icon: 'M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2M11 18h2' },
]

const start = [
  ['src/App.tsx', 'This page. Replace all of it.'],
  ['src/brand.css', 'The colours and the letters.'],
  ['src/style.css', 'What Halora does not have.'],
  ['project.json', 'The name, the sentence and the hue.'],
]

const Icon = ({ path }: { path: string }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>
)

export function App() {
  useEffect(() => {
    const stop = [initTheme().destroy, startReveal(), initHeader()]
    return () => stop.forEach((end) => end())
  }, [])

  return (
    <>
      <div className="ha-page-lights" aria-hidden="true" />
      <header className="ha-header">
        <div className="ha-header__bar">
          <a className="ha-brand" href="/"><span className="mark" aria-hidden="true">{project.title[0]}</span><span className="ha-brand__name">{project.title}</span></a>
          <div className="ha-header__actions">
            <button type="button" className="ha-icon-button ha-theme-toggle" data-ha-theme-toggle aria-label="Switch theme">
              <span className="ha-theme-toggle__sun"><Icon path="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></span>
              <span className="ha-theme-toggle__moon"><Icon path="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5" /></span>
            </button>
          </div>
        </div>
      </header>

      <main className="ha-container">
        <section className="ha-hero ha-hero--start">
          <p className="ha-eyebrow ha-reveal"><span className="ha-pulse-dot" aria-hidden="true" />It is live</p>
          <h1 className="ha-display title ha-reveal"><span className="ha-hl">{project.title}</span></h1>
          <p className="ha-lede ha-reveal">{project.about}</p>
        </section>

        <h2 className="ha-h3 ha-reveal">Already working</h2>
        <ul className="ha-card-grid" role="list">
          {ready.map(({ what, how, icon }) => (
            <li key={what} className="ha-reveal">
              <article className="ha-card ha-card--glass ha-card--wash">
                <span className="ha-icon-tile"><Icon path={icon} /></span>
                <h3 className="ha-card__title">{what}</h3>
                <p className="ha-card__text">{how}</p>
              </article>
            </li>
          ))}
        </ul>

        <h2 className="ha-h3 ha-reveal">Start here</h2>
        <div className="pair">
          <section className="ha-card ha-card--glass ha-reveal">
            <dl className="steps">{start.map(([file, what]) => <div key={file}><dt>{file}</dt><dd>{what}</dd></div>)}</dl>
          </section>
          <Colour />
        </div>
      </main>
    </>
  )
}

/** Moves the hue of the whole page, to choose the one of the project. */
function Colour() {
  const [hue, setHue] = useState(project.hue)
  useEffect(() => document.documentElement.style.setProperty('--hue', String(hue)), [hue])
  return (
    <section className="ha-card ha-card--glass ha-reveal">
      <h3 className="ha-card__title" id="colour">Choose its colour</h3>
      <input className="hue" type="range" min="0" max="359" value={hue} onChange={(e) => setHue(e.target.valueAsNumber)} aria-labelledby="colour" />
      <p className="ha-card__text">Any of them can be read, light and dark. Keep it in <code className="ha-inline-code">project.json</code>: <code className="ha-inline-code">"hue": {hue}</code></p>
    </section>
  )
}
