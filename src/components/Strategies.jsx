import { useState } from 'react'

const benefits = [
  {
    title: 'Accesorios para cada dispositivo',
    description:
      'Variedad de protectores, cargadores, audífonos y complementos seleccionados para acompañar tu día a día.',
    icon: PlugIcon,
  },
  {
    title: 'Compra también en línea',
    description:
      'Venta en plataformas digitales para que encuentres lo que necesitas sin desplazarte.',
    icon: BagIcon,
  },
  {
    title: 'Atención plena',
    description:
      'Te saludamos por tu nombre, escuchamos con atención y te explicamos el proceso en palabras sencillas.',
    icon: ChatIcon,
  },
  {
    title: 'Detalles que alegran el día',
    description:
      'Limpieza gratuita al recoger tu equipo, un sticker tecnológico de obsequio y un mensaje personalizado al entregar.',
    icon: GiftIcon,
  },
]

function Strategies() {
  const [visits, setVisits] = useState(0)

  const discount = visits >= 6 ? 20 : visits >= 3 ? 10 : 0

  const progress = (visits / 6) * 100

  function registerVisit() {
    setVisits(current => Math.min(current + 1, 6))
  }

  function resetVisits() {
    setVisits(0)
  }

  function getStatusText() {
    if (visits >= 6) {
      return '¡Llegaste a 6 visitas! Desbloqueaste tu 20%.'
    }

    if (visits >= 3) {
      const remaining = 6 - visits

      return `Te faltan ${remaining} ${
        remaining === 1 ? 'visita' : 'visitas'
      } para desbloquear tu 20%.`
    }

    const remaining = 3 - visits

    return `Te faltan ${remaining} ${
      remaining === 1 ? 'visita' : 'visitas'
    } para desbloquear tu 10%.`
  }

  return (
    <section
      className="section strategies"
      id="estrategias"
      aria-labelledby="strategies-title"
    >
      <div className="container">
        <div className="section-heading section-heading--left section-heading--dark">
          <p
            className="reveal eyebrow"
            style={{ '--reveal-delay': '20ms' }}
          >
            <span className="eyebrow__dot" aria-hidden="true" />
            La experiencia Mr. Fix-it
          </p>

          <h2
            className="reveal section-title"
            id="strategies-title"
            style={{ '--reveal-delay': '80ms' }}
          >
            Más que una reparación.
            <br />
            Una razón para volver.
          </h2>

          <p
            className="reveal section-copy"
            style={{ '--reveal-delay': '140ms' }}
          >
            Cuidamos el equipo, pero sobre todo cuidamos la experiencia
            de la persona que lo trae. Estos son los detalles que hacen
            la diferencia.
          </p>
        </div>

        <div className="strategies__layout">
          <div className="strategies__benefits">
            {benefits.map((benefit, index) => {
              const BenefitIcon = benefit.icon

              return (
                <article
                  className="reveal benefit-card"
                  key={benefit.title}
                  style={{
                    '--reveal-delay': `${index * 80}ms`,
                  }}
                >
                  <span className="benefit-card__icon">
                    <BenefitIcon />
                  </span>

                  <div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>

                  <span
                    className="benefit-card__index"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </article>
              )
            })}
          </div>

          <aside
            className="reveal loyalty"
            aria-label="Programa de fidelización"
            style={{ '--reveal-delay': '120ms' }}
          >
            <div className="loyalty__glow" aria-hidden="true" />

            <div className="loyalty__head">
              <p className="loyalty__eyebrow">
                Un detalle por seguir confiando
              </p>

              <span className="loyalty__badge">
                <StarIcon />
                Club Mr. Fix-it
              </span>
            </div>

            <h3>Tu fidelidad tiene recompensa.</h3>

            <p className="loyalty__copy">
              Cada visita suma. En la tercera visita desbloqueas un 10%
              de descuento y en la sexta llegas al 20%. Sin letra
              pequeña, sin complicaciones.
            </p>

            <div
              className="loyalty__discount"
              aria-live="polite"
            >
              <span className="loyalty__discount-value">
                {discount}%
              </span>

              <span className="loyalty__discount-label">
                {discount === 0
                  ? 'por desbloquear'
                  : 'descuento desbloqueado'}
              </span>
            </div>

            <div className="loyalty__bar-wrap">
              <div className="loyalty__bar-head">
                <span>Tu avance</span>

                <strong>
                  {visits}{' '}
                  <span>/ 6 visitas</span>
                </strong>
              </div>

              <div
                className="loyalty__range-wrap"
                style={{ '--progress': `${progress}%` }}
              >
                <input
                  className="loyalty__range"
                  type="range"
                  min="0"
                  max="6"
                  step="1"
                  value={visits}
                  onChange={event =>
                    setVisits(Number(event.target.value))
                  }
                  aria-label="Visitas registradas en el club de fidelización"
                  aria-valuetext={`${visits} de 6 visitas. ${getStatusText()}`}
                />

                <span
                  className="loyalty__milestone loyalty__milestone--10"
                  aria-hidden="true"
                >
                  10%
                </span>

                <span
                  className="loyalty__milestone loyalty__milestone--20"
                  aria-hidden="true"
                >
                  20%
                </span>
              </div>

              <div className="loyalty__milestones">
                <span
                  className={`loyalty__milestone-label ${
                    visits >= 3 ? 'is-reached' : ''
                  }`}
                >
                  <GiftSmallIcon />
                  Tercera visita · 10%
                </span>

                <span
                  className={`loyalty__milestone-label ${
                    visits >= 6 ? 'is-reached' : ''
                  }`}
                >
                  <GiftSmallIcon />
                  Sexta visita · 20%
                </span>
              </div>
            </div>

            <p
              className="loyalty__status"
              aria-live="polite"
            >
              {getStatusText()}
            </p>

            <div className="loyalty__actions">
              <button
                className="btn btn--primary btn--sm"
                type="button"
                onClick={registerVisit}
                disabled={visits >= 6}
              >
                <PlusIcon />
                Registrar visita
              </button>

              <button
                className="loyalty__reset"
                type="button"
                onClick={resetVisits}
                disabled={visits === 0}
              >
                Reiniciar
              </button>
            </div>

            <p className="loyalty__disclaimer">
              Demostración interactiva. El descuento se aplica según
              las condiciones vigentes en el taller.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}

function BaseIcon({ children, width = 23, height = 23 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="icon"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

function PlugIcon() {
  return (
    <BaseIcon>
      <path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8Z" />
      <path d="M12 17v4" />
    </BaseIcon>
  )
}

function BagIcon() {
  return (
    <BaseIcon>
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 9V6.5a3 3 0 0 1 6 0V9" />
    </BaseIcon>
  )
}

function ChatIcon() {
  return (
    <BaseIcon>
      <path d="M20 11.5a7.5 7.5 0 0 1-10.8 6.8L4 20l1.4-4.8A7.5 7.5 0 1 1 20 11.5Z" />
      <path d="M8.5 10.5h7M8.5 13.5h4.5" />
    </BaseIcon>
  )
}

function GiftIcon() {
  return (
    <BaseIcon>
      <path d="M4 10h16v10H4V10ZM3 7h18v3H3V7ZM12 7v13" />
      <path d="M12 7H8.4a2.2 2.2 0 1 1 0-4.4C11 2.6 12 7 12 7Zm0 0h3.6a2.2 2.2 0 1 0 0-4.4C13 2.6 12 7 12 7Z" />
    </BaseIcon>
  )
}

function StarIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
      className="icon"
      aria-hidden="true"
    >
      <path d="m12 2.8 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3L2.8 9.5l6.4-.9L12 2.8Z" />
    </svg>
  )
}

function GiftSmallIcon() {
  return (
    <BaseIcon width={15} height={15}>
      <path d="M4 10h16v10H4V10ZM3 7h18v3H3V7ZM12 7v13" />
      <path d="M12 7H8.4a2.2 2.2 0 1 1 0-4.4C11 2.6 12 7 12 7Zm0 0h3.6a2.2 2.2 0 1 0 0-4.4C13 2.6 12 7 12 7Z" />
    </BaseIcon>
  )
}

function PlusIcon() {
  return (
    <BaseIcon width={16} height={16}>
      <path d="M12 5v14M5 12h14" />
    </BaseIcon>
  )
}

export default Strategies