import { useState } from 'react'
import OffWorkScreen from './OffWorkScreen'
import WorkModeScreen from './WorkModeScreen'
import ModeToggle from './ModeToggle'
import './AttentionApp.css'

function AttentionApp({ onGoHome, scenario }) {
  const [mode, setMode] = useState('offWork')

  const offWorkVariant = scenario === 2 ? 'something' : 'nothing'

  return (
    <div className="attention-app">
      <button type="button" className="attention-app-back" onClick={onGoHome}>
        ‹ Home
      </button>

      <div className="attention-app-body">
        {mode === 'offWork' ? (
          <OffWorkScreen variant={offWorkVariant} />
        ) : (
          <WorkModeScreen />
        )}
      </div>

      <div className="attention-app-footer">
        <ModeToggle
          checked={mode === 'work'}
          onChange={(checked) => setMode(checked ? 'work' : 'offWork')}
          offLabel="OFF WORK"
          onLabel="AT WORK"
        />
      </div>
    </div>
  )
}

export default AttentionApp
