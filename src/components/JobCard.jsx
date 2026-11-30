import { useJobs } from "../context/JobContext";
import { ACTION_TYPES } from "../constants/jobConstants";
import StatusBadge from "./StatusBadge";
import StatusSelect from "./StatusSelect";

function JobCard({ job, setEditingJob }) {
  const { dispatch } = useJobs();

  const handleDelete = () => {
    dispatch({
      type: ACTION_TYPES.DELETE_JOB,
      payload: job.id
    });
  };

  const handleStatusChange = (e) => {
    dispatch({
      type: ACTION_TYPES.UPDATE_STATUS,
      payload: {
        id: job.id,
        status: e.target.value
      }
    });
  };

  const handleEdit = () => {
    setEditingJob(job);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="job-card">
      <div className="job-info">
        <div className="job-header-row">
          <h2>{job.company}</h2>
          <StatusBadge status={job.status} />
        </div>
        <p className="job-role">{job.role}</p>
      </div>

      <div className="job-actions">
        <StatusSelect
          value={job.status}
          onChange={handleStatusChange}
          ariaLabel={`Update status for ${job.company}`}
        />

        <button
          type="button"
          className="edit-btn"
          onClick={handleEdit}
        >
          Edit
        </button>

        <button
          type="button"
          className="delete-btn"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default JobCard;
