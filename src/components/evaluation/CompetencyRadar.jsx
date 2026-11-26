import {
  evaluationCompetencies,
  formatScore,
} from '../../data/evaluation.js'

const SIZE = 460
const CENTER = SIZE / 2
const RADIUS = 105
const COUNT = evaluationCompetencies.length

function point(index, ratio) {
  const angle =
    (Math.PI * 2 * index) / COUNT - Math.PI / 2

  return {
    x:
      CENTER +
      Math.cos(angle) * RADIUS * ratio,

    y:
      CENTER +
      Math.sin(angle) * RADIUS * ratio,
  }
}

function points(items) {
  return items
    .map(
      item =>
        `${item.x.toFixed(1)},${item.y.toFixed(1)}`,
    )
    .join(' ')
}

export default function CompetencyRadar(props) {
  /*
   * Compatibilidad con ambas versiones:
   *
   * <CompetencyRadar competenceScores={...} />
   * <CompetencyRadar scores={...} />
   */
  const competenceScores =
    props.competenceScores ??
    props.scores ??
    {}

  const shape =
    evaluationCompetencies.map(
      (item, index) => {
        const score =
          Number(competenceScores[item.id]) || 0

        return point(
          index,
          Math.max(
            0,
            Math.min(score / 5, 1),
          ),
        )
      },
    )

  const aria =
    evaluationCompetencies
      .map(item => {
        const score =
          Number(competenceScores[item.id]) || 0

        return `${item.short}: ${formatScore(
          score,
        )} de 5`
      })
      .join('. ')

  return (
    <div className="radar">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        role="img"
        aria-label={`Radar de competencias. ${aria}.`}
      >
        <defs>
          <radialGradient
            id="radarFill"
            cx="50%"
            cy="50%"
            r="65%"
          >
            <stop
              offset="0%"
              stopColor="#E5202E"
              stopOpacity="0.28"
            />

            <stop
              offset="60%"
              stopColor="#0A84FF"
              stopOpacity="0.20"
            />

            <stop
              offset="100%"
              stopColor="#0A84FF"
              stopOpacity="0.08"
            />
          </radialGradient>

          <linearGradient
            id="radarStroke"
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop
              offset="0%"
              stopColor="#0A84FF"
            />

            <stop
              offset="100%"
              stopColor="#E5202E"
            />
          </linearGradient>
        </defs>

        {/* Grid */}

        {[0.25, 0.5, 0.75, 1].map(
          ratio => (
            <polygon
              className="radar__grid"
              points={points(
                evaluationCompetencies.map(
                  (_, index) =>
                    point(index, ratio),
                ),
              )}
              key={ratio}
            />
          ),
        )}

        {/* Axes */}

        {evaluationCompetencies.map(
          (item, index) => {
            const end = point(index, 1)

            return (
              <line
                className="radar__axis"
                x1={CENTER}
                y1={CENTER}
                x2={end.x}
                y2={end.y}
                key={item.id}
              />
            )
          },
        )}

        {/* Result polygon */}

        <polygon
          className="radar__shape"
          points={points(shape)}
          fill="url(#radarFill)"
          stroke="url(#radarStroke)"
        />

        {/* Result dots */}

        {shape.map((item, index) => (
          <circle
            className="radar__dot"
            cx={item.x}
            cy={item.y}
            r="4"
            style={{
              '--dot-index': index,
            }}
            key={
              evaluationCompetencies[index].id
            }
          />
        ))}

        {/* Labels */}

        {evaluationCompetencies.map(
          (item, index) => {
            const angle =
              (Math.PI * 2 * index) /
                COUNT -
              Math.PI / 2

            const labelRadius =
              RADIUS + 27

            const x =
              CENTER +
              Math.cos(angle) *
                labelRadius

            const y =
              CENTER +
              Math.sin(angle) *
                labelRadius

            const cosine =
              Math.cos(angle)

            const anchor =
              Math.abs(cosine) < 0.2
                ? 'middle'
                : cosine > 0
                  ? 'start'
                  : 'end'

            const score =
              Number(
                competenceScores[item.id],
              ) || 0

            return (
              <text
                className="radar__label"
                x={x}
                y={y}
                textAnchor={anchor}
                dominantBaseline="middle"
                key={item.id}
              >
                <tspan
                  x={x}
                  dy="-3"
                >
                  {item.code} · {item.short}
                </tspan>

                <tspan
                  x={x}
                  dy="15"
                  className="radar__label-score"
                >
                  {formatScore(score)}
                </tspan>
              </text>
            )
          },
        )}
      </svg>
    </div>
  )
}