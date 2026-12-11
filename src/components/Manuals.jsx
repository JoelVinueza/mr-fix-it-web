import { manuals } from '../data/manuals.js'

function Manuals() {
  return (
    <section
      className="section manuals"
      id="manuales"
      aria-labelledby="manuals-title"
    >
      <div className="manuals__aura" aria-hidden="true" />

      <div className="container">
        <div className="section-heading section-heading--left section-heading--dark">
          <p
            className="reveal eyebrow"
            style={{ '--reveal-delay': '20ms' }}
          >
            <span className="eyebrow__dot" aria-hidden="true" />
            Recursos · Equipo Mr. Fix-it
          </p>

          <h2
            className="reveal section-title"
            id="manuals-title"
            style={{ '--reveal-delay': '80ms' }}
          >
            Manuales
            <br />
            y protocolos.
          </h2>

          <p
            className="reveal section-copy"
            style={{ '--reveal-delay': '140ms' }}
          >
            Dos documentos de consulta para cuidar la imagen del equipo
            y entender cómo se sostienen las áreas del taller. Puedes
            leer el resumen aquí o abrir la versión original en Canva.
          </p>
        </div>
        {/* ============================================
    MANUALS - IMAGE BANNER
    ============================================ */}

<div
  className="reveal manuals__banner"
  style={{ '--reveal-delay': '160ms' }}
>
  <img
    src={`${import.meta.env.BASE_URL}images/codigo-vestimenta.webp`}
    alt="Imagen ilustrativa de vestimenta laboral con camiseta tipo polo, pantalón y calzado cerrado"
    width="1536"
    height="342"
    loading="lazy"
    decoding="async"
  />
</div>

        <div className="manuals__grid">
          {manuals.map((manual, index) => (
            <ManualCard
              key={manual.id}
              manual={manual}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ManualCard({ manual, index }) {
  return (
    <article
      className={`reveal manual-card manual-card--${manual.type}`}
      style={{
        '--reveal-delay': `${50 + index * 80}ms`,
      }}
    >
      <div className="manual-card__top">
        <span className="manual-card__icon">
          {manual.type === 'dress'
            ? <BookIcon />
            : <ChartIcon />}
        </span>

        <span className="manual-card__badge">
          {manual.badge}
        </span>
      </div>

      <h3>{manual.title}</h3>

      <p className="manual-card__subtitle">
        {manual.subtitle}
      </p>

      <ul
        className="manual-card__tags"
        aria-label="Contenido del recurso"
      >
        {manual.tags.map(tag => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <div className="manual-card__actions">
        <a
          className={`btn ${
            manual.type === 'dress'
              ? 'btn--primary'
              : 'btn--ghost'
          } btn--md`}
          href={manual.url}
          target="_blank"
          rel="noreferrer noopener"
        >
          {manual.actionLabel}
          <ExternalIcon />

          <span className="visually-hidden">
            (se abre en una nueva pestaña)
          </span>
        </a>

        <span className="manual-card__pages">
          {manual.pages}
        </span>
      </div>

      <details className="manual-details">
        <summary>
          <span>{manual.detailsLabel}</span>
          <ChevronIcon />
        </summary>

        <div className="manual-details__body">
          {manual.sections.map(section => (
            <ManualSection
              section={section}
              key={section.eyebrow}
            />
          ))}
        </div>
      </details>

      <p className="manual-card__source">
        <ShieldIcon />
        {manual.source}
      </p>
    </article>
  )
}

function ManualSection({ section }) {
  return (
    <section className="manual-section">
      <p className="manual-section__eyebrow">
        {section.eyebrow}
      </p>

      <h4>{section.title}</h4>

      {section.paragraphs?.map(paragraph => (
        <p
          className="manual-section__copy"
          key={paragraph}
        >
          {paragraph}
        </p>
      ))}

      {section.groups && (
        <div className="manual-groups">
          {section.groups.map(group => (
            <div
              className="manual-group"
              key={group.title}
            >
              <h5>{group.title}</h5>

              <ManualList items={group.items} />
            </div>
          ))}
        </div>
      )}

      {section.items && (
        <ManualList items={section.items} />
      )}

      {section.steps && (
        <ol className="manual-steps">
          {section.steps.map(step => (
            <li key={step.number}>
              <span className="manual-steps__number">
                {step.number}
              </span>

              <strong>{step.title}</strong>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      )}

      {section.note && (
        <p className="manual-section__note">
          {section.note}
        </p>
      )}
    </section>
  )
}

function ManualList({ items }) {
  return (
    <ul className="manual-list">
      {items.map(item => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function BaseIcon({ children, size = 18 }) {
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

function BookIcon() {
  return (
    <BaseIcon size={22}>
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5v-17Z" />
      <path d="M4 19a2.5 2.5 0 0 1 2.5-2H20M8 6h8M8 9h5" />
    </BaseIcon>
  )
}

function ChartIcon() {
  return (
    <BaseIcon size={22}>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </BaseIcon>
  )
}

function ExternalIcon() {
  return (
    <BaseIcon size={17}>
      <path d="M7 17 17 7M8 7h9v9" />
    </BaseIcon>
  )
}

function ChevronIcon() {
  return (
    <BaseIcon>
      <path d="m6 9 6 6 6-6" />
    </BaseIcon>
  )
}

function ShieldIcon() {
  return (
    <BaseIcon size={14}>
      <path d="M12 3 4.8 5.7v5.5c0 4.4 2.9 8.2 7.2 9.5 4.3-1.3 7.2-5.1 7.2-9.5V5.7L12 3Z" />
      <path d="m8.7 12 2.2 2.2 4.5-4.7" />
    </BaseIcon>
  )
}

export default Manuals