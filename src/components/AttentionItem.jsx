import './AttentionItem.css'

function AttentionItem({ title, subtitle, muted = false }) {
  return (
    <div className={`attention-item${muted ? ' attention-item-muted' : ''}`}>
      <div className="attention-item-title">{title}</div>
      {subtitle && <div className="attention-item-subtitle">{subtitle}</div>}
    </div>
  )
}

export default AttentionItem
