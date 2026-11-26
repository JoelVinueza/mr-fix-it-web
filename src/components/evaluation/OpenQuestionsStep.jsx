import {
  evaluationConfig,
  openQuestions,
} from '../../data/evaluation.js'

export default function OpenQuestionsStep({
  answers,
  onChange,
  errors = {},
}) {
  return (
    <div className="wizard-step">
      <div className="wizard-step__heading">
        <p className="wizard-step__eyebrow">
          Paso 07 · Mirada cualitativa
        </p>

        <h3>Preguntas abiertas</h3>

        <p>
          Lo que los números no alcanzan a decir. Responde desde tu
          experiencia, con ejemplos concretos si es posible.
        </p>
      </div>

      <div className="open-questions">
        {openQuestions.map(question => {
          const value = answers[question.id] ?? ''
          const error = errors[question.id]
          const errorMessage =
            typeof error === 'string'
              ? error
              : 'Escribe al menos 15 caracteres.'

          return (
            <div
              className={`field field--full ${
                error ? 'has-error' : ''
              }`}
              key={question.id}
            >
              <div className="field__label-row">
                <label htmlFor={question.id}>
                  <span className="field__number">
                    {String(question.number).padStart(2, '0')}
                  </span>

                  {question.text}
                </label>

                <span className="field__counter">
                  {value.length} /{' '}
                  {evaluationConfig.openAnswerMaxLength}
                </span>
              </div>

              <textarea
                id={question.id}
                name={question.id}
                value={value}
                maxLength={evaluationConfig.openAnswerMaxLength}
                rows={4}
                placeholder="Escribe tu respuesta..."
                onChange={event =>
                  onChange(question.id, event.target.value)
                }
                aria-invalid={Boolean(error)}
                aria-describedby={`${question.id}-help ${
                  error ? `${question.id}-error` : ''
                }`}
              />

              <p
                className="field__hint"
                id={`${question.id}-help`}
              >
                Mínimo {evaluationConfig.openAnswerMinLength}{' '}
                caracteres. Se guarda solo en la memoria de esta
                pestaña.
              </p>

              {error && (
                <p
                  className="field-error"
                  id={`${question.id}-error`}
                >
                  {errorMessage}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
