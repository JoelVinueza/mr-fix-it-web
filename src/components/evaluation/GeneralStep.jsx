import { evaluationSources } from '../../data/evaluation.js'

export default function GeneralStep({ fields, onChange, errors = {} }) {
  return (
    <div className="wizard-step">
      <div className="wizard-step__heading">
        <p className="wizard-step__eyebrow">Paso 01 · Contexto</p>
        <h3>Datos generales</h3>
        <p>Identifica la evaluación. El cargo y el área vienen definidos para este formato de coordinación técnica.</p>
      </div>

      <div className="form-grid">
        <Field label="Nombre del evaluado" full error={errors.evaluatedName}>
          <input name="evaluatedName" value={fields.evaluatedName} onChange={onChange} placeholder="Ej. Arturo Angulo" aria-invalid={Boolean(errors.evaluatedName)} />
        </Field>

        <Field label="Cargo"><input readOnly value={fields.role} /></Field>
        <Field label="Área"><input readOnly value={fields.area} /></Field>

        <Field label="Periodo evaluado" error={errors.period}>
          <input name="period" type="month" value={fields.period} onChange={onChange} aria-invalid={Boolean(errors.period)} />
        </Field>

        <Field label="Nombre del evaluador" error={errors.evaluatorName}>
          <input name="evaluatorName" value={fields.evaluatorName} onChange={onChange} placeholder="¿Quién responde esta evaluación?" aria-invalid={Boolean(errors.evaluatorName)} />
        </Field>
      </div>

      <fieldset className={`type-fieldset ${errors.type ? 'has-error' : ''}`}>
        <legend>Tipo de evaluación</legend>
        <p className="type-fieldset__hint">La mirada 270° se construye con tres fuentes. La ponderación se aplica al consolidar.</p>
        <div className="type-grid" aria-invalid={Boolean(errors.type)}>
          {evaluationSources.map(source => (
            <label className={`type-card ${fields.type === source.id ? 'is-selected' : ''}`} key={source.id}>
              <input type="radio" name="type" value={source.id} checked={fields.type === source.id} onChange={onChange} />
              <span className="type-card__weight">{source.weightPercent}%</span>
              <strong>{source.label}</strong>
              <span className="type-card__description">{source.description}</span>
            </label>
          ))}
        </div>
        {errors.type && <p className="field-error">{typeof errors.type === 'string' ? errors.type : 'Selecciona el tipo de evaluación.'}</p>}
      </fieldset>
    </div>
  )
}

function Field({ label, error, full, children }) {
  return (
    <div className={`field ${full ? 'field--full' : ''} ${error ? 'has-error' : ''}`}>
      <label>{label}</label>
      {children}
      {error && <p className="field-error">{typeof error === 'string' ? error : 'Revisa este campo.'}</p>}
    </div>
  )
}
