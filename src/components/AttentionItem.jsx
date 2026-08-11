import './AttentionItem.css'

function AttentionItem({ dot = 'gray', title, subtitle, muted = false }) {
  return (
    <div className={`attention-item${muted ? ' attention-item-muted' : ''}`}>
      <span className={`attention-item-dot attention-item-dot-${dot}`} />
      <div className="attention-item-text">
        <div className="attention-item-title">{title}</div>
        {subtitle && <div className="attention-item-subtitle">{subtitle}</div>}
      </div>
    </div>
  )
}

export default AttentionItem
