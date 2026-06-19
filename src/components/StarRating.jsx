export default function StarRating({ value, onChange, label = "Rate your confidence" }) {
  return (
    <div style={{ textAlign: 'center' }}>
      {label && (
        <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: '0.75rem' }}>{label}</p>
      )}
      <div className="stars-row">
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className={`star ${value >= n ? 'lit' : ''}`}
            onClick={() => onChange(n)}
            role="button"
            aria-label={`${n} star${n > 1 ? 's' : ''}`}
          >
            ⭐
          </span>
        ))}
      </div>
    </div>
  )
}
