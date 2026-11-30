import { JOB_STATUSES, STATUS_FILTER_OPTIONS } from "../constants/jobConstants";

function StatusSelect({
  value,
  onChange,
  includeAll = false,
  id,
  name,
  ariaLabel,
  className = ""
}) {
  const options = includeAll ? STATUS_FILTER_OPTIONS : JOB_STATUSES;

  return (
    <select
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      aria-label={ariaLabel}
      className={`status-select ${className}`.trim()}
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {includeAll && option === "All" ? "All Statuses" : option}
        </option>
      ))}
    </select>
  );
}

export default StatusSelect;

