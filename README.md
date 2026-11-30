# Job Tracker

A simple and clean web app to keep track of your job applications in one place. Add new applications, edit their details, delete the ones you no longer need, and update the status as you move through the hiring process.

## Features

- **Add jobs**: save the company, role, and other application details
- **Edit jobs**: update any detail of an existing application
- **Delete jobs**: remove applications you no longer want to track
- **Update status**: move a job through stages like Applied, Interview, Offer, or Rejected
- **Multiple pages**: smooth navigation with client-side routing

## Tech Stack

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- React Router
- React Context API for state management
- CSS for styling

## Project Structure

```
job-tracker/
├── public/
├── src/
│   ├── components/    # Reusable UI components (e.g. NavBar)
│   ├── constants/     # Shared constant values
│   ├── context/       # Global state (Context API)
│   ├── pages/         # Application pages
│   ├── Routing/       # App routes
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm

### Installation

1. Clone the repository

   ```bash
   git clone https://github.com/YOUR-USERNAME/job-tracker.git
   ```

2. Go into the project folder

   ```bash
   cd job-tracker
   ```

3. Install dependencies

   ```bash
   npm install
   ```

4. Create a `.env` file in the root folder and add any required variables

   ```env
   VITE_API_URL=your_api_url_here
   ```

5. Start the development server

   ```bash
   npm run dev
   ```

6. Open the URL shown in your terminal (usually `http://localhost:5173`)

## Available Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the development server      |
| `npm run build`   | Create a production build         |
| `npm run preview` | Preview the production build      |
| `npm run lint`    | Run ESLint to check code quality  |

## How to Use

1. **Add a job**: click the add button, fill in the details, and save.
2. **Edit a job**: open an existing job, change the details, and save.
3. **Update status**: change the status as your application progresses.
4. **Delete a job**: remove an application you no longer need.

## Future Improvements

- Search and filter jobs by status
- Sort by date applied
- Dark mode
- Dashboard with application statistics

## Author

Made by **YOUR NAME**
GitHub: [@saimahesh-375](https://github.com/saimahesh-375)
