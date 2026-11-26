import {
  useEffect,
  useRef,
  useState,
} from 'react'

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
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  const lastScroll = useRef(0)

  // ============================================
  // NAVBAR SCROLL BEHAVIOR
  // ============================================

  useEffect(() => {
    function handleScroll() {
      const current = window.scrollY

      // Cambia la apariencia al alejarnos
      // de la parte superior.
      setScrolled(current > 24)

      // Con el menú móvil abierto,
      // el navbar siempre permanece visible.
      if (open) {
        setHidden(false)

        lastScroll.current =
          current

        return
      }

      // Cerca del inicio siempre visible.
      if (current < 120) {
        setHidden(false)
      } else {
        const difference =
          current -
          lastScroll.current

        // Bajando.
        if (difference > 4) {
          setHidden(true)
        }

        // Subiendo.
        if (difference < -4) {
          setHidden(false)
        }
      }

      lastScroll.current =
        current
    }

    window.addEventListener(
      'scroll',
      handleScroll,
      {
        passive: true,
      },
    )

    handleScroll()

    return () => {
      window.removeEventListener(
        'scroll',
        handleScroll,
      )
    }
  }, [open])

  // ============================================
  // MOBILE MENU
  // ============================================

  useEffect(() => {
    if (!open) {
      return undefined
    }

    const previousOverflow =
      document.body.style.overflow

    // Evita que el contenido del fondo
    // se mueva mientras el menú está abierto.
    document.body.style.overflow =
      'hidden'

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    window.addEventListener(
      'keydown',
      handleKeyDown,
    )

    return () => {
      document.body.style.overflow =
        previousOverflow

      window.removeEventListener(
        'keydown',
        handleKeyDown,
      )
    }
  }, [open])

  // ============================================
  // ACTIONS
  // ============================================

  function closeMenu() {
    setOpen(false)
  }

  function toggleMenu() {
    setOpen(current => !current)
  }

  // ============================================
  // RENDER
  // ============================================

  return (
    <header
      className={[
        'navbar',

        scrolled
          ? 'is-scrolled'
          : '',

        hidden
          ? 'is-hidden'
          : '',

        open
          ? 'is-menu-open'
          : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <nav
        className="navbar__inner"
        aria-label="Navegación principal"
      >

        {/* ====================================
            BRAND
            ==================================== */}

        <a
          className="navbar__brand"
          href="#inicio"
          onClick={closeMenu}
        >
          <Logo />

          <span className="visually-hidden">
            Ir al inicio
          </span>
        </a>

        {/* ====================================
            DESKTOP LINKS
            ==================================== */}

        <ul className="navbar__links">
          {links.map(
            ([label, href]) => (
              <li key={href}>
                <a
                  className="navbar__link"
                  href={href}
                >
                  {label}
                </a>
              </li>
            ),
          )}
        </ul>

        {/* ====================================
            DESKTOP CTA
            ==================================== */}

        <a
          className="btn btn--primary btn--sm navbar__cta"
          href="#contacto"
        >
          Agendar diagnóstico

          <ArrowDiagonal />
        </a>

        {/* ====================================
            MOBILE BURGER
            ==================================== */}

        <button
          className={[
            'navbar__burger',
            open
              ? 'is-open'
              : '',
          ]
            .filter(Boolean)
            .join(' ')}
          type="button"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={
            open
              ? 'Cerrar menú'
              : 'Abrir menú'
          }
          onClick={toggleMenu}
        >
          <span />
          <span />
        </button>
      </nav>

      {/* ======================================
          MOBILE MENU
          ====================================== */}

      <div
        id="menu-movil"
        className={[
          'navbar__mobile',

          open
            ? 'is-open'
            : '',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-hidden={!open}

        /*
         * React espera un booleano real.
         * Esto evita:
         *
         * "Received an empty string for
         * a boolean attribute inert"
         */
        inert={!open}
      >
        <div className="navbar__mobile-inner">

          <p className="navbar__mobile-eyebrow">
            Explora Mr. Fix-it
          </p>

          <ul>
            {links.map(
              (
                [label, href],
                index,
              ) => (
                <li
                  key={href}
                  style={{
                    '--menu-index':
                      index,
                  }}
                >
                  <a
                    href={href}
                    onClick={
                      closeMenu
                    }
                  >
                    <span>
                      {label}
                    </span>

                    <ArrowDiagonal
                      size={20}
                    />
                  </a>
                </li>
              ),
            )}
          </ul>

          {/* MOBILE CTA */}

          <a
            className="btn btn--primary navbar__mobile-cta"
            href="#contacto"
            onClick={closeMenu}
          >
            Agendar diagnóstico

            <ArrowRight />
          </a>

          <p className="navbar__mobile-note">
            Medellín, Colombia ·
            Lun a sáb, 9:00–18:00
          </p>
        </div>
      </div>
    </header>
  )
}

// ============================================================
// ICON BASE
// ============================================================

function Icon({
  children,
  size = 16,
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="icon"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

// ============================================================
// ICONS
// ============================================================

function ArrowDiagonal({
  size = 16,
}) {
  return (
    <Icon size={size}>
      <path d="M7 17 17 7M8 7h9v9" />
    </Icon>
  )
}

function ArrowRight() {
  return (
    <Icon size={18}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </Icon>
  )
}

export default Navbar