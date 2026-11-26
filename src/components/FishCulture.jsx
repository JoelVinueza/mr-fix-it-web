import { useState } from 'react'

const principles = [
  {
    id: 'play',
    color: 'red',
    index: '01',
    title: 'Jugar',
    subtitle: 'El trabajo también puede sentirse vivo.',
    actions: [
      'Reto diario de diagnóstico de 10 minutos.',
      'Torneo interno de eficiencia y calidad.',
      'Celebramos los logros del equipo en voz alta.',
    ],
    owner: 'Coordinación técnica y ventas',
    icon: GameIcon,
  },
  {
    id: 'attitude',
    color: 'blue',
    index: '02',
    title: 'Escoge tu actitud',
    subtitle: 'La energía se elige y se contagia.',
    actions: [
      'Check-in emocional al iniciar la jornada.',
      'Lenguaje positivo incluso en días complejos.',
      'Convertimos cada queja en una acción concreta.',
    ],
    owner: 'Todo el equipo · líderes con el ejemplo',
    icon: SmileIcon,
  },
  {
    id: 'present',
    color: 'white',
    index: '03',
    title: 'Estar presente',
    subtitle: 'La mejor tecnología es la atención.',
    actions: [
      'Saludo por el nombre y contacto visual.',
      'Escuchar sin interrumpir antes de proponer.',
      'Una conversación a la vez, sin distracciones.',
    ],
    owner: 'Atención al cliente y coordinaciones',
    icon: EyeIcon,
  },
  {
    id: 'day',
    color: 'green',
    index: '04',
    title: 'Alegrarles el día',
    subtitle: 'Lo pequeño también deja huella.',
    actions: [
      'Limpieza gratuita al entregar el equipo.',
      'Sticker tecnológico de obsequio.',
      'Mensaje personalizado en cada entrega.',
    ],
    owner: 'Técnicos y auxiliares de atención',
    icon: GiftIcon,
  },
]

function FishCulture() {
  return (
    <section
      className="section fish"
      id="cultura"
      aria-labelledby="fish-title"
    >
      <div className="fish__wave" aria-hidden="true" />

      <div className="container">
        <div className="section-heading section-heading--center section-heading--light">
          <p
            className="reveal eyebrow"
            style={{ '--reveal-delay': '20ms' }}
          >
            <span className="eyebrow__dot" aria-hidden="true" />
            Cultura FISH · Cómo se siente trabajar aquí
          </p>

          <h2
            className="reveal section-title"
            id="fish-title"
            style={{ '--reveal-delay': '80ms' }}
          >
            Cuatro formas de hacer
            <br />
            que el día valga la pena.
          </h2>

          <p
            className="reveal section-copy"
            style={{ '--reveal-delay': '140ms' }}
          >
            La cultura no es un póster: es lo que pasa en el mostrador,
            en el taller y en la reunión de los lunes. Estas son las
            acciones que practicamos.
          </p>
        </div>

        <div className="fish__grid">
          {principles.map((principle, index) => (
            <FishCard
              key={principle.id}
              principle={principle}
              delay={index * 90}
            />
          ))}
        </div>

        <div
          className="reveal fish__footer"
          style={{ '--reveal-delay': '160ms' }}
        >
          <span className="fish__footer-icon">
            <HeartIcon />
          </span>

          <p>
            <strong>La regla es simple:</strong>{' '}
            si una acción no mejora el día de alguien, no es cultura.
            Es costumbre.
          </p>
        </div>
      </div>
    </section>
  )
}

function FishCard({ principle, delay }) {
  const [flipped, setFlipped] = useState(false)

  const PrincipleIcon = principle.icon

  return (
    <div
      className="reveal fish-card-wrap"
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      <button
        type="button"
        className={`fish-card fish-card--${principle.color} ${
          flipped ? 'is-flipped' : ''
        }`}
        aria-pressed={flipped}
        aria-label={`${principle.title}. ${
          flipped
            ? 'Volver al resumen'
            : 'Ver acciones y responsables'
        }`}
        onClick={() => setFlipped(current => !current)}
      >
        <span className="fish-card__inner">
          <span
            className="fish-card__face fish-card__front"
            aria-hidden={flipped}
          >
            <span className="fish-card__top">
              <span className="fish-card__icon">
                <PrincipleIcon />
              </span>

              <span className="fish-card__index">
                {principle.index}
              </span>
            </span>

            <span className="fish-card__title">
              {principle.title}
            </span>

            <span className="fish-card__subtitle">
              {principle.subtitle}
            </span>

            <span className="fish-card__prompt">
              Ver acciones

              <span className="fish-card__prompt-icon">
                <ArrowIcon />
              </span>
            </span>

            <span
              className="fish-card__shape"
              aria-hidden="true"
            />
          </span>

          <span
            className="fish-card__face fish-card__back"
            aria-hidden={!flipped}
          >
            <span className="fish-card__back-top">
              <span className="fish-card__back-label">
                {principle.title}
              </span>

              <ResetIcon />
            </span>

            <span className="fish-card__back-title">
              En la práctica
            </span>

            <span className="fish-card__actions">
              {principle.actions.map(action => (
                <span
                  className="fish-card__action"
                  key={action}
                >
                  <span aria-hidden="true" />
                  {action}
                </span>
              ))}
            </span>

            <span className="fish-card__owner">
              <span>Responsable</span>
              {principle.owner}
            </span>
          </span>
        </span>
      </button>
    </div>
  )
}

function BaseIcon({ children, size = 28 }) {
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
    >
      {children}
    </svg>
  )
}

function GameIcon() {
  return (
    <BaseIcon>
      <path d="M7 8h10a5 5 0 0 1 4.7 6.8l-1 2.8a2.6 2.6 0 0 1-4.3 1L14 16h-4l-2.4 2.6a2.6 2.6 0 0 1-4.3-1l-1-2.8A5 5 0 0 1 7 8Z" />
      <path d="M8 11v4M6 13h4M16.5 12h.01M18 14h.01" />
    </BaseIcon>
  )
}

function SmileIcon() {
  return (
    <BaseIcon>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 14.4a4.3 4.3 0 0 0 7 0M9 9.5h.01M15 9.5h.01" />
    </BaseIcon>
  )
}

function EyeIcon() {
  return (
    <BaseIcon>
      <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.8" />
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

function ArrowIcon() {
  return (
    <BaseIcon size={15}>
      <path d="M7 17 17 7M8 7h9v9" />
    </BaseIcon>
  )
}

function ResetIcon() {
  return (
    <BaseIcon size={16}>
      <path d="M4 5v5h5" />
      <path d="M5.5 10a7.5 7.5 0 1 1-.2 4.5" />
    </BaseIcon>
  )
}

function HeartIcon() {
  return (
    <BaseIcon size={18}>
      <path d="M20.8 8.6c0 5.1-8.8 10.1-8.8 10.1S3.2 13.7 3.2 8.6A4.6 4.6 0 0 1 12 6.1a4.6 4.6 0 0 1 8.8 2.5Z" />
    </BaseIcon>
  )
}

export default FishCulture