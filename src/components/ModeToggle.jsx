import './ModeToggle.css'

function ModeToggle({ checked, onChange, offLabel, onLabel }) {
  return (
    <div className="mode-toggle" role="group" aria-label="Work mode">
      <span className={`mode-toggle-thumb${checked ? ' mode-toggle-thumb-right' : ''}`} aria-hidden="true" />
      <button
        type="button"
        className={`mode-toggle-option${!checked ? ' active' : ''}`}
        aria-pressed={!checked}
        onClick={() => onChange(false)}
      >
        {offLabel}
      </button>
      <button
        type="button"
        className={`mode-toggle-option${checked ? ' active' : ''}`}
        aria-pressed={checked}
        onClick={() => onChange(true)}
      >
        {onLabel}
      </button>
    </div>
  )
}

export default ModeToggle
