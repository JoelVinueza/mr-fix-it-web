import Logo from './Logo.jsx'

const navigation = [
  ['Nosotros', '#nosotros'],
  ['Misión y visión', '#mision-vision'],
  ['Valores', '#valores'],
  ['Organigrama', '#organigrama'],
  ['Gestión Humana', '#gestion-humana'],
  ['Evaluación 270°', '#evaluacion'],
  ['Manuales y protocolos', '#manuales'],
  ['Inducción', '#induccion'],
  ['Inicio', '#inicio'],
]

function Footer() {
  return (
    <footer className="footer" id="contacto">
      <div className="footer__aura" aria-hidden="true" />

      <div className="container">
        <div className="footer__cta">
          <div>
            <p className="footer__eyebrow">
              Hablemos de tu equipo
            </p>

            <h2>
              Tu celular,
              <br />
              en buenas manos<span>.</span>
            </h2>

            <p>
              Cuéntanos qué está pasando. Te escuchamos,
              revisamos y te explicamos el siguiente paso
              antes de intervenir.
            </p>

            <a
              className="btn btn--primary btn--lg"
              href="mailto:hola@mrfixit.co"
            >
              Agendar diagnóstico
              <ArrowIcon size={18} />
            </a>
          </div>

          <div className="footer__contact-card">
            <p className="footer__contact-title">
              Visítanos o escríbenos
            </p>

            <ul>
              <li>
                <span>
                  <LocationIcon />
                </span>

                <div>
                  <strong>Taller</strong>
                  <p>Medellín, Colombia</p>
                  <small>
                    Taller de servicio técnico · atención con
                    cita previa
                  </small>
                </div>
              </li>

              <li>
                <span>
                  <MailIcon />
                </span>

                <div>
                  <strong>Correo</strong>

                  <a href="mailto:hola@mrfixit.co">
                    hola@mrfixit.co
                  </a>
                </div>
              </li>

              <li>
                <span>
                  <ClockIcon />
                </span>

                <div>
                  <strong>Horario</strong>
                  <p>
                    Lunes a sábado · 9:00 a 18:00
                  </p>
                </div>
              </li>
            </ul>

            <div className="footer__social">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer noopener"
              >
                Instagram
                <ArrowIcon size={14} />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer noopener"
              >
                Facebook
                <ArrowIcon size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer__main">
          <div className="footer__brand">
            <a href="#inicio">
              <Logo
                variant="stacked"
                theme="dark"
              />

              <span className="visually-hidden">
                Volver al inicio
              </span>
            </a>

            <p>
              Servicio técnico de celulares, mantenimiento,
              diagnóstico y accesorios tecnológicos en
              Medellín, Colombia.
            </p>
          </div>

          <nav
            className="footer__nav"
            aria-label="Enlaces del pie de página"
          >
            <p className="footer__column-title">
              Explorar
            </p>

            <ul>
              {navigation.map(([label, href]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__promise">
            <p className="footer__column-title">
              Nuestra promesa
            </p>

            <p>
              Diagnóstico honesto.
              <br />
              Precio justo.
              <br />
              Garantía real.
            </p>

            <span className="footer__promise-mark">
              <ShieldIcon />
              90 días de respaldo
            </span>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} Mr. Fix-it.
            Todos los derechos reservados.
          </p>

          <p>
            Hecho con cuidado en Medellín, Colombia.
          </p>

          <a
            href="#inicio"
            className="footer__back-top"
          >
            Volver arriba
            <ArrowIcon size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}

function Icon({ children, size = 18 }) {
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

function ArrowIcon({ size }) {
  return (
    <Icon size={size}>
      <path d="M7 17 17 7M8 7h9v9" />
    </Icon>
  )
}

function LocationIcon() {
  return (
    <Icon>
      <path d="M20 10c0 5.3-8 11-8 11S4 15.3 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.7" />
    </Icon>
  )
}

function MailIcon() {
  return (
    <Icon>
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2.5"
      />

      <path d="m4 7 8 6 8-6" />
    </Icon>
  )
}

function ClockIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </Icon>
  )
}

function ShieldIcon() {
  return (
    <Icon size={20}>
      <path d="M12 3 4.8 5.7v5.5c0 4.4 2.9 8.2 7.2 9.5 4.3-1.3 7.2-5.1 7.2-9.5V5.7L12 3Z" />
      <path d="m8.7 12 2.2 2.2 4.5-4.7" />
    </Icon>
  )
}

export default Footer
