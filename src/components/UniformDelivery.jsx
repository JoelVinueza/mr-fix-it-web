import { useState } from 'react'

function UniformDelivery() {
  const [open, setOpen] = useState(false)

  const base = import.meta.env.BASE_URL

  const pdfUrl =
    `${base}docs/FORMATO-ENTREGA-DOTACION.pdf`

  return (
    <section
      className="section induction"
      id="entrega-dotacion"
      aria-labelledby="uniform-delivery-title"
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

              Gestión Humana · Dotación
            </p>

            <h2
              className="reveal section-title"
              id="uniform-delivery-title"
              style={{
                '--reveal-delay': '80ms',
              }}
            >
              Formato de entrega
              <br />
              de dotación.
            </h2>

            <p
              className="reveal section-copy"
              style={{
                '--reveal-delay': '140ms',
              }}
            >
              Consulta y descarga el formato utilizado
              para registrar la entrega de dotación
              al personal de Mr. Fix-it.

              Este documento permite dejar constancia
              de los elementos entregados y facilitar
              su correspondiente registro.
            </p>
          </div>

          {/* ===================================
              DESCARGAR FORMATO
              =================================== */}

          <div className="induction__actions">

            <div className="induction__meta">
              <span>
                <DocumentIcon />
                Formato institucional
              </span>

              <span>
                <ShieldIcon />
                Gestión Humana
              </span>
            </div>

            <a
              className="btn btn--primary btn--lg"
              href={pdfUrl}
              download="Formato-Entrega-Dotacion-Mr-Fix-it.pdf"
            >
              <DownloadIcon />
              Descargar formato
            </a>
          </div>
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
                  Formato de Entrega de Dotación
                </strong>

                <small>
                  Documento institucional · PDF
                </small>
              </span>
            </div>

            {/* BOTÓN DESPLEGABLE */}

            <div className="induction__module-actions">

              <button
                className="induction__document-toggle"
                type="button"
                aria-expanded={open}
                aria-controls="uniform-delivery-document"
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
            id="uniform-delivery-document"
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
                      Formato de Entrega de Dotación
                    </p>

                    <small>
                      Consulta el documento completo
                      o descárgalo para su diligenciamiento.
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
                      download="Formato-Entrega-Dotacion-Mr-Fix-it.pdf"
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
                    src={`${pdfUrl}#view=FitH`}
                    title="Formato de Entrega de Dotación de Mr. Fix-it"
                    loading="lazy"
                  />
                </div>

                {/* =================================
                    PIE DEL VISOR
                    ================================= */}

                <div className="induction__reader-foot">

                  <p>
                    <ShieldIcon />

                    Documento de consulta y registro
                    correspondiente a la entrega
                    de dotación del personal.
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

export default UniformDelivery