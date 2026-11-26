import {
  evaluationConfig,
  getToday,
} from '../../data/evaluation.js'
import { Plus, Trash } from './Icons.jsx'

export default function ImprovementPlanStep({
  plan,
  onChange,
  onAdd,
  onRemove,
  errors = {},
}) {
  const today = getToday()

  function rowError(rowId, field) {
    const nested = errors[rowId]?.[field]
    const flat = errors[`${rowId}-${field}`]
    return nested || flat
  }

  const hasPlanError =
    Boolean(errors.plan) ||
    plan.some(row =>
      ['aspect', 'action', 'date'].some(field =>
        Boolean(rowError(row.id, field)),
      ),
    )

  return (
    <div className="wizard-step">
      <div className="wizard-step__heading">
        <p className="wizard-step__eyebrow">
          Paso 08 · Acción
        </p>

        <h3>Plan de mejoramiento</h3>

        <p>
          Convierte las oportunidades en compromisos concretos.
          Mínimo tres filas, con responsable y fecha de cumplimiento.
        </p>
      </div>

      <div className="plan">
        <div className="plan__toolbar">
          <span>
            <CalendarIcon />
            Mínimo {evaluationConfig.minimumPlanRows} · máximo{' '}
            {evaluationConfig.maximumPlanRows} filas
          </span>

          <button
            className="btn btn--ghost btn--sm"
            type="button"
            onClick={onAdd}
            disabled={
              plan.length >= evaluationConfig.maximumPlanRows
            }
          >
            <Plus />
            Agregar fila
          </button>
        </div>

        <div className="plan__table-wrap">
          <table className="plan__table">
            <caption className="visually-hidden">
              Plan de mejoramiento con aspecto, acción y fecha de
              cumplimiento
            </caption>

            <thead>
              <tr>
                <th scope="col">Aspecto por mejorar</th>
                <th scope="col">Acción propuesta</th>
                <th scope="col">Fecha de cumplimiento</th>
                <th scope="col">
                  <span className="visually-hidden">Acciones</span>
                </th>
              </tr>
            </thead>

            <tbody>
              {plan.map((row, index) => {
                const aspectError = rowError(row.id, 'aspect')
                const actionError = rowError(row.id, 'action')
                const dateError = rowError(row.id, 'date')

                return (
                  <tr key={row.id}>
                    <td data-label="Aspecto por mejorar">
                      <textarea
                        rows={2}
                        value={row.aspect}
                        onChange={event =>
                          onChange(
                            row.id,
                            'aspect',
                            event.target.value,
                          )
                        }
                        placeholder={`Aspecto ${index + 1}`}
                        aria-label={`Aspecto por mejorar, fila ${
                          index + 1
                        }`}
                        aria-invalid={Boolean(aspectError)}
                      />

                      {aspectError && (
                        <span className="field-error">
                          {typeof aspectError === 'string'
                            ? aspectError
                            : 'Describe el aspecto por mejorar.'}
                        </span>
                      )}
                    </td>

                    <td data-label="Acción propuesta">
                      <textarea
                        rows={2}
                        value={row.action}
                        onChange={event =>
                          onChange(
                            row.id,
                            'action',
                            event.target.value,
                          )
                        }
                        placeholder="¿Qué haremos?"
                        aria-label={`Acción propuesta, fila ${
                          index + 1
                        }`}
                        aria-invalid={Boolean(actionError)}
                      />

                      {actionError && (
                        <span className="field-error">
                          {typeof actionError === 'string'
                            ? actionError
                            : 'Escribe la acción propuesta.'}
                        </span>
                      )}
                    </td>

                    <td data-label="Fecha de cumplimiento">
                      <input
                        type="date"
                        value={row.date}
                        min={today}
                        onChange={event =>
                          onChange(
                            row.id,
                            'date',
                            event.target.value,
                          )
                        }
                        aria-label={`Fecha de cumplimiento, fila ${
                          index + 1
                        }`}
                        aria-invalid={Boolean(dateError)}
                      />

                      {dateError && (
                        <span className="field-error">
                          {typeof dateError === 'string'
                            ? dateError
                            : 'Selecciona una fecha.'}
                        </span>
                      )}
                    </td>

                    <td
                      className="plan__actions"
                      data-label="Acciones"
                    >
                      <button
                        type="button"
                        className="plan__remove"
                        onClick={() => onRemove(row.id)}
                        disabled={
                          plan.length <=
                          evaluationConfig.minimumPlanRows
                        }
                        aria-label={`Eliminar fila ${index + 1}`}
                      >
                        <Trash />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {hasPlanError && (
          <p className="field-error" role="alert">
            {typeof errors.plan === 'string'
              ? errors.plan
              : 'Completa todas las filas del plan de mejoramiento.'}
          </p>
        )}
      </div>
    </div>
  )
}

function CalendarIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="icon"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </svg>
  )
}
