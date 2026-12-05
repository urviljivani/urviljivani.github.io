import { profile, photos } from './data.js'
import Experience from './sections/Experience.jsx'
import Projects from './sections/Projects.jsx'
import Publications from './sections/Publications.jsx'
import Elsewhere from './sections/Elsewhere.jsx'
import LocalTime from './components/LocalTime.jsx'

export default function App() {
  return (
    <main className="page">
      <header className="intro">
        <div className="col">
          <div className="hero reveal" style={{ '--i': 0 }}>
            <h1 className="name">{profile.name}</h1>
            <p className="role">{profile.role} at Microsoft</p>
          </div>

          <div className="photos reveal" style={{ '--i': 2 }}>
            {photos.map((ph) => (
              <figure className="photo" key={ph.src}>
                <img
                  src={`${import.meta.env.BASE_URL}${ph.src}`}
                  alt={ph.alt}
                  width="640"
                  height="853"
                  loading="eager"
                  decoding="async"
                />
              </figure>
            ))}
          </div>

          <div className="about">
            {profile.about.map((para, i) => (
              <p key={i} className="reveal" style={{ '--i': i + 3 }}>
                {para}
              </p>
            ))}
          </div>
        </div>
      </header>

      <Experience />
      <Projects />
      <Publications />
      <Elsewhere />

      <footer className="footer">
        <div className="col footer-row">
          <p className="credit">
            Made by{' '}
            <a href="https://tirthjivani.in" target="_blank" rel="noopener noreferrer">
              Tirth Jivani
            </a>
          </p>
          <p className="place">
            {profile.location} <span aria-hidden="true">·</span> <LocalTime />
          </p>
        </div>
      </footer>
    </main>
  )
}
