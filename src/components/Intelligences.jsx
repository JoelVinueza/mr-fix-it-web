const intelligences = [
  {
    name: 'Interpersonal',
    radarName: 'Interpersonal',
    value: 92,
    description:
      'Escuchar, coordinar y construir confianza con clientes y compañeros.',
    icon: PeopleIcon,
  },
  {
    name: 'Intrapersonal',
    radarName: 'Intrapersonal',
    value: 88,
    description:
      'Autoconocimiento y regulación emocional para decidir con calma.',
    icon: CompassIcon,
  },
  {
    name: 'Visual-espacial',
    radarName: 'Visual',
    value: 84,
    description:
      'Leer el detalle, imaginar soluciones y trabajar con precisión.',
    icon: LayersIcon,
  },
  {
    name: 'Corporal-kinestésica',
    radarName: 'Kinestésica',
    value: 80,
    description:
      'Destreza manual fina para reparaciones y microsoldadura.',
    icon: HandIcon,
  },
  {
    name: 'Verbal-lingüística',
    radarName: 'Verbal',
    value: 86,
    description:
      'Explicar lo técnico de forma clara, cercana y sin tecnicismos.',
    icon: QuoteIcon,
  },
]

function Intelligences() {
  const average = Math.round(
    intelligences.reduce(
      (total, intelligence) => total + intelligence.value,
      0,
    ) / intelligences.length,
  )

  return (
    <section
      className="section intel"
      id="inteligencias"
      aria-labelledby="intel-title"
    >
      <div className="container">
        <div className="section-heading section-heading--left section-heading--dark">
          <p
            className="reveal eyebrow"
            style={{ '--reveal-delay': '20ms' }}
          >
            <span className="eyebrow__dot" aria-hidden="true" />
            Inteligencias clave del equipo
          </p>

          <h2
            className="reveal section-title"
            id="intel-title"
            style={{ '--reveal-delay': '80ms' }}
          >
            No solo reparamos.
            <br />
            También sabemos cómo.
          </h2>

          <p
            className="reveal section-copy"
            style={{ '--reveal-delay': '140ms' }}
          >
            Un buen taller necesita manos precisas, mirada atenta
            y palabras claras. Estas son las inteligencias que más
            se mueven en nuestro equipo.
          </p>
        </div>

        <div className="intel__layout">
          <div
            className="reveal intel__visual"
            style={{ '--reveal-delay': '80ms' }}
          >
            <Radar average={average} />
          </div>

          <div className="intel__list">
            {intelligences.map((intelligence, index) => {
              const IntelligenceIcon = intelligence.icon

              return (
                <article
                  className="reveal intel-item"
                  key={intelligence.name}
                  style={{
                    '--reveal-delay': `${index * 70}ms`,
                  }}
                >
                  <div className="intel-item__head">
                    <span className="intel-item__icon">
                      <IntelligenceIcon />
                    </span>

                    <h3>{intelligence.name}</h3>

                    <span className="intel-item__value">
                      {intelligence.value}%
                    </span>
                  </div>

                  <p>{intelligence.description}</p>

                  <div
                    className="intel-item__bar"
                    aria-hidden="true"
                  >
                    <span
                      style={{
                        '--value': `${intelligence.value}%`,
                      }}
                    />
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        <div
          className="reveal intel__note"
          style={{ '--reveal-delay': '120ms' }}
        >
          <SparkleIcon />

          <p>
            La inteligencia del equipo no es la suma de los títulos.
            Es la forma en que se combinan para resolver lo que llega
            al taller.
          </p>
        </div>
      </div>
    </section>
  )
}

function Radar({ average }) {
  return (
    <div className="intel-radar">
      <svg
        viewBox="0 0 420 420"
        role="img"
        aria-label="Mapa radial de las inteligencias del equipo"
      >
        <defs>
          <radialGradient
            id="intelFill"
            cx="50%"
            cy="50%"
            r="65%"
          >
            <stop
              offset="0%"
              stopColor="#0A84FF"
              stopOpacity="0.36"
            />
            <stop
              offset="100%"
              stopColor="#0A84FF"
              stopOpacity="0.06"
            />
          </radialGradient>

          <linearGradient
            id="intelStroke"
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#0A84FF" />
            <stop offset="65%" stopColor="#E5202E" />
            <stop offset="100%" stopColor="#0A84FF" />
          </linearGradient>
        </defs>

        <polygon
          className="intel-radar__grid"
          points="210,185 233.8,202.3 224.7,230.2 195.3,230.2 186.2,202.3"
        />

        <polygon
          className="intel-radar__grid"
          points="210,160 257.6,194.5 239.4,250.5 180.6,250.5 162.4,194.5"
        />

        <polygon
          className="intel-radar__grid"
          points="210,135 281.3,186.8 254.1,270.7 165.9,270.7 138.7,186.8"
        />

        <polygon
          className="intel-radar__grid"
          points="210,110 305.1,179.1 268.8,290.9 151.2,290.9 114.9,179.1"
        />

        <line
          className="intel-radar__axis"
          x1="210"
          y1="210"
          x2="210"
          y2="110"
        />

        <line
          className="intel-radar__axis"
          x1="210"
          y1="210"
          x2="305.1057"
          y2="179.0983"
        />

        <line
          className="intel-radar__axis"
          x1="210"
          y1="210"
          x2="268.7785"
          y2="290.9017"
        />

        <line
          className="intel-radar__axis"
          x1="210"
          y1="210"
          x2="151.2215"
          y2="290.9017"
        />

        <line
          className="intel-radar__axis"
          x1="210"
          y1="210"
          x2="114.8943"
          y2="179.0983"
        />

        <polygon
          className="intel-radar__shape"
          points="210,118 293.693,182.807 259.374,277.957 162.977,274.721 128.209,183.425"
          fill="url(#intelFill)"
          stroke="url(#intelStroke)"
        />

        <RadarDot x="210" y="118" index={0} />
        <RadarDot x="293.693" y="182.807" index={1} />
        <RadarDot x="259.374" y="277.957" index={2} />
        <RadarDot x="162.977" y="274.721" index={3} />
        <RadarDot x="128.209" y="183.425" index={4} />

        <RadarLabel
          x="210"
          y="84"
          anchor="middle"
          name="Interpersonal"
          value="92%"
        />

        <RadarLabel
          x="329.833"
          y="171.064"
          anchor="start"
          name="Intrapersonal"
          value="88%"
        />

        <RadarLabel
          x="284.061"
          y="311.936"
          anchor="start"
          name="Visual"
          value="84%"
        />

        <RadarLabel
          x="135.939"
          y="311.936"
          anchor="end"
          name="Kinestésica"
          value="80%"
        />

        <RadarLabel
          x="90.167"
          y="171.064"
          anchor="end"
          name="Verbal"
          value="86%"
        />
      </svg>

      <div className="intel-radar__caption">
        <span
          className="intel-radar__caption-dot"
          aria-hidden="true"
        />
        Promedio del equipo · {average}%
      </div>
    </div>
  )
}

function RadarDot({ x, y, index }) {
  return (
    <circle
      className="intel-radar__dot"
      cx={x}
      cy={y}
      r="4"
      style={{ '--dot-index': index }}
    />
  )
}

function RadarLabel({
  x,
  y,
  anchor,
  name,
  value,
}) {
  return (
    <text
      className="intel-radar__label"
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="middle"
    >
      <tspan x={x} dy="-3">
        {name}
      </tspan>

      <tspan
        x={x}
        dy="15"
        className="intel-radar__value"
      >
        {value}
      </tspan>
    </text>
  )
}

function BaseIcon({ children, size = 20 }) {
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

function PeopleIcon() {
  return (
    <BaseIcon>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 20v-1.5A5.5 5.5 0 0 1 9 13h1a5.5 5.5 0 0 1 5.5 5.5V20" />
      <path d="M16 5.2a3.2 3.2 0 0 1 0 6M17 13.4a5.5 5.5 0 0 1 3.5 5.1V20" />
    </BaseIcon>
  )
}

function CompassIcon() {
  return (
    <BaseIcon>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </BaseIcon>
  )
}

function LayersIcon() {
  return (
    <BaseIcon>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </BaseIcon>
  )
}

function HandIcon() {
  return (
    <BaseIcon>
      <path d="M7.2 12V5.5a1.7 1.7 0 0 1 3.4 0V11M10.6 10.8V4.2a1.7 1.7 0 0 1 3.4 0v6.6M14 10.9V5.6a1.7 1.7 0 1 1 3.4 0V13" />
      <path d="M17.4 10.2a1.7 1.7 0 0 1 3.4 0v3.1c0 4.3-2.8 7.7-7 7.7h-.8a6.2 6.2 0 0 1-4.4-1.8L5 15.6a1.8 1.8 0 0 1 2.5-2.6l2 1.9" />
    </BaseIcon>
  )
}

function QuoteIcon() {
  return (
    <BaseIcon>
      <path d="M9.5 6.5H5.7A1.7 1.7 0 0 0 4 8.2v4.1A1.7 1.7 0 0 0 5.7 14h2.1a1.7 1.7 0 0 1 1.7 1.7v.6A2.2 2.2 0 0 1 7.3 18.5" />
      <path d="M19.5 6.5h-3.8A1.7 1.7 0 0 0 14 8.2v4.1a1.7 1.7 0 0 0 1.7 1.7h2.1a1.7 1.7 0 0 1 1.7 1.7v.6a2.2 2.2 0 0 1-2.2 2.2" />
    </BaseIcon>
  )
}

function SparkleIcon() {
  return (
    <BaseIcon size={18}>
      <path d="m12 3 1.5 4.4L18 9l-4.5 1.6L12 15l-1.5-4.4L6 9l4.5-1.6L12 3Z" />
      <path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z" />
    </BaseIcon>
  )
}

export default Intelligences