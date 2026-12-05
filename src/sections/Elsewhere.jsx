import { socials } from '../data.js'
import Section from '../components/Section.jsx'
import Item from '../components/Item.jsx'

export default function Elsewhere() {
  return (
    <Section id="elsewhere" label="Elsewhere">
      <ul className="list">
        {socials.map((s) => (
          <Item
            key={s.name}
            href={s.url}
            icon={s.icon}
            title={s.name}
            summary={s.handle}
            trailing="arrow"
          />
        ))}
      </ul>
    </Section>
  )
}
