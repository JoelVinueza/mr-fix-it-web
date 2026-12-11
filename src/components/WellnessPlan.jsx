import { useState } from 'react'

function WellnessPlan() {
  const [open, setOpen] = useState(false)

  const base = import.meta.env.BASE_URL

  const pdfUrl =
    `${base}docs/PLAN-INTEGRAL-BIENESTAR.pdf`

  return (
    <section
      className="section induction"
      id="plan-bienestar"
      aria-labelledby="wellness-plan-title"
    >
      <div
        className="induction__aura"
        aria-hidden="true"
      />

      <div className="container">

        {/* =====================================
            ENCABEZADO
            ===================================== */}

        <div className="induction__top">

          <div className="section-heading section-heading--left section-heading--dark">

            <p
              className="reveal eyebrow"
              style={{
                '--reveal-delay': '20ms',
              }}
            >
              <span
                className="eyebrow__dot"
                aria-hidden="true"
              />

              Gestión Humana · Bienestar laboral
            </p>

            <h2
              className="reveal section-title"
              id="wellness-plan-title"
              style={{
                '--reveal-delay': '80ms',
              }}
            >
              Plan Integral
              <br />
              de Bienestar.
            </h2>

            <p
              className="reveal section-copy"
              style={{
                '--reveal-delay': '140ms',
              }}
            >
              Conoce el Plan Integral de Bienestar de
              Mr. Fix-it, orientado a promover un ambiente
              laboral saludable, fortalecer las relaciones
              del equipo y fomentar el bienestar de
              nuestros colaboradores.
            </p>
          </div>

          {/* ===================================
              DESCARGAR DOCUMENTO
              =================================== */}

          <div className="induction__actions">

            <div className="induction__meta">
              <span>
                <HeartIcon />
                Bienestar laboral
              </span>

              <span>
                <DocumentIcon />
                Documento PDF
              </span>
            </div>

            <a
              className="btn btn--primary btn--lg"
              href={pdfUrl}
              download="Plan-Integral-Bienestar-Mr-Fix-it.pdf"
            >
              <DownloadIcon />
              Descargar documento
            </a>
          </div>
        </div>
        {/* ============================================
    WELLNESS PLAN - IMAGE BANNER
    ============================================ */}

<div
  className="reveal wellness-plan__banner"
  style={{ '--reveal-delay': '160ms' }}
>
  <img
    src={`${import.meta.env.BASE_URL}images/plan-bienestar-banner.webp`}
    alt="Actividad grupal de estiramiento durante una pausa de bienestar laboral"
    width="1536"
    height="480"
    loading="lazy"
    decoding="async"
  />
</div>
        

        {/* =====================================
            MÓDULO DEL DOCUMENTO
            ===================================== */}

        <div
          className="reveal induction__reader"
          style={{
            '--reveal-delay': '70ms',
          }}
        >

          {/* BARRA SUPERIOR */}

          <div className="induction__module-bar">

            <div className="induction__reader-title">

              <span
                className="induction__status-dot"
                aria-hidden="true"
              />

              <span>
                <strong>
                  Plan Integral de Bienestar
                </strong>

                <small>
                  Gestión Humana · Documento institucional
                </small>
              </span>
            </div>

            {/* BOTÓN DESPLEGABLE */}

            <div className="induction__module-actions">

              <button
                className="induction__document-toggle"
                type="button"
                aria-expanded={open}
                aria-controls="wellness-plan-document"
                onClick={() =>
                  setOpen(current => !current)
                }
              >
                <span>
                  {open
                    ? 'Ocultar documento'
                    : 'Ver documento'}
                </span>

                <ChevronIcon open={open} />
              </button>
            </div>
          </div>

          {/* ===================================
              DOCUMENTO DESPLEGABLE
              =================================== */}

          <div
            id="wellness-plan-document"
            className={`induction__collapse ${
              open ? 'is-open' : ''
            }`}
          >
            {open && (
              <div className="induction__collapse-inner">

                {/* ACCIONES */}

                <div className="induction__document-actions">

                  <div>
                    <p>
                      Plan Integral de Bienestar
                    </p>

                    <small>
                      Consulta el documento completo
                      o descárgalo para su revisión.
                    </small>
                  </div>

                  <div className="induction__reader-actions">

                    <a
                      href={pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalIcon />
                      Abrir PDF
                    </a>

                    <a
                      href={pdfUrl}
                      download="Plan-Integral-Bienestar-Mr-Fix-it.pdf"
                    >
                      <DownloadIcon />
                      Descargar
                    </a>
                  </div>
                </div>

                {/* =================================
                    VISOR PDF
                    ================================= */}

                <div className="induction__frame">
                  <iframe
                    src={`${pdfUrl}?v=2#view=FitH`}
                    title="Plan Integral de Bienestar de Mr. Fix-it"
                    loading="lazy"
                  />
                </div>

                {/* =================================
                    PIE DEL VISOR
                    ================================= */}

                <div className="induction__reader-foot">

                  <p>
                    <ShieldIcon />

                    Documento institucional de consulta
                    correspondiente al Plan Integral de
                    Bienestar de Mr. Fix-it.
                  </p>

                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver PDF en pantalla completa
                    <ExternalIcon />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================================
// ICONOS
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

function HeartIcon() {
  return (
    <Icon>
      <path d="M20.8 8.6c0 5.1-8.8 10.1-8.8 10.1S3.2 13.7 3.2 8.6A4.6 4.6 0 0 1 12 6.1a4.6 4.6 0 0 1 8.8 2.5Z" />
    </Icon>
  )
}

function DocumentIcon() {
  return (
    <Icon>
      <rect
        x="5"
        y="4"
        width="14"
        height="17"
        rx="2"
      />

      <path d="M9 9h6M9 13h6M9 17h4" />
    </Icon>
  )
}

function DownloadIcon() {
  return (
    <Icon size={17}>
      <path d="M12 3v12M7 10l5 5 5-5M4 20h16" />
    </Icon>
  )
}

function ExternalIcon() {
  return (
    <Icon size={15}>
      <path d="M7 17 17 7M8 7h9v9" />
    </Icon>
  )
}

function ShieldIcon() {
  return (
    <Icon size={16}>
      <path d="M12 3 4.8 5.7v5.5c0 4.4 2.9 8.2 7.2 9.5 4.3-1.3 7.2-5.1 7.2-9.5V5.7L12 3Z" />

      <path d="m8.7 12 2.2 2.2 4.5-4.7" />
    </Icon>
  )
}

function ChevronIcon({ open }) {
  return (
    <Icon size={18}>
      <path
        d="m6 9 6 6 6-6"
        style={{
          transformOrigin: 'center',

          transform: open
            ? 'rotate(180deg)'
            : 'rotate(0deg)',

          transition: 'transform 240ms ease',
        }}
      />
    </Icon>
  )
}

export default WellnessPlan