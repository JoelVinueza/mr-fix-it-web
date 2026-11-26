function Induction() {
  // Vite usa "/" en desarrollo y "/mr-fix-it/"
  // cuando hacemos el build para GitHub Pages.
  const base = import.meta.env.BASE_URL

  const pdfUrl =
    `${base}docs/INDUCCION-1.pdf`

  const docxUrl =
    `${base}docs/INDUCCION-1.docx`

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

        {/* ======================================
            TOP
            ====================================== */}

        <div className="induction__top">

          {/* HEADING */}

          <div className="section-heading section-heading--left section-heading--dark">
            <p
              className="reveal eyebrow"
              style={{
                '--reveal-delay':
                  '20ms',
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
                '--reveal-delay':
                  '80ms',
              }}
            >
              Inducción
              <br />
              Mr. Fix-it.
            </h2>

            <p
              className="reveal section-copy"
              style={{
                '--reveal-delay':
                  '140ms',
              }}
            >
              Lee el documento completo
              directamente en la página:
              historia, cultura, seguridad
              y salud en el trabajo,
              políticas, recorrido por la
              empresa e inducción al cargo.
            </p>
          </div>

          {/* ACTIONS */}

          <div className="induction__actions">
            <div className="induction__meta">
              <span>
                <BookIcon />
                16 páginas
              </span>

              <span>
                <DocumentIcon />
                DOCX + PDF
              </span>
            </div>

            <a
              className="btn btn--primary btn--lg"
              href={docxUrl}
              download="Manual-de-induccion-Mr-Fix-it.docx"
            >
              <DownloadIcon />

              Descargar inducción
            </a>
          </div>
        </div>

        {/* ======================================
            DOCUMENT READER
            ====================================== */}

        <div
          className="reveal induction__reader"
          style={{
            '--reveal-delay':
              '70ms',
          }}
        >

          {/* TOP BAR */}

          <div className="induction__reader-bar">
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
                  INDUCCION-1.docx ·
                  16 páginas
                </small>
              </span>
            </div>

            <div className="induction__reader-actions">

              {/* PDF */}

              <a
                href={pdfUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                <ExternalIcon />

                Abrir PDF

                <span className="visually-hidden">
                  (se abre en una pestaña nueva)
                </span>
              </a>

              {/* DOCX */}

              <a
                href={docxUrl}
                download="Manual-de-induccion-Mr-Fix-it.docx"
              >
                <DownloadSmallIcon />

                DOCX
              </a>
            </div>
          </div>

          {/* ====================================
              PDF FRAME
              ==================================== */}

          <div className="induction__frame">
            <iframe
              src={`${pdfUrl}#view=FitH`}
              title="Documento de inducción de Mr. Fix-it, 16 páginas"
              loading="lazy"
            />
          </div>

          {/* ====================================
              READER FOOT
              ==================================== */}

          <div className="induction__reader-foot">
            <p>
              <ShieldIcon />

              El documento completo se
              muestra sin resúmenes. Si la
              vista integrada no carga en tu
              navegador, abre el PDF o
              descarga el archivo original.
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
  strokeWidth = 1.8,
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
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

// ============================================================
// BOOK
// ============================================================

function BookIcon() {
  return (
    <Icon>
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5v-17Z" />

      <path d="M4 19a2.5 2.5 0 0 1 2.5-2H20M8 6h8M8 9h5" />
    </Icon>
  )
}

// ============================================================
// DOCUMENT
// ============================================================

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

// ============================================================
// DOWNLOAD
// ============================================================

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

// ============================================================
// EXTERNAL LINK
// ============================================================

function ExternalIcon() {
  return (
    <Icon size={15}>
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

// ============================================================
// SHIELD
// ============================================================

function ShieldIcon() {
  return (
    <Icon size={15}>
      <path d="M12 3 4.8 5.7v5.5c0 4.4 2.9 8.2 7.2 9.5 4.3-1.3 7.2-5.1 7.2-9.5V5.7L12 3Z" />

      <path d="m8.7 12 2.2 2.2 4.5-4.7" />
    </Icon>
  )
}

export default Induction