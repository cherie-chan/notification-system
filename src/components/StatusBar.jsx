import { useEffect, useState } from 'react'
import './StatusBar.css'

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
}

function StatusBar() {
  const [time, setTime] = useState(() => formatTime(new Date()))

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime(new Date())), 15000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="status-bar" aria-hidden="true">
      <span className="status-bar-time">{time}</span>
      <span className="status-bar-signal">
        <span className="status-bar-bar" style={{ '--h': '40%' }} />
        <span className="status-bar-bar" style={{ '--h': '60%' }} />
        <span className="status-bar-bar" style={{ '--h': '80%' }} />
        <span className="status-bar-bar" style={{ '--h': '100%' }} />
      </span>
    </div>
  )
}

export default StatusBar
