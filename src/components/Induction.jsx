import { useState } from 'react'

function Induction() {
  const [open, setOpen] = useState(false)

  const base = import.meta.env.BASE_URL

  const pdfUrl = `${base}docs/INDUCCION-1.pdf`
  const docxUrl = `${base}docs/INDUCCION-1.pptx`

  const evaluationUrl =
    'https://docs.google.com/forms/d/e/1FAIpQLSc6ht0-DTvuW-SgKHXDUE7dHHb3z2G3R0W9ynEsXCGndCXlZQ/viewform?usp=preview'

  return (
    <section
      className="section induction"
      id="induccion"
      aria-labelledby="induction-title"
    >
      <div
        className="induction__aura"
        aria-hidden="true"
      />

      <div className="container">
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

              Formación · Documento oficial
            </p>

            <h2
              className="reveal section-title"
              id="induction-title"
              style={{
                '--reveal-delay': '80ms',
              }}
            >
              Inducción
              <br />
              Mr. Fix-it.
            </h2>

            <p
              className="reveal section-copy"
              style={{
                '--reveal-delay': '140ms',
              }}
            >
              Historia, cultura, seguridad y salud en el
              trabajo, políticas, recorrido por la empresa e
              inducción al cargo.
            </p>
          </div>

          <div className="induction__actions">
            <div className="induction__meta">
              <span>
                <BookIcon />
                16 páginas
              </span>

              <span>
                <DocumentIcon />
                PPTX + PDF
              </span>
            </div>

            <a
              className="btn btn--primary btn--lg"
              href={docxUrl}
              download="Manual-de-induccion-Mr-Fix-it.pptx"
            >
              <DownloadIcon />
              Descargar inducción
            </a>
          </div>
        </div>

        {/* ============================================
    INDUCTION - IMAGE BANNER
    ============================================ */}

<div
  className="reveal induction__banner"
  style={{ '--reveal-delay': '160ms' }}
>
  <img
    src={`${import.meta.env.BASE_URL}images/induccion.webp`}
    alt="Ilustración de un taller tecnológico con estaciones de reparación y herramientas organizadas"
    width="1536"
    height="341"
    loading="lazy"
    decoding="async"
  />
</div>

        {/* =====================================
            DOCUMENT MODULE
            ===================================== */}

        <div
          className="reveal induction__reader"
          style={{
            '--reveal-delay': '70ms',
          }}
        >
          <div className="induction__module-bar">

            {/* DOCUMENT INFO */}

            <div className="induction__reader-title">
              <span
                className="induction__status-dot"
                aria-hidden="true"
              />

              <span>
                <strong>
                  Documento de inducción
                </strong>

                <small>
                  INDUCCION-1 · 16 páginas
                </small>
              </span>
            </div>

            {/* ACTIONS */}

            <div className="induction__module-actions">

              {/* GOOGLE FORMS */}

              <a
                className="induction__evaluation-link"
                href={evaluationUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <EvaluationIcon />

                <span>
                  Realizar evaluación
                </span>

                <ExternalIcon />

                <span className="visually-hidden">
                  (se abre en una pestaña nueva)
                </span>
              </a>

              <span
                className="induction__module-divider"
                aria-hidden="true"
              />

              {/* DOCUMENT TOGGLE */}

              <button
                className="induction__document-toggle"
                type="button"
                aria-expanded={open}
                aria-controls="induction-document"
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
              COLLAPSIBLE DOCUMENT
              =================================== */}

          <div
            id="induction-document"
            className={[
              'induction__collapse',
              open ? 'is-open' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {open && (
              <div className="induction__collapse-inner">

                {/* DOCUMENT ACTIONS */}

                <div className="induction__document-actions">
                  <div>
                    <p>
                      Consulta el documento completo directamente
                      en la página.
                    </p>

                    <small>
                      También puedes abrirlo en una pestaña nueva
                      o descargar la versión editable.
                    </small>
                  </div>

                  <div className="induction__reader-actions">
                    <a
                      href={pdfUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      <ExternalIcon />
                      Abrir PDF
                    </a>

                    <a
                      href={docxUrl}
                      download="Manual-de-induccion-Mr-Fix-it.docx"
                    >
                      <DownloadSmallIcon />
                      DOCX
                    </a>
                  </div>
                </div>

                {/* PDF */}

                <div className="induction__frame">
                  <iframe
                    src={`${pdfUrl}#view=FitH`}
                    title="Documento de inducción de Mr. Fix-it, 16 páginas"
                  />
                </div>

                {/* FOOT */}

                <div className="induction__reader-foot">
                  <p>
                    <ShieldIcon />

                    El documento completo se muestra sin
                    resúmenes. Si la vista integrada no carga
                    en tu navegador, abre el PDF o descarga el
                    archivo original.
                  </p>

                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Ver PDF en pantalla completa
                    <ExternalSmallIcon />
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

function BookIcon() {
  return (
    <Icon>
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5v-17Z" />
      <path d="M4 19a2.5 2.5 0 0 1 2.5-2H20M8 6h8M8 9h5" />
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

      <path d="M9 4.5V3h6v1.5M9 9h6M9 13h6M9 17h4" />
    </Icon>
  )
}

function DownloadIcon() {
  return (
    <Icon size={18}>
      <path d="M12 3v12M7 10l5 5 5-5M4 20h16" />
    </Icon>
  )
}

function DownloadSmallIcon() {
  return (
    <Icon size={15}>
      <path d="M12 3v12M7 10l5 5 5-5M4 20h16" />
    </Icon>
  )
}

function ExternalIcon() {
  return (
    <Icon size={14}>
      <path d="M7 17 17 7M8 7h9v9" />
    </Icon>
  )
}

function ExternalSmallIcon() {
  return (
    <Icon size={14}>
      <path d="M7 17 17 7M8 7h9v9" />
    </Icon>
  )
}

function ShieldIcon() {
  return (
    <Icon size={15}>
      <path d="M12 3 4.8 5.7v5.5c0 4.4 2.9 8.2 7.2 9.5 4.3-1.3 7.2-5.1 7.2-9.5V5.7L12 3Z" />
      <path d="m8.7 12 2.2 2.2 4.5-4.7" />
    </Icon>
  )
}

function EvaluationIcon() {
  return (
    <Icon size={15}>
      <rect
        x="5"
        y="3"
        width="14"
        height="18"
        rx="2"
      />

      <path d="M9 8h6M9 12h4" />
      <path d="m9 16 1.7 1.7 4.2-4.4" />
    </Icon>
  )
}

function ChevronIcon({ open }) {
  return (
    <Icon size={17}>
      <path
        d="m6 9 6 6 6-6"
        style={{
          transformOrigin: 'center',
          transform: open
            ? 'rotate(180deg)'
            : 'rotate(0deg)',
          transition:
            'transform 240ms ease',
        }}
      />
    </Icon>
  )
}

export default Induction