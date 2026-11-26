import {
  evaluationCompetencies,
  evaluationScale,
} from '../../data/evaluation.js'

export default function CompetencyStep({
  competency,
  answers,
  onAnswer,
  errors = {},
}) {
  const competencyIndex = evaluationCompetencies.findIndex(
    item => item.id === competency.id,
  )

  const firstQuestion = competencyIndex * 5 + 1
  const lastQuestion = firstQuestion + 4

  return (
    <div className="wizard-step">
      <div className="wizard-step__heading wizard-step__heading--competency">
        <div className="wizard-step__competency-code">
          {competency.code}
        </div>

        <div>
          <p className="wizard-step__eyebrow">
            Competencia {competencyIndex + 1} de 5 · Preguntas{' '}
            {firstQuestion}–{lastQuestion} de 25
          </p>
          <h3>{competency.title}</h3>
          <p>{competency.description}</p>
        </div>
      </div>

      <div className="scale-legend" aria-label="Escala de valoración">
        <span className="scale-legend__title">Escala</span>
        {evaluationScale.map(option => (
          <span
            className={`scale-legend__item scale-legend__item--${option.value}`}
            key={option.value}
          >
            <strong>{option.value}</strong>
            {option.label}
          </span>
        ))}
      </div>

      <div className="questions">
        {competency.questions.map(question => (
          <Question
            key={question.id}
            question={question}
            value={answers[question.id]}
            onAnswer={onAnswer}
            error={errors[question.id]}
          />
        ))}
      </div>

      {errors.answers && (
        <p className="questions__error" role="alert">
          {typeof errors.answers === 'string'
            ? errors.answers
            : 'Responde todas las preguntas antes de continuar.'}
        </p>
      )}
    </div>
  )
}

function Question({ question, value, onAnswer, error }) {
  const selected = evaluationScale.find(
    option => option.value === value,
  )

  const errorMessage =
    typeof error === 'string'
      ? error
      : 'Selecciona una opción del 1 al 5.'

  return (
    <article
      className={`question ${error ? 'has-error' : ''}`}
      aria-invalid={Boolean(error)}
    >
      <div className="question__head">
        <span className="question__number">
          {String(question.number).padStart(2, '0')}
        </span>
        <p id={`question-${question.id}`}>{question.text}</p>
      </div>

      <div
        className="scale"
        role="radiogroup"
        aria-labelledby={`question-${question.id}`}
        aria-invalid={Boolean(error)}
      >
        <div className="scale__options">
          {evaluationScale.map(option => (
            <label
              className={`scale__option scale__option--${option.value} ${
                value === option.value ? 'is-selected' : ''
              }`}
              key={option.value}
            >
              <input
                type="radio"
                name={`rating-${question.id}`}
                value={option.value}
                checked={value === option.value}
                onChange={() =>
                  onAnswer(question.id, option.value)
                }
                aria-label={`${option.value} · ${option.label}`}
              />
              <span className="scale__number">{option.value}</span>
            </label>
          ))}
        </div>

        <span className="scale__selected" aria-live="polite">
          {selected ? (
            <>
              <strong>{selected.value}</strong>
              {' · '}
              {selected.label}
            </>
          ) : (
            'Sin responder'
          )}
        </span>
      </div>

      {error && (
        <p className="question__error" role="alert">
          {errorMessage}
        </p>
      )}
    </article>
  )
}
