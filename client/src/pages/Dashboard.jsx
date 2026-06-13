import {BarChart,Bar,XAxis,YAxis, Tooltip,ResponsiveContainer,} from "recharts";


import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("ats");
  const [feedback, setFeedback] = useState([]);
  const [feedbackText, setFeedbackText] = useState("");
  const navigate = useNavigate();
  const [resumeText, setResumeText] = useState("");
  const [atsScore, setAtsScore] = useState(null);

const [geminiFeedback, setGeminiFeedback] = useState("");
const [loadingFeedback, setLoadingFeedback] = useState(false);

  const [jobResumeText, setJobResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");

  const [matchScore, setMatchScore] = useState(null);
  const [missingSkills, setMissingSkills] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  const [resumeFile, setResumeFile] = useState(null);
  const [resumeHistory, setResumeHistory] = useState([]);

  const token = localStorage.getItem("token") || "";

  const totalResumes = resumeHistory.length;

  const highestATS =
    resumeHistory.length > 0
      ? Math.max(
          ...resumeHistory.map(
            (resume) => resume.atsScore || 0
          )
        )
      : 0;

  const averageATS =
    resumeHistory.length > 0
      ? Math.round(
          resumeHistory.reduce(
            (sum, resume) =>
              sum + (resume.atsScore || 0),
            0
          ) / resumeHistory.length
        )
      : 0;
      const chartData = resumeHistory.map(
  (resume, index) => ({
    name: `Resume ${index + 1}`,
    score: resume.atsScore || 0,
  })
);

  useEffect(() => {
    fetchResumeHistory();
  }, []);
  const deleteResume = async (id) => {
  try {
    const res = await fetch(
      `http://localhost:5000/api/auth/resume/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();

    alert(data.message);

    fetchResumeHistory();
  } catch (error) {
    console.error(error);
  }
};

  const fetchResumeHistory = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/auth/my-resumes",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (Array.isArray(data)) {
        setResumeHistory(data);
      }
    } catch (error) {
      console.error(error);
    }
  };
const getGeminiFeedback = async () => {
  try {
    setLoadingFeedback(true);

    const res = await fetch(
      "http://localhost:5000/api/auth/gemini-feedback",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          text: feedbackText,
        }),
      }
    );

    const data = await res.json();

    setGeminiFeedback(data.feedback || "");
  } catch (error) {
    console.error(error);
    alert("Failed to get AI feedback");
  } finally {
    setLoadingFeedback(false);
  }
};

  const checkATS = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/auth/ats-test",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            text: resumeText,
          }),
        }
      );

      const data = await res.json();

      setAtsScore(data.atsScore);
    } catch (err) {
      console.error(err);
      setAtsScore(0);
    }
  };

  const checkJobMatch = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/auth/job-match",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            resumeText: jobResumeText,
            jobDescription,
          }),
        }
      );

      const data = await res.json();

      setMatchScore(data.matchScore);
      setMissingSkills(data.missingSkills || []);
      setSuggestions(data.suggestions || []);
    } catch (err) {
      console.error(err);
      setMatchScore(0);
      setMissingSkills([]);
      setSuggestions([]);
    }
  };

  const uploadResume = async () => {
    if (!resumeFile) {
      alert("Please select a PDF file");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("resume", resumeFile);

      const res = await fetch(
        "http://localhost:5000/api/auth/upload-resume",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await res.json();

      setAtsScore(data.atsScore);

      setGeminiFeedback(data.geminiFeedback || "");

      fetchResumeHistory();

      alert(data.message);
    } catch (error) {
      console.error(error);
      alert("Upload Failed");
    }
  };

const logout = () => {
  localStorage.removeItem("token");
  navigate("/login");
};

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* SIDEBAR */}
      <div
        style={{
          width: "220px",
          background: "#111827",
          color: "white",
          padding: "20px",
        }}
      >
        <h2>AI Resume</h2>

        <button
          style={{ marginBottom: "10px", width: "100%" }}
          onClick={() => setActiveTab("ats")}
        >
          ATS Checker
        </button>

        <button
          style={{ marginBottom: "10px", width: "100%" }}
          onClick={() => setActiveTab("job")}
        >
          Job Match
        </button>

        <hr style={{ margin: "20px 0" }} />

        <button
          onClick={logout}
          style={{
            background: "red",
            color: "white",
            width: "100%",
            padding: "10px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      {/* MAIN LAYOUT */}
      <div
        style={{
          flex: 1,
          display: "flex",
          gap: "20px",
          padding: "20px",
        }}
      >
        {/* LEFT CONTENT */}
        <div style={{ flex: 3 }}>
          <h1>Dashboard</h1>

          {/* RESUME HISTORY */}
          <div className="card">
            <h2>My Uploaded Resumes</h2>

            {resumeHistory.length === 0 ? (
              <p>No resumes uploaded yet</p>
            ) : (
              resumeHistory.map((resume) => (
                <div
                  key={resume._id}
                  style={{
                    borderBottom: "1px solid #ddd",
                    padding: "10px 0",
                  }}
                >
                <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  }}
>
  <div>
    <strong
      style={{
        cursor: "pointer",
        color: "#2563eb",
      }}
      onClick={() =>
        navigate(`/resume/${resume._id}`)
      }
    >
      {resume.fileName}
    </strong>

    <br />

    <button
      onClick={() =>
        window.open(
          `http://localhost:5000/uploads/${resume.fileName}`,
          "_blank"
        )
      }
      style={{
        marginTop: "5px",
      }}
    >
      Download PDF
    </button>
  </div>

  <button
    onClick={() =>
      deleteResume(resume._id)
    }
  >
    Delete
  </button>
</div>

<p>ATS Score: {resume.atsScore}</p>
                </div>
              ))
            )}
          </div>

          {/* UPLOAD */}
          <div className="card">
            <h2>Upload Resume PDF</h2>

            <input
              type="file"
              accept=".pdf"
              onChange={(e) =>
                setResumeFile(e.target.files[0])
              }
            />

            <br />
            <br />

            <button onClick={uploadResume}>
              Upload Resume
            </button>

            <br />
            <br />

            {atsScore !== null && (
              <h3>ATS Score: {atsScore}</h3>
            )}
            {geminiFeedback && (
  <div
    style={{
      marginTop: "15px",
      padding: "10px",
      border: "1px solid #ddd",
      borderRadius: "8px",
      whiteSpace: "pre-wrap",
    }}
  >
    <h3>AI Analysis</h3>
    {geminiFeedback}
  </div>
)}
          </div>

          {/* ATS */}
          {activeTab === "ats" && (
            <div className="card">
              <h2>ATS Score Checker</h2>

              <textarea
                placeholder="Paste Resume..."
                value={resumeText}
                onChange={(e) =>
                  setResumeText(e.target.value)
                }
              />

              <br />
              <br />

              <button onClick={checkATS}>
                Check ATS
              </button>

              {atsScore !== null && (
                <h3>ATS Score: {atsScore}%</h3>
              )}
            </div>
          )}
<div className="card">
  <h2>🤖 Gemini AI Resume Review</h2>

  <textarea
    rows="10"
    placeholder="Paste Resume Text Here..."
    value={feedbackText}
    onChange={(e) =>
      setFeedbackText(e.target.value)
    }
  />

  <br />
  <br />

  <button onClick={getGeminiFeedback}>
    {loadingFeedback
      ? "Analyzing..."
      : "Analyze Resume"}
  </button>

  <br />
  <br />

  {geminiFeedback && (
    <div
      style={{
        whiteSpace: "pre-wrap",
        padding: "15px",
        border: "1px solid #ddd",
        borderRadius: "8px",
      }}
    >
      {geminiFeedback}
    </div>
  )}
</div>

          {/* JOB MATCH */}
          {activeTab === "job" && (
            <div className="card">
              <h2>Job Match Checker</h2>

              <textarea
                placeholder="Resume..."
                value={jobResumeText}
                onChange={(e) =>
                  setJobResumeText(e.target.value)
                }
              />

              <br />
              <br />

              <textarea
                placeholder="Job Description..."
                value={jobDescription}
                onChange={(e) =>
                  setJobDescription(e.target.value)
                }
              />

              <br />
              <br />

              <button onClick={checkJobMatch}>
                Check Match
              </button>

              {matchScore !== null && (
                <>
                  <h3>Match Score: {matchScore}%</h3>

                  <p>
                    Missing Skills:{" "}
                    {missingSkills.length > 0
                      ? missingSkills.join(", ")
                      : "None"}
                  </p>

                  <h3>AI Suggestions</h3>

                  {suggestions.length > 0 ? (
                    suggestions.map((item, index) => (
                      <div
                        key={index}
                        style={{
                          padding: "10px",
                          marginBottom: "10px",
                          border: "1px solid #ddd",
                          borderRadius: "8px",
                        }}
                      >
                        <strong>{item.skill}</strong>
                        <p>{item.advice}</p>
                      </div>
                    ))
                  ) : (
                    <p>No suggestions available</p>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* RIGHT PANEL */}
        <div style={{ flex: 1 }}>
          <div className="card">
            <h2>Statistics</h2>

            <p>
              <strong>Total Resumes:</strong>{" "}
              {totalResumes}
            </p>

            <p>
              <strong>Highest ATS:</strong>{" "}
              {highestATS}
            </p>

            <p>
              <strong>Average ATS:</strong>{" "}
              {averageATS}
            </p>
          </div>

          <div className="card">
            <h2>Latest ATS Score</h2>

            <h1>
              {atsScore !== null ? atsScore : 0}%
            </h1>
          </div>
          <div className="card">
  <h2>ATS Analytics</h2>

  <ResponsiveContainer
    width="100%"
    height={250}
  >
    <BarChart data={chartData}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="score" />
    </BarChart>
  </ResponsiveContainer>
</div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;