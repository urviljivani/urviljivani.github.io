import { Icon } from './Icons.jsx'

// One row: icon tile, title (+ muted tagline), optional right-side meta,
// a one-line summary and a quiet tag line. The whole row is the link.
export default function Item({ href, icon, title, tagline, meta, summary, tags, trailing = 'chevron' }) {
  const external = href && !href.startsWith('mailto:')
  return (
    <li className="row">
      <a
        className="row-hit item"
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        <span className="tile" aria-hidden="true">
          <Icon name={icon} size={16} />
        </span>

        <span className="item-body">
          <span className="line">
            <span className="title">
              {title}
              {tagline && <span className="tagline"> · {tagline}</span>}
            </span>
            {meta && <span className="meta">{meta}</span>}
            {!meta && trailing === 'chevron' && (
              <span className="chevron"><Icon name="chevron" size={16} /></span>
            )}
            {!meta && trailing === 'arrow' && (
              <span className="chevron"><Icon name="arrow-up-right" size={14} /></span>
            )}
          </span>
          {summary && <span className="summary">{summary}</span>}
          {tags && tags.length > 0 && <span className="tags">{tags.join(', ')}</span>}
        </span>
      </a>
    </li>
  )
}
