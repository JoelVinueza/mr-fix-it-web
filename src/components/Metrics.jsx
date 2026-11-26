import { useEffect, useRef, useState } from 'react'

const metrics = [
  {
    value: 4800,
    suffix: '+',
    title: 'equipos recuperados',
    detail: 'Confianza construida equipo por equipo.',
  },
  {
    value: 35,
    suffix: ' min',
    title: 'diagnóstico promedio',
    detail: 'Claridad antes de intervenir.',
  },
  {
    value: 90,
    suffix: ' días',
    title: 'de garantía real',
    detail: 'Respaldo en cada reparación.',
  },
  {
    value: 98,
    suffix: '%',
    title: 'clientes satisfechos',
    detail: 'Una experiencia que se recuerda.',
  },
]

function AnimatedNumber({ value, suffix }) {
  const [current, setCurrent] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return

        const duration = 1400
        const start = performance.now()

        function animate(now) {
          const progress = Math.min((now - start) / duration, 1)

          // Easing suave.
          const eased = 1 - Math.pow(1 - progress, 3)

          setCurrent(Math.round(value * eased))

          if (progress < 1) {
            requestAnimationFrame(animate)
          }
        }

        requestAnimationFrame(animate)
        observer.disconnect()
      },
      {
        threshold: 0.35,
      },
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [value])

  return (
    <p ref={ref} className="metric__value">
      {current.toLocaleString('es-CO')}
      <span>{suffix}</span>
    </p>
  )
}

function Metrics() {
  return (
    <section
      className="metrics"
      id="metricas"
      aria-labelledby="metrics-title"
    >
      <div className="container">
        <h2 className="visually-hidden" id="metrics-title">
          Mr. Fix-it en cifras
        </h2>

        <ul className="metrics__grid">
          {metrics.map((metric, index) => (
            <li
              className="reveal metric"
              key={metric.title}
              aria-label={`${metric.value}${metric.suffix} ${metric.title}`}
              style={{
                '--reveal-delay': `${index * 90}ms`,
              }}
            >
              <span className="metric__index">
                {String(index + 1).padStart(2, '0')}
              </span>

              <AnimatedNumber
                value={metric.value}
                suffix={metric.suffix}
              />

              <h3>{metric.title}</h3>

              <p className="metric__detail">
                {metric.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Metrics