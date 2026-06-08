function ProgressBar({ value = 0, label = 'Progress' }) {
  const safeValue = Math.min(100, Math.max(0, Number(value) || 0));

  return (
    <div className="progress-block">
      <div className="progress-label">
        <span>{label}</span>
        <strong>{safeValue}%</strong>
      </div>
      <div className="progress-track" aria-label={`${label}: ${safeValue}%`}>
        <div className="progress-fill" style={{ width: `${safeValue}%` }} />
      </div>
    </div>
  );
}

export default ProgressBar;
