import { useState } from "react";
import { useJobs } from "../context/JobContext";
import { ACTION_TYPES, DEFAULT_JOB_STATUS } from "../constants/jobConstants";

function JobForm({ editingJob, setEditingJob }) {
  const [company, setCompany] = useState(editingJob ? editingJob.company : "");
  const [role, setRole] = useState(editingJob ? editingJob.role : "");

  const { dispatch } = useJobs();

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedCompany = company.trim();
    const trimmedRole = role.trim();

    if (!trimmedCompany || !trimmedRole) {
      alert("Please enter both company name and job role.");
      return;
    }

    if (editingJob) {
      dispatch({
        type: ACTION_TYPES.EDIT_JOB,
        payload: {
          id: editingJob.id,
          company: trimmedCompany,
          role: trimmedRole
        }
      });
      setEditingJob(null);
    } else {
      const newJob = {
        id: Date.now(),
        company: trimmedCompany,
        role: trimmedRole,
        status: DEFAULT_JOB_STATUS
      };

      dispatch({
        type: ACTION_TYPES.ADD_JOB,
        payload: newJob
      });
    }

    setCompany("");
    setRole("");
  };

  const handleCancel = () => {
    setEditingJob(null);
    setCompany("");
    setRole("");
  };

  return (
    <form className="job-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Company Name (e.g. Google)"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <input
        type="text"
        placeholder="Job Role (e.g. Frontend Engineer)"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <div className="form-actions">
        <button type="submit" className="primary-btn">
          {editingJob ? "Save Changes" : "Add Application"}
        </button>

        {editingJob && (
          <button type="button" className="secondary-btn" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default JobForm;
