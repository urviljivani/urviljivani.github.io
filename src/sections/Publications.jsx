import { publications } from '../data.js'
import Section from '../components/Section.jsx'
import Item from '../components/Item.jsx'

export default function Publications() {
  return (
    <Section id="publications" label="Publications">
      <ul className="list">
        {publications.map((p) => (
          <Item
            key={p.title}
            href={p.url}
            icon={p.icon}
            title={p.title}
            meta={p.year}
            tags={[p.venue]}
          />
        ))}
      </ul>
    </Section>
  )
}
