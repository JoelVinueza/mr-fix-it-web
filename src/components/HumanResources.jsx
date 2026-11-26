import { useRef, useState } from 'react'
import {
  humanResourcesPrinciples,
  humanResourcesProcesses,
} from '../data/humanResources.js'

function HumanResources() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef([])

  const activeProcess = humanResourcesProcesses[activeIndex]

  function selectTab(index) {
    setActiveIndex(index)
  }

  function handleKeyDown(event, index) {
    let nextIndex = index

    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        nextIndex =
          (index + 1) % humanResourcesProcesses.length
        break

      case 'ArrowUp':
      case 'ArrowLeft':
        nextIndex =
          (index - 1 + humanResourcesProcesses.length) %
          humanResourcesProcesses.length
        break

      case 'Home':
        nextIndex = 0
        break

      case 'End':
        nextIndex = humanResourcesProcesses.length - 1
        break

      default:
        return
    }

    event.preventDefault()
    setActiveIndex(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section
      className="section hr"
      id="gestion-humana"
      aria-labelledby="hr-title"
    >
      <div className="container">
        <div className="section-heading section-heading--left section-heading--dark">
          <p
            className="reveal eyebrow"
            style={{ '--reveal-delay': '20ms' }}
          >
            <span className="eyebrow__dot" aria-hidden="true" />
            Gestión humana · El equipo detrás del taller
          </p>

          <h2
            className="reveal section-title"
            id="hr-title"
            style={{ '--reveal-delay': '80ms' }}
          >
            Cuidar a las personas
            <br />
            también es servicio técnico.
          </h2>

          <p
            className="reveal section-copy"
            style={{ '--reveal-delay': '140ms' }}
          >
            Seis procesos para que cada persona llegue, aprenda,
            crezca y se quede por las razones correctas. Sin
            discursos: con prácticas concretas.
          </p>
        </div>

        <div className="hr__layout">
          <div
            className="reveal hr__tabs-wrap"
            style={{ '--reveal-delay': '60ms' }}
          >
            <div
              className="hr__tabs"
              role="tablist"
              aria-label="Procesos de gestión humana"
              aria-orientation="vertical"
            >
              {humanResourcesProcesses.map((process, index) => {
                const active = index === activeIndex

                return (
                  <button
                    key={process.id}
                    ref={element => {
                      tabRefs.current[index] = element
                    }}
                    className={`hr-tab ${
                      active ? 'is-active' : ''
                    }`}
                    type="button"
                    role="tab"
                    id={`hr-tab-${process.id}`}
                    aria-selected={active}
                    aria-controls={`hr-panel-${process.id}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => selectTab(index)}
                    onKeyDown={event =>
                      handleKeyDown(event, index)
                    }
                  >
                    <span className="hr-tab__icon">
                      <ProcessIcon type={process.icon} />
                    </span>

                    <span className="hr-tab__label">
                      {process.label}
                    </span>

                    <span className="hr-tab__number">
                      {process.number}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="hr__principles">
              <p>Principios que se practican</p>

              <ul>
                {humanResourcesPrinciples.map(principle => (
                  <li key={principle}>{principle}</li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className="reveal hr__panel-wrap"
            style={{ '--reveal-delay': '130ms' }}
          >
            <HumanResourcesPanel
              process={activeProcess}
              index={activeIndex}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function HumanResourcesPanel({ process, index }) {
  return (
    <div
      className="hr-panel"
      role="tabpanel"
      id={`hr-panel-${process.id}`}
      aria-labelledby={`hr-tab-${process.id}`}
      tabIndex="0"
      key={process.id}
    >
      <div className="hr-panel__top">
        <span className="hr-panel__icon">
          <LargeProcessIcon type={process.icon} />
        </span>

        <div className="hr-panel__index">
          <span>{process.number}</span>
          <small>/ 06</small>
        </div>
      </div>

      <p className="hr-panel__eyebrow">
        {process.eyebrow}
      </p>

      <h3>{process.title}</h3>

      <p className="hr-panel__description">
        {process.description}
      </p>

      <ul className="hr-panel__points">
        {process.points.map((point, pointIndex) => (
          <li key={point}>
            <span>
              {String(pointIndex + 1).padStart(2, '0')}
            </span>

            <p>{point}</p>
          </li>
        ))}
      </ul>

      <div className="hr-panel__footer">
        <span className="hr-panel__owner-label">
          Responsable
        </span>

        <strong>{process.owner}</strong>
      </div>

      <div
        className="hr-panel__glow"
        aria-hidden="true"
        style={{
          '--active-process': index,
        }}
      />
    </div>
  )
}

function ProcessIcon({ type }) {
  return <IconShape type={type} size={20} />
}

function LargeProcessIcon({ type }) {
  return <IconShape type={type} size={30} />
}

function IconShape({ type, size }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: 'icon',
    'aria-hidden': true,
  }

  switch (type) {
    case 'search':
      return (
        <svg {...common}>
          <circle cx="10.8" cy="10.8" r="6.3" />
          <path d="m15.4 15.4 4.3 4.3" />
        </svg>
      )

    case 'door':
      return (
        <svg {...common}>
          <path d="M5 21V4.5L15 3v18M5 21h14M15 21h4V8.5" />
          <path d="M11.5 12.5h.01" />
        </svg>
      )

    case 'book':
      return (
        <svg {...common}>
          <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5v-17Z" />
          <path d="M4 19a2.5 2.5 0 0 1 2.5-2H20M8 6h8M8 9h5" />
        </svg>
      )

    case 'chart':
      return (
        <svg {...common}>
          <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
        </svg>
      )

    case 'gift':
      return (
        <svg {...common}>
          <path d="M4 10h16v10H4V10ZM3 7h18v3H3V7ZM12 7v13" />
          <path d="M12 7H8.4a2.2 2.2 0 1 1 0-4.4C11 2.6 12 7 12 7Zm0 0h3.6a2.2 2.2 0 1 0 0-4.4C13 2.6 12 7 12 7Z" />
        </svg>
      )

    case 'heart':
      return (
        <svg {...common}>
          <path d="M20.8 8.6c0 5.1-8.8 10.1-8.8 10.1S3.2 13.7 3.2 8.6A4.6 4.6 0 0 1 12 6.1a4.6 4.6 0 0 1 8.8 2.5Z" />
        </svg>
      )

    default:
      return null
  }
}

export default HumanResources