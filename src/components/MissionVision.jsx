function MissionVision() {
  return (
    <section
      className="section mission-vision"
      id="mision-vision"
      aria-labelledby="mission-vision-title"
    >
      <div
        className="mission-vision__aura"
        aria-hidden="true"
      />

      <div className="container">
        <div className="section-heading section-heading--left section-heading--dark">
          <p
            className="reveal eyebrow"
            style={{ '--reveal-delay': '20ms' }}
          >
            <span
              className="eyebrow__dot"
              aria-hidden="true"
            />
            Propósito · En nuestras palabras
          </p>

          <h2
            className="reveal section-title"
            id="mission-vision-title"
            style={{ '--reveal-delay': '80ms' }}
          >
            Misión
            <br />
            y visión.
          </h2>

          <p
            className="reveal section-copy"
            style={{ '--reveal-delay': '140ms' }}
          >
            Lo que hacemos hoy y el horizonte que perseguimos,
            con el texto oficial de Mr. Fix-it.
          </p>
        </div>

        {/* ============================================
    MISSION & VISION - BANNER
    ============================================ */}

<div
  className="reveal mission-vision__banner"
  style={{ '--reveal-delay': '160ms' }}
>
  <img
    src={`${import.meta.env.BASE_URL}images/mision-vision.webp`}
    alt="Reparación de un celular utilizando herramientas de precisión"
    width="1536"
    height="341"
    loading="lazy"
    decoding="async"
  />
</div>

        <div className="mission-vision__grid">

          {/* MISIÓN */}

          <article
            className="reveal purpose-card purpose-card--mission"
            style={{ '--reveal-delay': '40ms' }}
          >
            <div className="purpose-card__top">
              <span className="purpose-card__index">
                01 / 02
              </span>

              <span className="purpose-card__pill">
                <CheckIcon />
                Texto oficial
              </span>
            </div>

            <h3>Misión</h3>

            <blockquote className="purpose-card__text">
              <p>
                Brindamos los mejores productos con calidad,
                mantenimiento y soporte técnico especializado para
                tu dispositivo móvil, trabajando para generarte
                satisfacción.
              </p>
            </blockquote>

            <div className="purpose-card__footer">
              <span className="purpose-card__icon">
                <TargetIcon />
              </span>

              <span>
                <strong>Nuestro presente</strong>
                Lo que hacemos cada día, equipo por equipo.
              </span>
            </div>

            <span
              className="purpose-card__watermark"
              aria-hidden="true"
            >
              M
            </span>
          </article>

          {/* VISIÓN */}

          <article
            className="reveal purpose-card purpose-card--vision"
            style={{ '--reveal-delay': '130ms' }}
          >
            <div className="purpose-card__top">
              <span className="purpose-card__index">
                02 / 02
              </span>

              <span className="purpose-card__pill purpose-card__pill--blue">
                <ArrowIcon />
                Horizonte 2030
              </span>
            </div>

            <h3>Visión</h3>

            <blockquote className="purpose-card__text">
              <p>
                Para 2030, ampliar el catálogo de productos y
                servicios, atraer más clientes, incrementar el
                personal técnico y comercial y expandirnos con
                nuevas sucursales a nivel nacional e internacional,
                para mejorar la experiencia de nuestros usuarios.
              </p>
            </blockquote>

            <div className="purpose-card__footer">
              <span className="purpose-card__icon">
                <CompassIcon />
              </span>

              <span>
                <strong>Hacia dónde vamos</strong>
                Crecer sin perder el cuidado que nos trajo hasta aquí.
              </span>
            </div>

            <span
              className="purpose-card__watermark"
              aria-hidden="true"
            >
              2030
            </span>
          </article>
        </div>
      </div>
    </section>
  )
}

function CheckIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="icon"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.2 2.7 2.7 5.5-5.8" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg
      width="13"
      height="13"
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

function TargetIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="icon"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle
        cx="12"
        cy="12"
        r="1"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}

function CompassIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="icon"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </svg>
  )
}

export default MissionVision