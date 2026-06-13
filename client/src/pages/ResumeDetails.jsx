import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ResumeDetails() {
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

      <h3>ATS Score: {resume.atsScore}</h3>

      <h3>
        Uploaded:
        {" "}
        {new Date(
          resume.createdAt
        ).toLocaleString()}
      </h3>

      <hr />

      <h2>Parsed Resume Text</h2>

      <pre
        style={{
          whiteSpace: "pre-wrap",
        }}
      >
        {resume.parsedText}
      </pre>
    </div>
  );
}

export default ResumeDetails;