import { notificationStack } from '../mockData'
import './NotificationStack.css'

function NotificationStack() {
  return (
    <div className="notification-stack-overlay">
      <div className="notification-stack-time">9:41</div>
      <div className="notification-stack-count">{notificationStack.length} notifications</div>

      <div className="notification-stack-list">
        {notificationStack.map((n, i) => (
          <div key={i} className="notification-stack-card">
            <div className="notification-stack-card-app">{n.app} · {n.team}</div>
            <div className="notification-stack-card-message">{n.message}</div>
            <div className="notification-stack-card-time">{n.time}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default NotificationStack
