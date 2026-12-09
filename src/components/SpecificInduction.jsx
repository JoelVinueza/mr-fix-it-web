import { useState } from 'react'

function SpecificInduction() {
  const [open, setOpen] = useState(false)

  const base = import.meta.env.BASE_URL

  // Cambia estos nombres cuando tengas el documento definitivo.
  const pdfUrl = `${base}docs/INDUCCION-ESPECIFICA.pdf`

  return (
    <section
      className="section induction"
      id="induccion-especifica"
      aria-labelledby="specific-induction-title"
    >
      <div className="induction__aura" aria-hidden="true" />

      <div className="container">

        {/* ENCABEZADO */}

        <div className="induction__top">
          <div className="section-heading section-heading--left section-heading--dark">

            <p className="reveal eyebrow">
              <span
                className="eyebrow__dot"
                aria-hidden="true"
              />
              Formación · Inducción al cargo
            </p>

            <h2
              className="reveal section-title"
              id="specific-induction-title"
            >
              Inducción
              <br />
              específica.
            </h2>

            <p className="reveal section-copy">
              Conoce las responsabilidades, procedimientos,
              herramientas y lineamientos específicos del cargo
              dentro de Mr. Fix-it.
            </p>
          </div>

          {/* DESCARGA */}

          <div className="induction__actions">
            <div className="induction__meta">
              <span>
                <DocumentIcon />
                Documento de formación
              </span>

              <span>
                Inducción al cargo
              </span>
            </div>

            <a
              className="btn btn--primary btn--lg"
              href={pdfUrl}
              download="Induccion-especifica-Mr-Fix-it.pdf"
            >
              <DownloadIcon />
              Descargar inducción
            </a>
          </div>
        </div>

        {/* VISOR DESPLEGABLE */}

        <div className="reveal induction__reader">

          <div className="induction__module-bar">

            <div className="induction__reader-title">
              <span
                className="induction__status-dot"
                aria-hidden="true"
              />

              <span>
                <strong>
                  Documento de inducción específica
                </strong>

                <small>
                  Manual de formación del cargo
                </small>
              </span>
            </div>

            <div className="induction__module-actions">

              <button
                className="induction__document-toggle"
                type="button"
                aria-expanded={open}
                aria-controls="specific-induction-document"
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

          {/* DOCUMENTO */}

          <div
            id="specific-induction-document"
            className={`induction__collapse ${
              open ? 'is-open' : ''
            }`}
          >
            {open && (
              <div className="induction__collapse-inner">

                <div className="induction__document-actions">
                  <div>
                    <p>
                      Documento de inducción específica
                    </p>

                    <small>
                      Consulta el material completo de formación
                      correspondiente al cargo.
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

                {/* PDF */}

                <div className="induction__frame">
                  <iframe
                    src={`${pdfUrl}#view=FitH`}
                    title="Documento de inducción específica de Mr. Fix-it"
                    loading="lazy"
                  />
                </div>

                <div className="induction__reader-foot">
                  <p>
                    <ShieldIcon />
                    Documento de consulta para el proceso
                    de inducción específica.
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

function DocumentIcon() {
  return (
    <Icon>
      <rect x="5" y="4" width="14" height="17" rx="2" />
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

function ExternalIcon() {
  return (
    <Icon size={15}>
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
          transition: 'transform 240ms ease',
        }}
      />
    </Icon>
  )
}

export default SpecificInduction