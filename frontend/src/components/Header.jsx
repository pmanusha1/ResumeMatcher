import { Typography, Box } from "@mui/material";

export default function Header() {
  return (
    <Box textAlign="center" mb={5}>
      <Typography variant="h3" fontWeight={700}>
        Resume Matcher
      </Typography>
      <Typography color="text.secondary">
        Analyze how well your resume matches a job description
      </Typography>
    </Box>
  );
}