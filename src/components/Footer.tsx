import { profile } from '../data/cv'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. Construido con React, TypeScript y CSS.
        </p>

        <div className="footer-links">
          <a href="#top">Volver arriba ↑</a>
        </div>
      </div>
    </footer>
  )
}
