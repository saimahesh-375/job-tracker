import { createContext, useContext, useEffect, useReducer } from "react";
import { ACTION_TYPES } from "../constants/jobConstants";

// eslint-disable-next-line react-refresh/only-export-components
export const JobContext = createContext(null);

function jobReducer(state, action) {
  switch (action.type) {
    case ACTION_TYPES.ADD_JOB:
      return [...state, action.payload];

    case ACTION_TYPES.DELETE_JOB:
      return state.filter((job) => job.id !== action.payload);

    case ACTION_TYPES.EDIT_JOB:
      return state.map((job) => {
        if (job.id === action.payload.id) {
          return {
            ...job,
            company: action.payload.company,
            role: action.payload.role
          };
        }
        return job;
      });

    case ACTION_TYPES.UPDATE_STATUS:
      return state.map((job) => {
        if (job.id === action.payload.id) {
          return {
            ...job,
            status: action.payload.status
          };
        }
        return job;
      });

    default:
      return state;
  }
}

export function JobProvider({ children }) {
  const [jobs, dispatch] = useReducer(jobReducer, [], () => {
    try {
      const savedJobs = localStorage.getItem("jobs");
      return savedJobs ? JSON.parse(savedJobs) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  return (
    <JobContext.Provider value={{ jobs, dispatch }}>
      {children}
    </JobContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useJobs() {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error("useJobs must be used within a JobProvider");
  }
  return context;
}
