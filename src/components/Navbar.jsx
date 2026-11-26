import { useState } from 'react'
import Logo from './Logo.jsx'

const links = [
  ['Nosotros', '#nosotros'],
  ['Misión y visión', '#mision-vision'],
  ['Valores', '#valores'],
  ['Organigrama', '#organigrama'],
  ['Gestión Humana', '#gestion-humana'],
  ['Evaluación 270°', '#evaluacion'],
]

function Navbar() {
  const [open, setOpen] = useState(false)

  function closeMenu() {
    setOpen(false)
  }

  return (
    <header className="navbar">
      <nav
        className="navbar__inner"
        aria-label="Navegación principal"
      >
        <a className="navbar__brand" href="#inicio">
          <Logo />

          <span className="visually-hidden">
            Ir al inicio
          </span>
        </a>

        <ul className="navbar__links">
          {links.map(([label, href]) => (
            <li key={href}>
              <a className="navbar__link" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a
          className="btn btn--primary btn--sm navbar__cta"
          href="#contacto"
        >
          Agendar diagnóstico
          <ArrowDiagonal />
        </a>

        <button
          className={`navbar__burger ${open ? 'is-open' : ''}`}
          type="button"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen(current => !current)}
        >
          <span />
          <span />
        </button>
      </nav>

      <div
        id="menu-movil"
        className={`navbar__mobile ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
      >
        <div className="navbar__mobile-inner">
          <p className="navbar__mobile-eyebrow">
            Explora Mr. Fix-it
          </p>

          <ul>
            {links.map(([label, href], index) => (
              <li
                key={href}
                style={{ '--menu-index': index }}
              >
                <a href={href} onClick={closeMenu}>
                  <span>{label}</span>
                  <ArrowDiagonal />
                </a>
              </li>
            ))}
          </ul>

          <a
            className="btn btn--primary navbar__mobile-cta"
            href="#contacto"
            onClick={closeMenu}
          >
            Agendar diagnóstico
          </a>

          <p className="navbar__mobile-note">
            Medellín, Colombia · Lun a sáb, 9:00–18:00
          </p>
        </div>
      </div>
    </header>
  )
}

function ArrowDiagonal() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="icon"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

export default Navbar