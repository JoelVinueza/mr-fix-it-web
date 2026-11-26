import useHeroInteractions from '../hooks/useHeroInteractions.js'

function Hero() {
    useHeroInteractions()
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero__noise" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__blob hero__blob--red" aria-hidden="true" />
      <div className="hero__blob hero__blob--blue" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            Servicio técnico · Medellín, Colombia
          </p>

          <h1 className="hero__title" id="hero-title">
            <span
              className="hero__title-line"
              style={{ "--line-index": 0 }}
            >
              <span>Tu celular,</span>
            </span>

            <span
              className="hero__title-line"
              style={{ "--line-index": 1 }}
            >
              <span>en buenas</span>
            </span>

            <span
              className="hero__title-line is-accent"
              style={{ "--line-index": 2 }}
            >
              <span>
                manos<span className="hero__dot">.</span>
              </span>
            </span>
          </h1>

          <p className="hero__description">
            Diagnóstico, mantenimiento y reparación de celulares con la calma
            de saber que tu equipo está en un lugar que cuida cada detalle.
          </p>

          <div className="hero__actions">
            <a
              className="magnetic btn btn--primary btn--lg"
              href="#contacto"
            >
              Agendar diagnóstico
              <ArrowRight />
            </a>

            <a
              className="magnetic btn btn--ghost btn--lg"
              href="#nosotros"
            >
              Conoce Mr. Fix-it
            </a>
          </div>

          <ul className="hero__proof" aria-label="Datos de confianza">
            <li>
              <strong>4.9/5</strong>
              <span>valoración de clientes</span>
            </li>

            <li>
              <strong>90 días</strong>
              <span>de garantía real</span>
            </li>

            <li>
              <strong>Medellín</strong>
              <span>taller especializado</span>
            </li>
          </ul>
        </div>

        <div className="hero__visual">
          <div
            className="hero__stage"
            aria-label="Vista previa del diagnóstico de un celular"
          >
            <div className="hero__orbit hero__orbit--one" aria-hidden="true" />
            <div className="hero__orbit hero__orbit--two" aria-hidden="true" />

            <div className="hero__phone-float">
              <div
                className="hero__phone-tilt"
                style={{
                  transform:
                    "perspective(1100px) rotateX(0deg) rotateY(0deg) scale(1)",
                }}
              >
                <div
                  className="phone"
                  role="img"
                  aria-label="Celular mostrando un diagnóstico técnico en curso"
                >
                  <div className="phone__frame">
                    <div className="phone__notch" aria-hidden="true" />

                    <div className="phone__screen">
                      <div className="phone__status">
                        <span>9:41</span>

                        <span
                          className="phone__status-icons"
                          aria-hidden="true"
                        >
                          <i />
                          <i />
                          <i />
                        </span>
                      </div>

                      <div className="phone__appbar">
                        <span className="phone__app-icon">M</span>

                        <span>
                          <strong>Mr. Fix-it</strong>
                          <small>iPhone 13 · Mr. Fix-it</small>
                        </span>

                        <span
                          className="phone__live-dot"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="phone__diagnosis">
                        <span className="phone__status-line">
                          <span
                            className="phone__pulse"
                            aria-hidden="true"
                          />
                          Diagnóstico en curso
                        </span>

                        <p className="phone__diagnosis-title">
                          Todo bajo control.
                        </p>

                        <p>
                          Revisamos hardware, software y batería antes de
                          intervenir.
                        </p>

                        <div className="phone__scan" aria-hidden="true">
                          <span className="phone__scan-line" />
                          <div className="phone__scan-grid" />

                          <PhoneIcon />
                        </div>

                        <div className="phone__chips">
                          <span className="phone-chip phone-chip--blue">
                            <span>Batería</span>
                            <strong>87%</strong>
                          </span>

                          <span className="phone-chip phone-chip--green">
                            <span>Pantalla</span>
                            <strong>OK</strong>
                          </span>

                          <span className="phone-chip phone-chip--red">
                            <span>Cámara</span>
                            <strong>Fallo detectado</strong>
                          </span>
                        </div>

                        <div className="phone__progress">
                          <div className="phone__progress-head">
                            <span>Analizando hardware y software</span>
                            <strong>76%</strong>
                          </div>

                          <div className="phone__progress-track">
                            <span style={{ width: "76%" }} />
                          </div>
                        </div>

                        <div className="phone__verdict">
                          <span className="phone__verdict-icon">
                            <WarningIcon />
                          </span>

                          <span>
                            <strong>Cámara: revisión requerida</strong>
                            <small>
                              Te explicaremos el diagnóstico antes de reparar.
                            </small>
                          </span>
                        </div>
                      </div>

                      <div className="phone__home" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-float-card hero-float-card--top">
              <span className="hero-float-card__icon">
                <CheckIcon />
              </span>

              <span>
                <strong>Diagnóstico claro</strong>
                <small>Sin sorpresas</small>
              </span>
            </div>

            <div className="hero-float-card hero-float-card--bottom">
              <span className="hero-float-card__icon hero-float-card__icon--red">
                <ShieldIcon />
              </span>

              <span>
                <strong>90 días de garantía</strong>
                <small>Respaldo real</small>
              </span>
            </div>
          </div>
        </div>
      </div>

      <a
        className="hero__scroll"
        href="#metricas"
        aria-label="Desliza para conocer más"
      >
        <span className="hero__scroll-line" aria-hidden="true" />
        <span>Desliza</span>
      </a>
    </section>
  )
}

function ArrowRight() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="icon"
      aria-hidden="true"
    >
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg
      width="54"
      height="54"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="icon"
      aria-hidden="true"
    >
      <rect x="7" y="2.5" width="10" height="19" rx="3" />
      <path d="M10.5 5h3M11 18.5h2" />
    </svg>
  )
}

function WarningIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="icon"
      aria-hidden="true"
    >
      <path d="M12 3 2.8 20h18.4L12 3Z" />
      <path d="M12 9v5M12 17.4h.01" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      width="18"
      height="18"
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

function ShieldIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="icon"
      aria-hidden="true"
    >
      <path d="M12 3 4.8 5.7v5.5c0 4.4 2.9 8.2 7.2 9.5 4.3-1.3 7.2-5.1 7.2-9.5V5.7L12 3Z" />
      <path d="m8.7 12 2.2 2.2 4.5-4.7" />
    </svg>
  )
}

export default Hero