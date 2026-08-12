import { useLiveTime } from '../useLiveTime'
import './StatusBar.css'

function StatusBar() {
  const time = useLiveTime()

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
