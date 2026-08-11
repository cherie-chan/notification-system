import './ModeToggle.css'

function ModeToggle({ checked, onChange, offLabel, onLabel }) {
  return (
    <label className="mode-toggle">
      <span className="mode-toggle-label">{checked ? onLabel : offLabel}</span>
      <span className="mode-toggle-switch">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className="mode-toggle-track">
          <span className="mode-toggle-knob" />
        </span>
      </span>
    </label>
  )
}

export default ModeToggle
