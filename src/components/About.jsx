import Logo from './Logo.jsx'

const timeline = [
  {
    kicker: '01 · Los días difíciles',
    title: 'Un sueño que empezó lejos del taller.',
    text: 'El fundador trabajaba como domiciliario en una pollería. La pandemia puso sobre la mesa una certeza incómoda: necesitaba un cambio, y estaba dispuesto a construirlo.',
  },
  {
    kicker: '02 · La decisión',
    title: 'Ahorrar, estudiar y empezar de nuevo.',
    text: 'Con disciplina ahorró lo necesario y estudió una tecnología en reparación de celulares. Cada clase era una apuesta por un futuro distinto.',
  },
  {
    kicker: '03 · El encuentro',
    title: 'Un socio que creyó en el proyecto.',
    text: 'Al graduarse encontró a alguien que vio lo mismo que él: una oportunidad para hacer las cosas bien. Juntos decidieron convertir el conocimiento en empresa.',
  },
  {
    kicker: '04 · Nace Mr. Fix-it',
    title: 'Del pequeño taller a un lugar de confianza.',
    text: 'Después de la pandemia dieron vida a Mr. Fix-it. Lo que comenzó como un taller pequeño hoy es un espacio donde la confianza, la calidad y la dedicación sostienen cada reparación.',
  },
  {
    kicker: '05 · Hoy',
    title: 'Soluciones reales, sin olvidar el origen.',
    text: 'Nuestro propósito es ofrecer soluciones reales y accesibles, recordando siempre de dónde venimos y hacia dónde queremos llegar.',
  },
]

const objectives = [
  'Impulsar las ventas y los servicios técnicos con nuevos catálogos.',
  'Implementar procesos de reclutamiento y selección de personal calificado.',
  'Expandirnos con nuevas sucursales y una operación más cercana.',
]

function About() {
  return (
    <section
      className="section about"
      id="nosotros"
      aria-labelledby="about-title"
    >
      <div className="container">
        <div className="section-heading section-heading--left section-heading--dark">
          <p
            className="reveal eyebrow"
            style={{ '--reveal-delay': '20ms' }}
          >
            <span className="eyebrow__dot" aria-hidden="true" />
            Nosotros · Nuestra historia
          </p>

          <h2
            className="reveal section-title"
            id="about-title"
            style={{ '--reveal-delay': '80ms' }}
          >
            Un sueño construido
            <br />
            en tiempos difíciles.
          </h2>

          <p
            className="reveal section-copy"
            style={{ '--reveal-delay': '140ms' }}
          >
            No nacimos de una franquicia ni de un plan perfecto. Nacimos de
            una decisión valiente, de un socio que creyó y de un taller que
            aprendió a ganarse la confianza.
          </p>
        </div>

        <div className="about__story">
          <div
            className="about__timeline"
            aria-label="Línea de tiempo de Mr. Fix-it"
          >
            <span
              className="about__timeline-line"
              aria-hidden="true"
            />

            {timeline.map((item, index) => (
              <article
                className="reveal timeline-item"
                key={item.kicker}
                style={{
                  '--reveal-delay': `${index * 80}ms`,
                }}
              >
                <span
                  className="timeline-item__dot"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="timeline-item__body">
                  <p className="timeline-item__kicker">
                    {item.kicker}
                  </p>

                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>

          <aside
            className="reveal about__manifesto"
            style={{ '--reveal-delay': '140ms' }}
          >
            <div className="about__manifesto-top">
              <span className="about__manifesto-mark">
                <LogoMark />
              </span>

              <span className="about__manifesto-pill">
                Hecho en Medellín
              </span>
            </div>

            <blockquote>
              “La confianza no se promete:
              <br />
              se repara, pieza por pieza.”
            </blockquote>

            <div className="about__manifesto-bottom">
              <span className="about__manifesto-signature">
                Mr. Fix-it
              </span>

              <span className="about__manifesto-meta">
                Servicio técnico
                <br />
                desde el corazón del taller
              </span>
            </div>

            <div
              className="about__manifesto-glow"
              aria-hidden="true"
            />
          </aside>
        </div>

        <div
          className="about__purpose"
          aria-label="Objetivo general y objetivos específicos"
        >
          <article
            className="reveal bento bento--objective"
            style={{ '--reveal-delay': '40ms' }}
          >
            <div className="bento__icon">
              <CompassIcon />
            </div>

            <p className="bento__label">
              Objetivo general
            </p>

            <h3>
              Soluciones seguras, eficientes y sostenibles.
            </h3>

            <p>
              Brindar servicios integrales de diagnóstico, mantenimiento y
              reparación de celulares y equipos tecnológicos, garantizando
              calidad, eficiencia y confianza, para prolongar la vida útil de
              los dispositivos con soluciones técnicas seguras, innovadoras y
              sostenibles.
            </p>
          </article>

          <article
            className="reveal bento bento--specific"
            style={{ '--reveal-delay': '120ms' }}
          >
            <p className="bento__label">
              Objetivos específicos
            </p>

            <ul className="bento__list">
              {objectives.map((objective, index) => (
                <li key={objective}>
                  <span>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {objective}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}

function LogoMark() {
  return (
    <svg
      className="logo__mark"
      viewBox="0 0 98 64"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="currentColor">
        <rect x="1.5" y="2" width="28" height="56" rx="6" />

        <rect
          className="logo__screen"
          x="5.4"
          y="8.4"
          width="20.2"
          height="37.4"
          rx="2.4"
        />

        <rect
          className="logo__screen"
          x="10.3"
          y="4.6"
          width="10.4"
          height="1.6"
          rx="0.8"
        />

        <circle
          className="logo__screen"
          cx="15.5"
          cy="52"
          r="2.1"
        />

        <g transform="rotate(68 50 39)">
          <rect
            className="logo__outline"
            x="36.5"
            y="14.8"
            width="27"
            height="49"
            rx="5.6"
          />

          <rect
            className="logo__screen"
            x="40.2"
            y="21.6"
            width="19.6"
            height="34"
            rx="2.3"
          />

          <rect
            className="logo__screen"
            x="45.9"
            y="17.9"
            width="8.2"
            height="1.5"
            rx="0.75"
          />

          <circle
            className="logo__screen"
            cx="50"
            cy="58.9"
            r="2"
          />
        </g>

        <g transform="translate(72 2) rotate(-20)">
          <path d="M-1.8 0H1.8L2.4 7H-2.4Z" />
          <rect x="-1.7" y="6" width="3.4" height="19" rx="1" />
          <rect x="-3.4" y="23.4" width="6.8" height="3.8" rx="1.4" />
          <rect x="-5.6" y="26.2" width="11.2" height="22.5" rx="5.6" />

          <rect
            className="logo__screen"
            x="-1.15"
            y="32.2"
            width="2.3"
            height="9.5"
            rx="1.15"
          />
        </g>
      </g>
    </svg>
  )
}

function CompassIcon() {
  return (
    <svg
      width="22"
      height="22"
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

export default About