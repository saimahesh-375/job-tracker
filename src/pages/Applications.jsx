import { useState, useRef } from "react";
import { useJobs } from "../context/JobContext";
import JobForm from "../components/JobForm";
import JobCard from "../components/JobCard";
import StatusSelect from "../components/StatusSelect";

function Applications() {
  const { jobs } = useJobs();
  const searchRef = useRef(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [editingJob, setEditingJob] = useState(null);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
    if (searchRef.current) {
      searchRef.current.focus();
    }
  };

  return (
    <div className="applications-page">
      <div className="page-header">
        <h1>Job Application Tracker</h1>
        <p className="page-subtitle">
          Add, edit, track, and update all your job applications in one place.
        </p>
      </div>

      <JobForm
        key={editingJob ? editingJob.id : "new"}
        editingJob={editingJob}
        setEditingJob={setEditingJob}
      />

      <div className="applications-controls">
        <div className="controls-search">
          <input
            ref={searchRef}
            type="text"
            placeholder="Search company or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => setSearch("")}
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <div className="controls-filter">
          <StatusSelect
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            includeAll={true}
            ariaLabel="Filter applications by status"
          />
        </div>

        <span className="results-count">
          Showing {filteredJobs.length} of {jobs.length} applications
        </span>
      </div>

      <div className="applications-list">
        {filteredJobs.length === 0 ? (
          <div className="empty-results">
            <p>
              {jobs.length === 0
                ? "No applications recorded yet. Add your first job above!"
                : "No applications match your current filters."}
            </p>
            {(search || statusFilter !== "All") && (
              <button
                type="button"
                className="secondary-btn"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              setEditingJob={setEditingJob}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Applications;
