import { useMemo, useState } from 'react'
import { organization } from '../data/organization.js'

function flattenOrganization(node) {
  return [
    node,
    ...(node.children ?? []).flatMap(flattenOrganization),
  ]
}

function Organization() {
  const allNodes = useMemo(
    () => flattenOrganization(organization),
    [],
  )

  const [selectedId, setSelectedId] = useState(organization.id)

  const [expanded, setExpanded] = useState(() =>
    Object.fromEntries(
      organization.children.map(node => [node.id, true]),
    ),
  )

  const selected =
    allNodes.find(node => node.id === selectedId) ??
    organization

  const coordinators = organization.children

  const allExpanded = coordinators.every(
    coordinator => expanded[coordinator.id],
  )

  const allCollapsed = coordinators.every(
    coordinator => !expanded[coordinator.id],
  )

  function toggleBranch(id) {
    setExpanded(current => ({
        ...current,
        [id]: !current[id],
    }))
    }

  function expandAll() {
    setExpanded(
      Object.fromEntries(
        coordinators.map(coordinator => [
          coordinator.id,
          true,
        ]),
      ),
    )
  }

  function collapseAll() {
    setExpanded(
      Object.fromEntries(
        coordinators.map(coordinator => [
          coordinator.id,
          false,
        ]),
      ),
    )
  }

  function selectNode(node) {
    setSelectedId(node.id)
  }

  return (
    <section
      className="section org"
      id="organigrama"
      aria-labelledby="org-title"
    >
      <div className="org__aura" aria-hidden="true" />

      <div className="container">
        <div className="section-heading section-heading--left section-heading--light">
          <p
            className="reveal eyebrow"
            style={{ '--reveal-delay': '20ms' }}
          >
            <span className="eyebrow__dot" aria-hidden="true" />
            Estructura · Cómo nos organizamos
          </p>

          <h2
            className="reveal section-title"
            id="org-title"
            style={{ '--reveal-delay': '80ms' }}
          >
            Un equipo pequeño.
            <br />
            Una estructura clara.
          </h2>

          <p
            className="reveal section-copy"
            style={{ '--reveal-delay': '140ms' }}
          >
            Cada rol tiene un propósito y un responsable. Explora
            el organigrama, descubre las funciones de cada cargo y
            entiende cómo se conecta el trabajo del taller.
          </p>
        </div>

        <div
          className="reveal org__toolbar"
          style={{ '--reveal-delay': '100ms' }}
        >
          <div className="org__toolbar-meta">
            <span className="org__count">
              {allNodes.length} cargos
            </span>

            <span className="org__count">
              {coordinators.length} coordinaciones
            </span>

            <span className="org__count org__count--accent">
              1 dirección
            </span>
          </div>

          <div className="org__toolbar-actions">
            <button
              className="btn btn--glass btn--sm"
              type="button"
              onClick={expandAll}
              disabled={allExpanded}
            >
              <PlusIcon />
              Expandir todo
            </button>

            <button
              className="btn btn--glass btn--sm"
              type="button"
              onClick={collapseAll}
              disabled={allCollapsed}
            >
              <MinusIcon />
              Contraer todo
            </button>
          </div>
        </div>

        <div className="org__chart-shell">

          {/* DESKTOP */}

          <div
            className="org-desktop"
            role="tree"
            aria-label="Organigrama de Mr. Fix-it"
          >
            <div className="org-root-row">
              <OrgNode
                node={organization}
                selected={selectedId === organization.id}
                onSelect={() => selectNode(organization)}
                variant="desktop"
              />
            </div>

            <div className="org-coord-row">
              {coordinators.map(coordinator => (
                <div
                  className="org-branch"
                  key={coordinator.id}
                >
                  <OrgNode
                    node={coordinator}
                    selected={selectedId === coordinator.id}
                    expanded={expanded[coordinator.id]}
                    onSelect={() => selectNode(coordinator)}
                    onToggle={() =>
                      toggleBranch(coordinator.id)
                    }
                    variant="desktop"
                  />

                  <div
                    className={`org-children ${
                      expanded[coordinator.id]
                        ? ''
                        : 'is-collapsed'
                    }`}
                  >
                    <div className="org-children-inner">
                      {expanded[coordinator.id] &&
                        coordinator.children?.map(child => (
                          <OrgNode
                            key={child.id}
                            node={child}
                            selected={selectedId === child.id}
                            onSelect={() => selectNode(child)}
                            compact
                            variant="desktop"
                          />
                        ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* MOBILE */}

          <div
            className="org-mobile"
            role="tree"
            aria-label="Organigrama de Mr. Fix-it, vista vertical"
          >
            <MobileBranch
              node={organization}
              depth={0}
              selectedId={selectedId}
              expanded={expanded}
              onSelect={selectNode}
              onToggle={toggleBranch}
            />
          </div>
        </div>

        <div
          className="reveal org__detail-wrap"
          style={{ '--reveal-delay': '80ms' }}
        >
          <OrgDetail node={selected} />
        </div>

        <p className="org__help">
          <HandIcon />
          Toca o pasa el cursor sobre un nodo para explorar su
          estructura. En escritorio, un clic en una coordinación
          permite expandir o contraer sus auxiliares.
        </p>
      </div>
    </section>
  )
}

function OrgNode({
  node,
  selected,
  expanded,
  onSelect,
  onToggle,
  compact = false,
  variant,
}) {
  const hasChildren = Boolean(node.children?.length)

  function handleClick() {
    onSelect()

    if (hasChildren && node.type === 'coordinator') {
      onToggle?.()
    }
  }

  return (
    <button
      type="button"
      className={[
        'org-node',
        `org-node--${node.type}`,
        `org-node--${variant}`,
        compact ? 'org-node--compact' : '',
        selected ? 'is-selected' : '',
      ].join(' ')}
      role="treeitem"
      aria-selected={selected}
      aria-expanded={
        hasChildren ? Boolean(expanded) : undefined
      }
      onClick={handleClick}
      data-node-id={node.id}
    >
      <span className="org-node__glow" aria-hidden="true" />

      <span
        className={`org-avatar org-avatar--${node.type} org-avatar--md`}
        aria-hidden="true"
      >
        {node.initials}
      </span>

      <span className="org-node__content">
        <span className="org-node__level">
          {node.level}
        </span>

        <strong>{node.name}</strong>

        {node.role && (
          <span className="org-node__role">
            {node.role}
          </span>
        )}
      </span>

      {hasChildren && node.type === 'coordinator' && (
        <span
          className={`org-node__toggle ${
            expanded ? '' : 'is-collapsed'
          }`}
          aria-hidden="true"
        >
          <ChevronIcon />
        </span>
      )}

      <span className="visually-hidden">
        Ver funciones del cargo.
      </span>

      <span
        className={`org-node__accent org-node__accent--${
          node.type === 'director'
            ? 'red'
            : node.type === 'coordinator'
              ? 'blue'
              : 'gray'
        }`}
        aria-hidden="true"
      />
    </button>
  )
}

function MobileBranch({
  node,
  depth,
  selectedId,
  expanded,
  onSelect,
  onToggle,
}) {
  const hasChildren = Boolean(node.children?.length)

  const branchExpanded =
    node.type === 'director'
      ? true
      : Boolean(expanded[node.id])

  return (
    <div
      className={`org-mobile-branch org-mobile-branch--depth-${depth}`}
    >
      <OrgNode
        node={node}
        selected={selectedId === node.id}
        expanded={branchExpanded}
        onSelect={() => onSelect(node)}
        onToggle={
          node.type === 'coordinator'
            ? () => onToggle(node.id)
            : undefined
        }
        variant="mobile"
      />

      {hasChildren && branchExpanded && (
        <div className="org-mobile-children">
          <div className="org-mobile-children-inner">
            {node.children.map(child => (
              <MobileBranch
                key={child.id}
                node={child}
                depth={depth + 1}
                selectedId={selectedId}
                expanded={expanded}
                onSelect={onSelect}
                onToggle={onToggle}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function OrgDetail({ node }) {
  return (
    <aside
      className="org-detail"
      aria-label={`Funciones de ${node.name}`}
    >
      <div className="org-detail__header">
        <span
          className={`org-avatar org-avatar--${node.type} org-avatar--lg`}
          aria-hidden="true"
        >
          {node.initials}
        </span>

        <div>
          <p className="org-detail__eyebrow">
            {node.level} · Funciones del cargo
          </p>

          <h3>{node.name}</h3>

          {node.role && (
            <p className="org-detail__role">
              {node.role}
            </p>
          )}
        </div>
      </div>

      <ul className="org-detail__functions">
        {node.functions.map(item => (
          <li key={item}>
            <span className="org-detail__check">
              <CheckIcon />
            </span>
            {item}
          </li>
        ))}
      </ul>

      <p className="org-detail__hint">
        <GridIcon />
        Explora los nodos para conocer cada rol.
      </p>
    </aside>
  )
}

function PlusIcon() {
  return (
    <BaseIcon size={15}>
      <path d="M12 5v14M5 12h14" />
    </BaseIcon>
  )
}

function MinusIcon() {
  return (
    <BaseIcon size={15}>
      <path d="M5 12h14" />
    </BaseIcon>
  )
}

function ChevronIcon() {
  return (
    <BaseIcon size={16}>
      <path d="m6 9 6 6 6-6" />
    </BaseIcon>
  )
}

function CheckIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="icon"
      aria-hidden="true"
    >
      <path d="m4.5 12.5 4.7 4.7L19.5 6.8" />
    </svg>
  )
}

function GridIcon() {
  return (
    <BaseIcon size={15}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </BaseIcon>
  )
}

function HandIcon() {
  return (
    <BaseIcon size={17}>
      <path d="M7.2 12V5.5a1.7 1.7 0 0 1 3.4 0V11M10.6 10.8V4.2a1.7 1.7 0 0 1 3.4 0v6.6M14 10.9V5.6a1.7 1.7 0 1 1 3.4 0V13" />
      <path d="M17.4 10.2a1.7 1.7 0 0 1 3.4 0v3.1c0 4.3-2.8 7.7-7 7.7h-.8a6.2 6.2 0 0 1-4.4-1.8L5 15.6a1.8 1.8 0 0 1 2.5-2.6l2 1.9" />
    </BaseIcon>
  )
}

function BaseIcon({ children, size }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="icon"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export default Organization