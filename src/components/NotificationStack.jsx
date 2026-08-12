import { notificationStack } from '../mockData'
import { useLiveTime } from '../useLiveTime'
import './NotificationStack.css'

function NotificationStack() {
  const time = useLiveTime()

  return (
    <div className="notification-stack-overlay">
      <div className="notification-stack-time">{time}</div>
      <div className="notification-stack-count">{notificationStack.length} notifications</div>

      <div className="notification-stack-list">
        {notificationStack.map((n, i) => (
          <div key={i} className="notification-stack-card" style={{ '--i': i }}>
            <span className="notification-stack-card-dot" aria-hidden="true" />
            <div className="notification-stack-card-body">
              <div className="notification-stack-card-app">
                {n.app} · {n.team}
              </div>
              <div className="notification-stack-card-message">{n.message}</div>
              <div className="notification-stack-card-time">{n.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default NotificationStack
