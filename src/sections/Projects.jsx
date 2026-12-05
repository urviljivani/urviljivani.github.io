import { projects } from '../data.js'
import Section from '../components/Section.jsx'
import Item from '../components/Item.jsx'

export default function Projects() {
  return (
    <Section id="projects" label="Projects">
      <ul className="list">
        {projects.map((p) => (
          <Item
            key={p.name}
            href={p.url}
            icon={p.icon}
            title={p.name}
            tagline={p.tagline}
            summary={p.summary}
            tags={p.tags}
          />
        ))}
      </ul>
    </Section>
  )
}
