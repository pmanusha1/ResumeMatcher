import { useState } from "react";
import { Container, Box, Typography } from "@mui/material";
import Header from "./components/Header";
import UploadCard from "./components/UploadCard";
import JobDescriptionCard from "./components/JobDescriptionInput";
import ResultCard from "./components/ResultCard";

function App() {
  const [resumeInfo, setResumeInfo] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyzeResume = async () => {
    if (!resumeInfo || !jobDescription) return;

    try {
      setLoading(true);

      const response = await fetch("http://localhost:3000/matcher/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeId: resumeInfo.id,
          jobDescription,
        }),
      });

      const data = await response.json();
      setAnalysisResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Header />

      <Box
        display="grid"
        gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
        gap={4}
      >
        <UploadCard
          resumeInfo={resumeInfo}
          setResumeInfo={setResumeInfo}
        />

        <JobDescriptionCard
          jobDescription={jobDescription}
          setJobDescription={setJobDescription}
          onAnalyze={handleAnalyzeResume}
          loading={loading}
        />
      </Box>

      {!analysisResult && (
        <Typography
          textAlign="center"
          color="text.secondary"
          mt={6}
        >
          Upload your resume and paste a job description to analyze.
        </Typography>
      )}

      {analysisResult && (
        <Box mt={5}>
          <ResultCard result={analysisResult} />
        </Box>
      )}
    </Container>
  );
}

export default App;