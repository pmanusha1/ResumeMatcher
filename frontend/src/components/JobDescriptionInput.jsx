import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  CircularProgress,
} from "@mui/material";
import DescriptionIcon from "@mui/icons-material/Description";

export default function JobDescriptionCard({
  jobDescription,
  setJobDescription,
  onAnalyze,
  loading,
}) {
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
          <DescriptionIcon sx={{ mr: 1 }} />
          Job Description
        </Typography>

        <Stack spacing={2}>
          <TextField
            multiline
            rows={6}
            fullWidth
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />

          <Button
            variant="contained"
            onClick={onAnalyze}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : "Analyze"}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}