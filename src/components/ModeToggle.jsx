import './ModeToggle.css'

function ModeToggle({ checked, onChange, offLabel, onLabel }) {
  return (
    <button
      type="button"
      className="mode-toggle"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
    >
      <span className="mode-toggle-label">{checked ? onLabel : offLabel}</span>
      <span className="mode-toggle-track">
        <span className="mode-toggle-knob" />
      </span>
    </button>
  )
}

export default ModeToggle
