import { useEffect, useRef, useState } from 'react'
import {
  buildEvaluation,
  evaluationCompetencies,
  evaluationConfig,
  evaluationSteps,
  getCurrentMonth,
  initialImprovementPlan,
  openQuestions,
} from '../data/evaluation.js'
import WizardProgress from './evaluation/WizardProgress.jsx'
import GeneralStep from './evaluation/GeneralStep.jsx'
import CompetencyStep from './evaluation/CompetencyStep.jsx'
import OpenQuestionsStep from './evaluation/OpenQuestionsStep.jsx'
import ImprovementPlanStep from './evaluation/ImprovementPlanStep.jsx'
import EvaluationResults from './evaluation/EvaluationResults.jsx'
import { ArrowLeft, ArrowRight, Warning } from './evaluation/Icons.jsx'
import './evaluation/evaluation-exact-fallback.css'

const TOTAL_STEPS = 8

function makeInitialFields(previousEvaluation) {
  return {
    evaluatedName: previousEvaluation?.meta?.evaluatedName ?? '',
    period: previousEvaluation?.meta?.period ?? getCurrentMonth(),
    evaluatorName: '',
    type: '',
    role: evaluationConfig.role,
    area: evaluationConfig.area,
  }
}

function cloneInitialPlan() {
  return initialImprovementPlan.map(row => ({ ...row }))
}

export default function Evaluation270() {
  const [view, setView] = useState('form')
  const [evaluations, setEvaluations] = useState([])
  const [selectedEvaluation, setSelectedEvaluation] = useState(null)
  const [pendingEvaluation, setPendingEvaluation] = useState(null)
  const [formVersion, setFormVersion] = useState(0)

  useEffect(() => {
    if (view !== 'calculating' || !pendingEvaluation) return undefined

    const timer = window.setTimeout(() => {
      setEvaluations(current => [...current, pendingEvaluation])
      setSelectedEvaluation(pendingEvaluation)
      setPendingEvaluation(null)
      setView('results')
    }, 2000)

    return () => window.clearTimeout(timer)
  }, [view, pendingEvaluation])

  function handleComplete(evaluation) {
    setPendingEvaluation(evaluation)
    setView('calculating')
  }

  function addAnotherEvaluation() {
    setSelectedEvaluation(null)
    setFormVersion(version => version + 1)
    setView('form')
  }

  function restartEverything() {
    setEvaluations([])
    setSelectedEvaluation(null)
    setPendingEvaluation(null)
    setFormVersion(version => version + 1)
    setView('form')
  }

  return (
    <section
      className="section evaluation"
      id="evaluacion"
      aria-labelledby="evaluation-title"
    >
      <div className="evaluation__aura" aria-hidden="true" />

      <div className="container">
        <div className="section-heading section-heading--left section-heading--dark">
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            Evaluación 270° · Coordinación de técnicos
          </p>

          <h2 className="section-title" id="evaluation-title">
            Una mirada completa
            <br />
            también se construye.
          </h2>

          <p className="section-copy">
            Jefe directo, equipo y autoevaluación. Tres perspectivas,
            una conversación honesta sobre el liderazgo técnico. Todo
            ocurre en tu navegador.
          </p>
        </div>

        <div
          className="evaluation__meta-strip"
          aria-label="Características de la evaluación"
        >
          <span>25 preguntas · 5 competencias</span>
          <span>3 fuentes ponderadas</span>
          <span>Sin almacenamiento</span>
        </div>

        <div className="evaluation__shell">
          {view === 'form' && (
            <EvaluationWizard
              key={formVersion}
              previousEvaluation={evaluations[0]}
              existingEvaluations={evaluations}
              onComplete={handleComplete}
            />
          )}

          {view === 'calculating' && <Calculating />}

          {view === 'results' && selectedEvaluation && (
            <EvaluationResults
              evaluation={selectedEvaluation}
              evaluations={evaluations}
              onAnother={addAnotherEvaluation}
              onRestart={restartEverything}
            />
          )}
        </div>

        <p className="evaluation__privacy">
          Tus respuestas no se almacenan; se pierden al recargar la
          página. No se usa localStorage, sessionStorage ni se envían
          datos a ningún servidor.
        </p>
      </div>
    </section>
  )
}

function EvaluationWizard({
  previousEvaluation,
  existingEvaluations,
  onComplete,
}) {
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [fields, setFields] = useState(() =>
    makeInitialFields(previousEvaluation),
  )
  const [answers, setAnswers] = useState({})
  const [openAnswers, setOpenAnswers] = useState({})
  const [plan, setPlan] = useState(cloneInitialPlan)
  const [errors, setErrors] = useState({})
  const wizardRef = useRef(null)

  const currentCompetency =
    step >= 1 && step <= 5
      ? evaluationCompetencies[step - 1]
      : null

  const lockedSources = new Set(
    existingEvaluations
      .filter(evaluation => evaluation.meta.type !== 'equipo')
      .map(evaluation => evaluation.meta.type),
  )

  useEffect(() => {
    if (step === 0) return
    wizardRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }, [step])

  function clearError(key) {
    setErrors(current => {
      if (!(key in current)) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  function updateField(name, value) {
    setFields(current => ({ ...current, [name]: value }))
    clearError(name)
  }

  function updateAnswer(id, value) {
    setAnswers(current => ({ ...current, [id]: value }))
    clearError(id)
    clearError('answers')
  }

  function updateOpenAnswer(id, value) {
    setOpenAnswers(current => ({ ...current, [id]: value }))
    clearError(id)
    clearError('open')
  }

  function updatePlanRow(id, field, value) {
    setPlan(current =>
      current.map(row =>
        row.id === id ? { ...row, [field]: value } : row,
      ),
    )
    clearError(`${id}-${field}`)
    clearError('plan')
  }

  function addPlanRow() {
    if (plan.length >= evaluationConfig.maximumPlanRows) return
    setPlan(current => [
      ...current,
      {
        id: `plan-${Date.now()}`,
        aspect: '',
        action: '',
        date: '',
      },
    ])
  }

  function removePlanRow(id) {
    if (plan.length <= evaluationConfig.minimumPlanRows) return
    setPlan(current => current.filter(row => row.id !== id))
    setErrors(current => {
      const next = { ...current }
      Object.keys(next).forEach(key => {
        if (key.startsWith(id)) delete next[key]
      })
      return next
    })
  }

  function validateCurrentStep() {
    const nextErrors = {}
    const today = new Date().toISOString().slice(0, 10)

    if (step === 0) {
      if (fields.evaluatedName.trim().length < 2) {
        nextErrors.evaluatedName =
          'Escribe el nombre de la persona evaluada.'
      }

      if (!fields.period) {
        nextErrors.period = 'Selecciona el periodo evaluado.'
      }

      if (fields.evaluatorName.trim().length < 2) {
        nextErrors.evaluatorName =
          'Escribe el nombre de quien evalúa.'
      }

      if (!fields.type) {
        nextErrors.type = 'Selecciona el tipo de evaluación.'
      } else if (lockedSources.has(fields.type)) {
        nextErrors.type =
          'Esta fuente ya tiene una evaluación registrada.'
      }
    }

    if (currentCompetency) {
      currentCompetency.questions.forEach(question => {
        if (!answers[question.id]) {
          nextErrors[question.id] =
            'Selecciona una opción del 1 al 5.'
        }
      })

      if (Object.keys(nextErrors).length) {
        nextErrors.answers =
          'Responde todas las preguntas antes de continuar.'
      }
    }

    if (step === 6) {
      openQuestions.forEach(question => {
        if (
          (openAnswers[question.id] ?? '').trim().length <
          evaluationConfig.openAnswerMinLength
        ) {
          nextErrors[question.id] = `Escribe al menos ${evaluationConfig.openAnswerMinLength} caracteres.`
        }
      })

      if (Object.keys(nextErrors).length) {
        nextErrors.open = 'Completa las cinco respuestas abiertas.'
      }
    }

    if (step === 7) {
      if (plan.length < evaluationConfig.minimumPlanRows) {
        nextErrors.plan = `El plan debe tener al menos ${evaluationConfig.minimumPlanRows} filas.`
      }

      plan.forEach(row => {
        if (!row.aspect.trim()) {
          nextErrors[`${row.id}-aspect`] =
            'Describe el aspecto por mejorar.'
        }

        if (!row.action.trim()) {
          nextErrors[`${row.id}-action`] =
            'Escribe la acción propuesta.'
        }

        if (!row.date) {
          nextErrors[`${row.id}-date`] = 'Selecciona una fecha.'
        } else if (row.date < today) {
          nextErrors[`${row.id}-date`] =
            'Elige una fecha de hoy en adelante.'
        }
      })

      if (Object.keys(nextErrors).length) {
        nextErrors.plan =
          'Completa todas las filas del plan de mejoramiento.'
      }
    }

    return nextErrors
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateCurrentStep()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length) {
      requestAnimationFrame(() => {
        const firstInvalid = wizardRef.current?.querySelector(
          '[aria-invalid="true"]',
        )
        firstInvalid?.focus?.()
      })
      return
    }

    if (step < TOTAL_STEPS - 1) {
      setDirection(1)
      setStep(current => current + 1)
      return
    }

    onComplete(
      buildEvaluation({
        fields,
        answers,
        openAnswers,
        plan,
      }),
    )
  }

  function goBack() {
    if (step === 0) return
    setErrors({})
    setDirection(-1)
    setStep(current => current - 1)
  }

  return (
    <div className="wizard" ref={wizardRef} id="evaluacion-formulario">
      <div className="wizard__top">
        <div className="wizard__top-copy">
          <span className="wizard__badge">Formato 270°</span>
          <h3>Evaluación de desempeño</h3>
          <p>
            {evaluationConfig.role} · {evaluationConfig.area}
          </p>
        </div>

        <div className="wizard__privacy">
          <p>
            Tus respuestas no se almacenan; se pierden al recargar la
            página.
          </p>
        </div>
      </div>

      <WizardProgress step={step} />

      <form className="wizard__form" onSubmit={handleSubmit} noValidate>
        <div
          className={`wizard__step-stage ${
            direction > 0 ? 'is-forward' : 'is-backward'
          }`}
        >
          {step === 0 && (
            <GeneralStep
              fields={fields}
              errors={errors}
              onChange={event =>
                updateField(event.target.name, event.target.value)
              }
            />
          )}

          {currentCompetency && (
            <CompetencyStep
              competency={currentCompetency}
              answers={answers}
              errors={errors}
              onAnswer={updateAnswer}
            />
          )}

          {step === 6 && (
            <OpenQuestionsStep
              answers={openAnswers}
              errors={errors}
              onChange={updateOpenAnswer}
            />
          )}

          {step === 7 && (
            <ImprovementPlanStep
              plan={plan}
              errors={errors}
              onChange={updatePlanRow}
              onAdd={addPlanRow}
              onRemove={removePlanRow}
            />
          )}
        </div>

        <div className="wizard__feedback" aria-live="assertive">
          {Object.keys(errors).length > 0 && (
            <p className="wizard__error-summary" role="alert">
              <Warning />
              Revisa los campos marcados para continuar.
            </p>
          )}
        </div>

        <div className="wizard__footer">
          <button
            className="btn btn--ghost btn--md"
            type="button"
            onClick={goBack}
            disabled={step === 0}
          >
            <ArrowLeft />
            Atrás
          </button>

          <span className="wizard__enter-hint">
            Presiona <kbd>Enter</kbd> para continuar
          </span>

          <button className="btn btn--primary btn--md" type="submit">
            {step === TOTAL_STEPS - 1
              ? 'Calcular resultados'
              : 'Siguiente'}
            <ArrowRight />
          </button>
        </div>
      </form>
    </div>
  )
}

function Calculating() {
  const messages = [
    'Promediando las respuestas…',
    'Leyendo las competencias…',
    'Identificando fortalezas y oportunidades…',
    'Preparando tu tablero de resultados…',
  ]
  const [messageIndex, setMessageIndex] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setMessageIndex(current =>
        Math.min(current + 1, messages.length - 1),
      )
    }, 480)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <div className="calculating" role="status" aria-live="polite">
      <div className="calculating__visual" aria-hidden="true">
        <span className="calculating__orbit calculating__orbit--one" />
        <span className="calculating__orbit calculating__orbit--two" />
        <span className="calculating__center">
          <span className="calculating__percent">270°</span>
        </span>
      </div>

      <p className="calculating__eyebrow">
        Procesando en tu navegador
      </p>
      <h3>Calculando resultados…</h3>
      <p className="calculating__message">
        {messages[messageIndex]}
      </p>
      <div className="calculating__bar" aria-hidden="true">
        <span />
      </div>
      <p className="calculating__note">
        Nada sale de esta pestaña.
      </p>
    </div>
  )
}
