const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// -------------------- DATA (IN-MEMORY) --------------------
let jobs = [
  { id: 1, title: "Frontend Developer", company: "TechCorp", location: "Manila" },
  { id: 2, title: "Backend Developer", company: "DevSolutions", location: "Quezon City" }
];

let applications = [
  // { id: 1, jobId: 1, name: "John Doe", email: "john@gmail.com" }
];

// -------------------- JOB ROUTES --------------------

// Get all jobs
app.get("/jobs", (req, res) => {
  res.json(jobs);
});

// Get single job
app.get("/jobs/:id", (req, res) => {
  const job = jobs.find(j => j.id == req.params.id);
  if (!job) return res.status(404).json({ message: "Job not found" });
  res.json(job);
});

// Create a job
app.post("/jobs", (req, res) => {
  const { title, company, location } = req.body;

  const newJob = {
    id: jobs.length + 1,
    title,
    company,
    location
  };

  jobs.push(newJob);
  res.json({ message: "Job created", job: newJob });
});

// -------------------- APPLICATION ROUTES --------------------

// Apply for a job
app.post("/apply/:jobId", (req, res) => {
  const jobId = parseInt(req.params.jobId);
  const job = jobs.find(j => j.id === jobId);

  if (!job) return res.status(404).json({ message: "Job not found" });

  const { name, email } = req.body;

  const newApplication = {
    id: applications.length + 1,
    jobId,
    name,
    email
  };

  applications.push(newApplication);

  res.json({
    message: "Application submitted successfully",
    application: newApplication
  });
});

// Get applications for a job
app.get("/jobs/:id/applications", (req, res) => {
  const jobId = parseInt(req.params.id);

  const jobApps = applications.filter(app => app.jobId === jobId);

  res.json(jobApps);
});

// -------------------- SERVER --------------------
app.listen(PORT, () => {
  console.log(`Job Board API running on http://localhost:${PORT}`);
});