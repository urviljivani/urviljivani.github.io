import { experience } from '../data.js'
import Section from '../components/Section.jsx'
import Item from '../components/Item.jsx'

export default function Experience() {
  return (
    <Section id="experience" label="Experience">
      <ul className="list">
        {experience.map((e) => (
          <Item
            key={e.company}
            href={e.url}
            icon={e.icon}
            title={e.company}
            tagline={e.title}
            meta={e.period}
            summary={e.summary}
            tags={e.tags}
          />
        ))}
      </ul>
    </Section>
  )
}
