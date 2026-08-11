import { useLayoutEffect, useRef, useState } from 'react'
import OffWorkScreen from './OffWorkScreen'
import WorkModeScreen from './WorkModeScreen'
import ModeToggle from './ModeToggle'
import './AttentionApp.css'

function AttentionApp({ onGoHome, scenario }) {
  const [mode, setMode] = useState('offWork')
  const [topOffset, setTopOffset] = useState(0)
  const bodyRef = useRef(null)
  const contentRef = useRef(null)

  const offWorkVariant = scenario === 2 ? 'something' : 'nothing'

  // Centers the collapsed content once per screen, then freezes that offset so
  // expanding an accordion inside it never re-triggers a recenter/shift.
  useLayoutEffect(() => {
    const bodyEl = bodyRef.current
    const contentEl = contentRef.current
    if (!bodyEl || !contentEl) return

    const style = getComputedStyle(bodyEl)
    const safeHeight = bodyEl.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)
    setTopOffset(Math.max(0, (safeHeight - contentEl.offsetHeight) / 2))
  }, [mode, offWorkVariant])

  return (
    <div className="attention-app">
      <button type="button" className="attention-app-back" onClick={onGoHome}>
        ‹ Home
      </button>

      <div className="attention-app-body" ref={bodyRef}>
        <div className="attention-app-content" ref={contentRef} style={{ marginTop: topOffset }}>
          {mode === 'offWork' ? (
            <OffWorkScreen variant={offWorkVariant} />
          ) : (
            <WorkModeScreen />
          )}
        </div>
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
