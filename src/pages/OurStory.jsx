import PageHead from '../components/PageHead.jsx'
import Editable from '../components/Editable.jsx'
import { CONTENT } from '../content.js'

export default function OurStory() {
  const s = CONTENT.story
  return (
    <>
      <PageHead title="Our Story" />
      <div className="wrap prose">
        <section><h2>Who we are</h2><Editable text={s.introduction} /></section>
        <section><h2>Our journey</h2><Editable text={s.journey} /></section>
        <section className="two"><div><h2>Mission</h2><Editable text={s.mission} /></div><div><h2>Vision</h2><Editable text={s.vision} /></div></section>
        <section><h2>Our values</h2>
          <div className="why">{s.values.map((v, i) => <div key={i}><h3>{v.title}</h3><Editable text={v.text} /></div>)}</div>
        </section>
      </div>
    </>
  )
}
