import project from '../project.json'

const ready = [
  ['Address', 'HTTPS, with a certificate that renews itself.'],
  ['Release', 'A push to main is tested, built and live in a few minutes.'],
  ['Screens', 'From 320 pixels up, light and dark, readable without colour.'],
]

const start = [
  ['src/App.tsx', 'This page. Replace all of it.'],
  ['src/style.css', 'The colours and the sizes are the first lines.'],
  ['project.json', 'The name, the sentence and the hue.'],
]

export function App() {
  return (
    <main>
      <header>
        <span className="mark" aria-hidden="true">{project.title[0]}</span>
        <h1>{project.title}</h1>
        <p>{project.about}</p>
      </header>
      <section>
        <h2>Already working</h2>
        <dl>{ready.map(([what, how]) => <div key={what}><dt>{what}</dt><dd>{how}</dd></div>)}</dl>
      </section>
      <section>
        <h2>Start here</h2>
        <dl>{start.map(([file, what]) => <div key={file}><dt><code>{file}</code></dt><dd>{what}</dd></div>)}</dl>
      </section>
    </main>
  )
}
