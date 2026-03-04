import { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
} from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";

export default function UploadCard({ resumeInfo, setResumeInfo }) {
  const [file, setFile] = useState(null);

  const handleUploadFile = async () => {
    if (!file) return alert("Select a file");

    const formData = new FormData();
    formData.append("resume", file);

    const response = await fetch("http://localhost:3000/resume/upload", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    setResumeInfo({
      id: data.resumeId,
      fileName: data.fileName,
      uploadedAt: data.uploadedAt,
    });
  };

  return (
    <Card
      elevation={3}
      sx={{
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 6,
        },
      }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          <UploadFileIcon sx={{ mr: 1 }} />
          Upload Resume
        </Typography>

        {!resumeInfo ? (
          <Stack spacing={2}>
            <Button variant="outlined" component="label">
              Choose File
              <input
                hidden
                type="file"
                onChange={(e) => setFile(e.target.files[0])}
              />
            </Button>

            <Button
              variant="contained"
              disabled={!file}
              onClick={handleUploadFile}
            >
              Upload
            </Button>
          </Stack>
        ) : (
          <Stack spacing={1}>
            <Typography fontWeight={600}>
              {resumeInfo.fileName}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {new Date(resumeInfo.uploadedAt).toLocaleString()}
            </Typography>

            <Button
              color="error"
              variant="outlined"
              onClick={() => setResumeInfo(null)}
            >
              Remove
            </Button>
          </Stack>
        )}
      </CardContent>
    </Card>
  );
}