import {
  useEffect,
  useLayoutEffect,
  useState,
} from 'react'

function getCenterBottom(rect, container) {
  return {
    x:
      rect.left -
      container.left +
      rect.width / 2,

    y:
      rect.bottom -
      container.top,
  }
}

function getCenterTop(rect, container) {
  return {
    x:
      rect.left -
      container.left +
      rect.width / 2,

    y:
      rect.top -
      container.top,
  }
}

function createPath(from, to) {
  const middleY =
    from.y + (to.y - from.y) * 0.5

  return [
    `M ${from.x} ${from.y}`,
    `V ${middleY}`,
    `H ${to.x}`,
    `V ${to.y}`,
  ].join(' ')
}

export default function useOrgConnectors({
  rootRef,
  expanded,
}) {
  const [edges, setEdges] = useState([])

  function calculate() {
    const root = rootRef.current

    if (!root) {
      setEdges([])
      return
    }

    // Las conexiones SVG solo pertenecen
    // al organigrama desktop.
    const desktop =
      root.querySelector('.org-desktop')

    if (!desktop) {
      setEdges([])
      return
    }

    const desktopStyle =
      window.getComputedStyle(desktop)

    if (
      desktopStyle.display === 'none'
    ) {
      setEdges([])
      return
    }

    const containerRect =
      desktop.getBoundingClientRect()

    const director =
      desktop.querySelector(
        '[data-node-id="arturo"]',
      )

    if (!director) {
      setEdges([])
      return
    }

    const nextEdges = []

    const directorRect =
      director.getBoundingClientRect()

    const directorPoint =
      getCenterBottom(
        directorRect,
        containerRect,
      )

    // ============================================
    // DIRECTOR → COORDINATORS
    // ============================================

    const coordinators = [
      'ventas',
      'tecnicos',
      'rrhh',
      'financiero',
    ]

    coordinators.forEach(id => {
      const coordinator =
        desktop.querySelector(
          `[data-node-id="${id}"]`,
        )

      if (!coordinator) return

      const coordinatorRect =
        coordinator.getBoundingClientRect()

      const target =
        getCenterTop(
          coordinatorRect,
          containerRect,
        )

      nextEdges.push({
        id: `arturo-${id}`,
        from: 'arturo',
        to: id,
        d: createPath(
          directorPoint,
          target,
        ),
      })
    })

    // ============================================
    // COORDINATORS → ASSISTANTS
    // ============================================

    const children = {
      ventas: [
        'aux-ventas',
        'aux-pedidos',
      ],

      tecnicos: [
        'aux-software',
        'aux-hardware',
      ],

      rrhh: [
        'aux-sst',
        'aux-gh',
      ],

      financiero: [
        'aux-contable',
        'aux-compras',
      ],
    }

    Object.entries(children).forEach(
      ([parentId, childIds]) => {
        // No dibujamos hijos contraídos.
        if (!expanded[parentId]) {
          return
        }

        const parent =
          desktop.querySelector(
            `[data-node-id="${parentId}"]`,
          )

        if (!parent) return

        const parentRect =
          parent.getBoundingClientRect()

        const from =
          getCenterBottom(
            parentRect,
            containerRect,
          )

        childIds.forEach(childId => {
          const child =
            desktop.querySelector(
              `[data-node-id="${childId}"]`,
            )

          if (!child) return

          const childRect =
            child.getBoundingClientRect()

          // Si React/CSS todavía lo tiene
          // totalmente colapsado, evitamos
          // una línea incorrecta.
          if (
            childRect.width === 0 ||
            childRect.height === 0
          ) {
            return
          }

          const to =
            getCenterTop(
              childRect,
              containerRect,
            )

          nextEdges.push({
            id: `${parentId}-${childId}`,
            from: parentId,
            to: childId,
            d: createPath(from, to),
          })
        })
      },
    )

    setEdges(nextEdges)
  }

  // layout effect: después de que React
  // coloca/expande nodos.
  useLayoutEffect(() => {
    const frame =
      requestAnimationFrame(calculate)

    // Recalculamos una segunda vez después
    // de la transición CSS.
    const timeout =
      window.setTimeout(
        calculate,
        360,
      )

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timeout)
    }
  }, [expanded])

  useEffect(() => {
    let resizeFrame = null

    function handleResize() {
      if (resizeFrame) {
        cancelAnimationFrame(
          resizeFrame,
        )
      }

      resizeFrame =
        requestAnimationFrame(calculate)
    }

    window.addEventListener(
      'resize',
      handleResize,
      {
        passive: true,
      },
    )

    // ResizeObserver es útil porque
    // el organigrama también cambia
    // sin cambiar el viewport.
    const observer =
      typeof ResizeObserver !==
      'undefined'
        ? new ResizeObserver(
            handleResize,
          )
        : null

    if (
      observer &&
      rootRef.current
    ) {
      observer.observe(
        rootRef.current,
      )
    }

    calculate()

    return () => {
      window.removeEventListener(
        'resize',
        handleResize,
      )

      observer?.disconnect()

      if (resizeFrame) {
        cancelAnimationFrame(
          resizeFrame,
        )
      }
    }
  }, [])

  return edges
}