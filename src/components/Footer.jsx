import { Link } from 'react-router-dom'
import { atelierLinks, catalogueLinks } from '../data/navigation'
import Brand from './Brand'

const studioLinks = [
  { label: 'Inquire', to: '/inquire' },
  { label: 'Book consultation', to: '/inquire' },
  { label: 'Trade programme', to: '/inquire' },
]

function FooterColumn({ title, links }) {
  return (
    <div className="footer-col">
      <h4>{title}</h4>
      <ul>
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>
              A Scandinavian atelier for furniture and spatial design.
              Copenhagen, since 1980.
            </p>
          </div>
          <FooterColumn title="Catalogue" links={catalogueLinks} />
          <FooterColumn title="Atelier" links={atelierLinks} />
          <FooterColumn title="Studio" links={studioLinks} />
        </div>
        <div className="footer-base">
          <span>
            &copy; {new Date().getFullYear()} LUMEN {'//'} 80. All rights
            reserved.
          </span>
          <span>
            Design:{' '}
            <a
              href="https://templatemo.com"
              target="_blank"
              rel="nofollow noopener"
            >
              TemplateMo
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
