import { useState } from 'react'

function FormationPlan() {
  const [open, setOpen] = useState(false)

  const base = import.meta.env.BASE_URL

  const pdfUrl =
    `${base}docs/PLAN-INTEGRAL-FORMACION.pdf`

  const canvaUrl =
    'https://canva.link/fgjv21odmcaeyrp'

  return (
    <section
      className="section induction"
      id="plan-formacion"
      aria-labelledby="formation-title"
    >
      <div
        className="induction__aura"
        aria-hidden="true"
      />

      <div className="container">

        {/* ENCABEZADO */}

        <div className="induction__top">
          <div className="section-heading section-heading--left section-heading--dark">

            <p className="reveal eyebrow">
              <span
                className="eyebrow__dot"
                aria-hidden="true"
              />
              Formación · Desarrollo del equipo
            </p>

            <h2
              className="reveal section-title"
              id="formation-title"
            >
              Plan Integral
              <br />
              de Formación.
            </h2>

            <p className="reveal section-copy">
              Consulta el material del Plan Integral de Formación
              de Mr. Fix-it. Accede a la presentación institucional
              y revisa el documento completo de formación.
            </p>
          </div>

          {/* ACCESO A CANVA */}

          <div className="induction__actions">
            <div className="induction__meta">
              <span>
                <PresentationIcon />
                Presentación
              </span>

              <span>
                <DocumentIcon />
                Documento PDF
              </span>
            </div>

            <a
              className="btn btn--primary btn--lg"
              href={canvaUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalIcon />
              Ver presentación en Canva
            </a>
          </div>
        </div>

        {/* ============================================
    FORMATION PLAN - IMAGE BANNER
    ============================================ */}

<div
  className="reveal formation-plan__banner"
  style={{ '--reveal-delay': '160ms' }}
>
  <img
    src={`${import.meta.env.BASE_URL}images/formacion.webp`}
    alt="Ilustración de una capacitación práctica sobre reparación de dispositivos móviles"
    width="1536"
    height="342"
    loading="lazy"
    decoding="async"
  />
</div>

        {/* MÓDULO DESPLEGABLE */}

        <div className="reveal induction__reader">

          <div className="induction__module-bar">

            <div className="induction__reader-title">
              <span
                className="induction__status-dot"
                aria-hidden="true"
              />

              <span>
                <strong>
                  Documento del Plan Integral de Formación
                </strong>

                <small>
                  Material de consulta · PDF
                </small>
              </span>
            </div>

            <div className="induction__module-actions">

              {/* DESCARGAR */}

              <a
                className="induction__evaluation-link"
                href={pdfUrl}
                download="Plan-Integral-de-Formacion.pdf"
              >
                <DownloadIcon />
                <span>Descargar documento</span>
              </a>

              <span
                className="induction__module-divider"
                aria-hidden="true"
              />

              {/* TOGGLE */}

              <button
                className="induction__document-toggle"
                type="button"
                aria-expanded={open}
                aria-controls="formation-document"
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

          {/* CONTENIDO DESPLEGABLE */}

          <div
            id="formation-document"
            className={`induction__collapse ${
              open ? 'is-open' : ''
            }`}
          >
            {open && (
              <div className="induction__collapse-inner">

                <div className="induction__document-actions">
                  <div>
                    <p>
                      Plan Integral de Formación
                    </p>

                    <small>
                      Consulta el documento completo
                      directamente en la página.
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
                  </div>
                </div>

                {/* VISOR PDF */}

                <div className="induction__frame">
                  <iframe
                    src={`${pdfUrl}#view=FitH`}
                    title="Plan Integral de Formación de Mr. Fix-it"
                    loading="lazy"
                  />
                </div>

                {/* PIE DEL VISOR */}

                <div className="induction__reader-foot">
                  <p>
                    <ShieldIcon />
                    Documento de consulta para el
                    proceso de formación.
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

// ICONOS

function Icon({ children, size = 16 }) {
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

function PresentationIcon() {
  return (
    <Icon>
      <rect x="3" y="3" width="18" height="13" rx="2" />
      <path d="M12 16v5M8 21h8M7 8h10M7 11h6" />
    </Icon>
  )
}

function DocumentIcon() {
  return (
    <Icon>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 9h6M9 13h6M9 17h4" />
    </Icon>
  )
}

function DownloadIcon() {
  return (
    <Icon>
      <path d="M12 3v12M7 10l5 5 5-5M4 20h16" />
    </Icon>
  )
}

function ExternalIcon() {
  return (
    <Icon>
      <path d="M7 17 17 7M8 7h9v9" />
    </Icon>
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

export default FormationPlan