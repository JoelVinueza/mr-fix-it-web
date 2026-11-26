const values = [
  {
    title: 'Integridad',
    description:
      'Diagnósticos precisos y precios justos. Decimos lo que encontramos y explicamos lo que sigue.',
    icon: ShieldIcon,
  },
  {
    title: 'Innovación',
    description:
      'Incorporamos nuevas tecnologías y métodos de mantenimiento para cuidar mejor cada dispositivo.',
    icon: SparklesIcon,
  },
  {
    title: 'Eficiencia',
    description:
      'Procesos optimizados para reducir el tiempo de espera sin sacrificar la calidad.',
    icon: BoltIcon,
  },
  {
    title: 'Responsabilidad',
    description:
      'Cumplimos los compromisos y cuidamos los equipos como si fueran nuestros.',
    icon: ResponsibilityIcon,
  },
  {
    title: 'Compromiso',
    description:
      'Damos lo mejor en cada reparación, incluso en los detalles que nadie ve.',
    icon: HeartIcon,
  },
]

function Values() {
  return (
    <section
      className="section values"
      id="valores"
      aria-labelledby="values-title"
    >
      <div className="values__aura" aria-hidden="true" />

      <div className="container">
        <div className="section-heading section-heading--left section-heading--light">
          <p
            className="reveal eyebrow"
            style={{ '--reveal-delay': '20ms' }}
          >
            <span className="eyebrow__dot" aria-hidden="true" />
            Lo que nos sostiene
          </p>

          <h2
            className="reveal section-title"
            id="values-title"
            style={{ '--reveal-delay': '80ms' }}
          >
            Cinco valores.
            <br />
            Una forma de tratar a las personas.
          </h2>

          <p
            className="reveal section-copy"
            style={{ '--reveal-delay': '140ms' }}
          >
            No están en una pared para decorar. Están en el
            diagnóstico que explicamos, en el precio que cotizamos
            y en la forma en que devolvemos cada equipo.
          </p>
        </div>

        <div className="values__grid">
          {values.map((value, index) => {
            const Icon = value.icon

            return (
              <div
                className={`reveal value-card-wrap value-card-wrap--${index + 1}`}
                style={{
                  '--reveal-delay': `${index * 80}ms`,
                }}
                key={value.title}
              >
                <article className="value-card">
                  <div className="value-card__top">
                    <span className="value-card__icon">
                      <Icon />
                    </span>

                    <span className="value-card__number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3>{value.title}</h3>

                  <p>{value.description}</p>

                  <span
                    className="value-card__line"
                    aria-hidden="true"
                  />

                  <span
                    className="value-card__glow"
                    aria-hidden="true"
                  />
                </article>
              </div>
            )
          })}
        </div>

        <div
          className="reveal values__quote"
          style={{ '--reveal-delay': '180ms' }}
        >
          <SparklesIcon />

          <p>
            La tecnología cambia. La manera de tratar a alguien,
            también debería.
          </p>
        </div>
      </div>
    </section>
  )
}

function Icon({ children }) {
  return (
    <svg
      width="25"
      height="25"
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

function ShieldIcon() {
  return (
    <Icon>
      <path d="M12 3 4.8 5.7v5.5c0 4.4 2.9 8.2 7.2 9.5 4.3-1.3 7.2-5.1 7.2-9.5V5.7L12 3Z" />
      <path d="m8.7 12 2.2 2.2 4.5-4.7" />
    </Icon>
  )
}

function SparklesIcon() {
  return (
    <Icon>
      <path d="m12 3 1.5 4.4L18 9l-4.5 1.6L12 15l-1.5-4.4L6 9l4.5-1.6L12 3Z" />
      <path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z" />
      <path d="m5 14 .6 1.7 1.9.7-1.9.6L5 19l-.6-2L2.5 16.4l1.9-.7L5 14Z" />
    </Icon>
  )
}

function BoltIcon() {
  return (
    <Icon>
      <path d="M13.2 2.5 4.8 13h6l-.9 8.5L18.4 11h-6l.8-8.5Z" />
    </Icon>
  )
}

function ResponsibilityIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.6" />
      <path d="m5.6 5.6 3.8 3.8M14.6 14.6l3.8 3.8M18.4 5.6l-3.8 3.8M9.4 14.6l-3.8 3.8" />
    </Icon>
  )
}

function HeartIcon() {
  return (
    <Icon>
      <path d="M20.8 8.6c0 5.1-8.8 10.1-8.8 10.1S3.2 13.7 3.2 8.6A4.6 4.6 0 0 1 12 6.1a4.6 4.6 0 0 1 8.8 2.5Z" />
    </Icon>
  )
}

export default Values