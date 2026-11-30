function StatusBadge({ status, className = "" }) {
  const statusClass = status ? status.toLowerCase() : "default";

  return (
    <span className={`status-badge status-badge--${statusClass} ${className}`.trim()}>
      {status}
    </span>
  );
}

export default StatusBadge;

