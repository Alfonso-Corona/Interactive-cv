import { profile, socials } from '../data/cv'
import { GitHubIcon, LinkedInIcon } from './icons'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript &amp; a little
          care.
        </p>

        <div className="footer-links">
          {socials.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
              {social.icon === 'github' ? <GitHubIcon /> : <LinkedInIcon />}
              {social.label}
            </a>
          ))}
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
