import './ScenarioSwitcher.css'

// 0 = flooded with notifications, 1 = normal (nothing needs attention), 2 = exception (something needs attention)
const SCENARIOS = [0, 1, 2]

function ScenarioSwitcher({ scenario, onScenarioChange }) {
  return (
    <div className="scenario-switcher">
      {SCENARIOS.map((n) => (
        <button
          key={n}
          type="button"
          className={`scenario-switcher-btn${scenario === n ? ' active' : ''}`}
          onClick={() => onScenarioChange(n)}
        >
          {n}
        </button>
      ))}
    </div>
  )
}

export default ScenarioSwitcher
