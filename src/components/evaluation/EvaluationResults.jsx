import { useEffect, useState } from 'react'
import {
  calculateConsolidation,
  evaluationCompetencies,
  formatScore,
  getPerformanceLevel,
  openQuestions,
  sourceLabels,
  sourceWeights,
} from '../../data/evaluation.js'
import CompetencyRadar from './CompetencyRadar.jsx'

const SOURCE_ORDER = ['jefe', 'equipo', 'auto']

function tone(score) {
  if (score < 3) return 'red'
  if (score <= 3.8) return 'neutral'
  return 'blue'
}

function ranked(scores) {
  return evaluationCompetencies
    .map(item => ({ ...item, score: scores[item.id] || 0 }))
    .sort((a, b) => b.score - a.score)
}

function monthLabel(value) {
  if (!value) return '—'
  const [year, month] = value.split('-')
  if (!year || !month) return value
  return new Date(Number(year), Number(month) - 1, 1).toLocaleDateString('es-CO', {
    month: 'long',
    year: 'numeric',
  })
}

export default function EvaluationResults({
  evaluation,
  evaluations,
  onAnother,
  onRestart,
}) {
  const [confirmReset, setConfirmReset] = useState(false)
  const consolidation = calculateConsolidation(evaluations)
  const level = getPerformanceLevel(evaluation.overall)

  useEffect(() => {
    if (!confirmReset) return undefined
    const timer = window.setTimeout(() => setConfirmReset(false), 5000)
    return () => window.clearTimeout(timer)
  }, [confirmReset])

  function handleReset() {
    if (!confirmReset) {
      setConfirmReset(true)
      return
    }
    onRestart?.()
  }

  function downloadSummary() {
    const lines = [
      'MR. FIX-IT',
      'Evaluación de desempeño 270°',
      '================================================================',
      `Evaluado: ${evaluation.meta.evaluatedName}`,
      `Cargo: ${evaluation.meta.role}`,
      `Área: ${evaluation.meta.area}`,
      `Periodo: ${evaluation.meta.period}`,
      `Evaluador: ${evaluation.meta.evaluatorName}`,
      `Tipo de evaluación: ${sourceLabels[evaluation.meta.type]}`,
      '',
      `Promedio general: ${formatScore(evaluation.overall)} / 5.00`,
      `Nivel: ${level?.label || '—'}`,
      '',
      'Promedio por competencia:',
      ...evaluationCompetencies.map(item => `  ${item.code}. ${item.title}: ${formatScore(evaluation.competenceScores[item.id])}`),
      '',
      'PREGUNTAS ABIERTAS',
      ...openQuestions.flatMap(item => ['', `${item.number}. ${item.text}`, evaluation.openAnswers?.[item.id] || 'Sin respuesta.']),
      '',
      'PLAN DE MEJORAMIENTO',
      ...evaluation.plan.flatMap((item, index) => ['', `${index + 1}. Aspecto por mejorar: ${item.aspect}`, `   Acción propuesta: ${item.action}`, `   Fecha de cumplimiento: ${item.date}`]),
    ]
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `evaluacion-270-${evaluation.meta.period || 'periodo'}.txt`
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="evaluation-results" id="resultado-evaluacion">
      <div className="results-toolbar no-print">
        <div className="results-toolbar__meta">
          <span className="results-toolbar__note">Solo en memoria · se pierde al recargar</span>
          <span className="results-toolbar__sources">{consolidation?.availableCount || 1} de 3 fuentes 270°</span>
        </div>
        <div className="results-toolbar__actions">
          <button className="btn btn--primary btn--sm" type="button" onClick={onAnother}>Agregar otra evaluación</button>
          <button className="btn btn--ghost btn--sm" type="button" onClick={downloadSummary}>Descargar resumen</button>
          <button className="btn btn--ghost btn--sm" type="button" onClick={() => window.print()}>Imprimir / PDF</button>
          <button className={`btn btn--ghost btn--sm results-toolbar__reset ${confirmReset ? 'is-confirming' : ''}`} type="button" onClick={handleReset} aria-live="polite">
            {confirmReset ? 'Confirmar reinicio' : 'Reiniciar todo'}
          </button>
        </div>
      </div>

      <section className="result-hero" aria-labelledby="result-title">
        <div className="result-hero__main">
          <p className="result-hero__eyebrow"><span className="result-hero__pulse" aria-hidden="true" />Evaluación individual · {sourceLabels[evaluation.meta.type]}</p>
          <h3 id="result-title">Resultado de desempeño</h3>
          <p className="result-hero__person"><strong>{evaluation.meta.evaluatedName}</strong><span>{evaluation.meta.role}</span></p>
          <p className="result-hero__description">{level?.description}</p>
          <div className="result-hero__meta">
            <span>{monthLabel(evaluation.meta.period)}</span>
            <span>Evalúa: {evaluation.meta.evaluatorName}</span>
            <span>{evaluation.meta.area}</span>
          </div>
        </div>
        <div className="result-hero__score">
          <ScoreRing score={evaluation.overall} />
          <span className={`level-tag level-tag--${level?.tone}`}>{level?.label}</span>
          <small>Promedio general</small>
        </div>
      </section>

      <div className="results-grid">
        <CompetencyBreakdown evaluation={evaluation} />
        <section className="result-card result-card--radar" aria-labelledby="radar-title">
          <div className="result-card__head"><div><p className="result-card__eyebrow">Mapa visual</p><h3 id="radar-title">Radar de competencias</h3></div><span className="result-card__hint">Escala 1 · 5</span></div>
          <CompetencyRadar scores={evaluation.competenceScores} />
          <p className="result-card__caption">Una forma rápida de ver el equilibrio entre liderazgo, técnica, operación, servicio y comunicación.</p>
        </section>
      </div>

      <section className="result-card" aria-labelledby="open-title">
        <div className="result-card__head"><div><p className="result-card__eyebrow">Mirada cualitativa</p><h3 id="open-title">Respuestas abiertas</h3></div><span className="result-card__hint">Resumen de la evaluación</span></div>
        <div className="open-summary">
          {openQuestions.map(item => (
            <article className="open-summary__item" key={item.id}>
              <div className="open-summary__top"><span className="open-summary__number">{String(item.number).padStart(2, '0')}</span><span className="open-summary__short">{item.short}</span></div>
              <h4>{item.text}</h4>
              <p>{evaluation.openAnswers?.[item.id] || 'Sin respuesta.'}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="result-card" aria-labelledby="plan-title">
        <div className="result-card__head"><div><p className="result-card__eyebrow">Compromisos</p><h3 id="plan-title">Plan de mejoramiento</h3></div><span className="result-card__hint">{evaluation.plan.length} acciones</span></div>
        <div className="plan-summary">
          <table>
            <caption className="visually-hidden">Plan de mejoramiento registrado</caption>
            <thead><tr><th>Aspecto por mejorar</th><th>Acción propuesta</th><th>Fecha</th></tr></thead>
            <tbody>{evaluation.plan.map(item => <tr key={item.id}><td data-label="Aspecto">{item.aspect}</td><td data-label="Acción">{item.action}</td><td data-label="Fecha"><span className="plan-summary__date">{item.date}</span></td></tr>)}</tbody>
          </table>
        </div>
      </section>

      {consolidation && <Consolidation consolidation={consolidation} />}

      <div className="results-footer no-print">
        <p>Tus respuestas no se almacenan. El resumen descargado se genera localmente con Blob.</p>
        <div className="results-footer__actions">
          <button className="btn btn--primary btn--md" type="button" onClick={onAnother}>Agregar otra evaluación</button>
          <button className="btn btn--ghost btn--md" type="button" onClick={downloadSummary}>Descargar resumen</button>
          <button className="btn btn--ghost btn--md" type="button" onClick={() => window.print()}>Imprimir / PDF</button>
        </div>
      </div>
    </div>
  )
}

function ScoreRing({ score }) {
  const offset = 100 - (score / 5) * 100
  return (
    <div className="score-ring">
      <svg viewBox="0 0 132 132" aria-hidden="true">
        <circle className="score-ring__track" cx="66" cy="66" r="56" />
        <circle className="score-ring__value" cx="66" cy="66" r="56" pathLength="100" strokeDasharray="100" style={{ '--ring-offset': offset }} />
      </svg>
      <div className="score-ring__center"><strong>{formatScore(score)}</strong><span>de 5.00</span></div>
    </div>
  )
}

function CompetencyBreakdown({ evaluation }) {
  const order = ranked(evaluation.competenceScores)
  const strengths = new Set(order.slice(0, 2).map(item => item.id))
  const opportunities = new Set(order.slice(-2).map(item => item.id))
  return (
    <section className="result-card result-card--competences" aria-labelledby="competences-title">
      <div className="result-card__head"><div><p className="result-card__eyebrow">Análisis</p><h3 id="competences-title">Promedio por competencia</h3></div><div className="semaphore-legend"><span><i className="tone-red" /> &lt; 3.0</span><span><i className="tone-neutral" /> 3.0 · 3.8</span><span><i className="tone-blue" /> &gt; 3.8</span></div></div>
      <div className="breakdown">
        {evaluationCompetencies.map(item => {
          const score = evaluation.competenceScores[item.id]
          const scoreTone = tone(score)
          return <article className="breakdown-row" key={item.id}><div className="breakdown-row__head"><span className="breakdown-row__code">{item.code}</span><span className="breakdown-row__title">{item.title}</span>{strengths.has(item.id) && <span className="result-badge result-badge--strength">Fortaleza</span>}{opportunities.has(item.id) && <span className="result-badge result-badge--opportunity">Oportunidad</span>}<strong className={`breakdown-row__score tone-text-${scoreTone}`}>{formatScore(score)}</strong></div><div className="breakdown-row__track" role="meter" aria-valuemin="1" aria-valuemax="5" aria-valuenow={score}><span className={`breakdown-row__fill tone-${scoreTone}`} style={{ '--bar-width': `${(score / 5) * 100}%` }} /></div></article>
        })}
      </div>
      <div className="result-insights"><div className="result-insight result-insight--strength"><div><p>Mayores fortalezas</p><strong>{order.slice(0, 2).map(item => item.short).join(' · ')}</strong></div></div><div className="result-insight result-insight--opportunity"><div><p>Oportunidades de mejora</p><strong>{order.slice(-2).reverse().map(item => item.short).join(' · ')}</strong></div></div></div>
    </section>
  )
}

function Consolidation({ consolidation }) {
  return (
    <section className="consolidation" aria-labelledby="consolidation-title">
      <div className="consolidation__header">
        <div><p className="consolidation__eyebrow">Resultado 270°</p><h3 id="consolidation-title">{consolidation.partial ? 'Lectura parcial, ya útil.' : 'La mirada completa.'}</h3><p>{consolidation.partial ? 'Aún faltan fuentes. Mientras llegan, renormalizamos los pesos entre las evaluaciones disponibles para no distorsionar el resultado.' : 'Las tres fuentes están completas. El resultado pondera jefe directo 40%, equipo 40% y autoevaluación 20%.'}</p></div>
        <div className="consolidation__score-block"><span className={`consolidation__badge ${consolidation.partial ? 'is-partial' : 'is-final'}`}>{consolidation.partial ? 'Resultado parcial' : 'Resultado final'}</span><div className="consolidation__score">{formatScore(consolidation.overall)}<span>/ 5.00</span></div><strong className={`level-tag level-tag--${consolidation.level?.tone}`}>{consolidation.level?.label}</strong><small>{consolidation.availableCount} de 3 fuentes</small></div>
      </div>
      <div className="consolidation__sources">{SOURCE_ORDER.map(source => <SourceCard key={source} source={source} data={consolidation.sources[source]} weight={consolidation.normalizedWeights[source]} />)}</div>
      {consolidation.partial && <div className="consolidation__notice"><div><strong>Faltan {consolidation.missing.map(item => sourceLabels[item]).join(' y ')}.</strong><p>Puedes agregar otra evaluación para completar la foto 270°.</p></div></div>}
      <div className="consolidation__competence-bars"><p className="compare__eyebrow">Consolidado por competencia</p>{evaluationCompetencies.map(item => {const score=consolidation.competenceScores[item.id];return <div className="consolidation-bar" key={item.id}><span className="consolidation-bar__label"><strong>{item.code}</strong>{item.short}</span><span className="consolidation-bar__track"><span className={`consolidation-bar__fill tone-${tone(score)}`} style={{ '--bar-width': `${(score / 5) * 100}%` }} /></span><strong className="consolidation-bar__value">{formatScore(score)}</strong></div>})}</div>
    </section>
  )
}

function SourceCard({ source, data, weight }) {
  const complete = data?.complete
  return <article className={`source-card ${complete ? 'is-complete' : 'is-pending'}`}><div className="source-card__top"><span className={`source-card__dot ${complete ? 'is-on' : ''}`} /><span className="source-card__label">{sourceLabels[source]}</span><span className="source-card__status">{complete ? 'Completa' : 'Pendiente'}</span></div><div className="source-card__score">{complete ? formatScore(data.overall) : '—'}<span>/ 5.00</span></div><div className="source-card__meta"><span>Peso base <strong>{Math.round(sourceWeights[source] * 100)}%</strong></span><span>{complete ? `Aplicado ${Math.round((weight || 0) * 100)}%` : 'Sin datos'}</span></div></article>
}
