// Anchors stay in document flow, independent of the sticky visual layer.
export function Scene({ name, children }) {
  return (
    <div className="scene" id={name} data-scene={name} tabIndex={-1}>
      <div className="scene-layer">
        <div className="scene-surface">
          <div className="silk" aria-hidden="true" />
          {children}
        </div>
      </div>
    </div>
  )
}

export function Title({ id, children }) {
  return (
    <h2 id={id + '-title'} className="scene-title">
      <span className="title-text">{children}<span className="period">.</span></span>
    </h2>
  )
}
