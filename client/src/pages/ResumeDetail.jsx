import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ResumeDetail() {
  const { id } = useParams();

  const [resume, setResume] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchResume();
  }, []);

  const fetchResume = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/auth/resume/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      setResume(data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!resume) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{resume.fileName}</h1>

      <p>
        <strong>ATS Score:</strong>{" "}
        {resume.atsScore}
      </p>

      <p>
        <strong>Uploaded:</strong>{" "}
        {new Date(
          resume.createdAt
        ).toLocaleString()}
      </p>

      <h2>Parsed Resume Text</h2>

      <div
        style={{
          border: "1px solid #ddd",
          padding: "15px",
          borderRadius: "8px",
          whiteSpace: "pre-wrap",
        }}
      >
        {resume.parsedText}
      </div>
    </div>
  );
}

export default ResumeDetail;