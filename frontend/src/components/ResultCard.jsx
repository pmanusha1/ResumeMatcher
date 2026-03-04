import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  Stack,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

export default function ResultCard({ result }) {
  const scoreColor =
    result.matchScore >= 80
      ? "success.main"
      : result.matchScore >= 60
      ? "warning.main"
      : "error.main";

  return (
    <Card elevation={5}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Analysis Result
        </Typography>

        <Box mb={3}>
          <Typography variant="h4" fontWeight={700} color={scoreColor}>
            {result.matchScore}%
          </Typography>

          <LinearProgress
            variant="determinate"
            value={result.matchScore}
            sx={{
              height: 12,
              borderRadius: 6,
              mt: 1,
            }}
          />
        </Box>

        <Stack spacing={3}>
          <Box>
            <Typography fontWeight={600}>
              Matching Skills
            </Typography>

            <Stack direction="row" flexWrap="wrap" gap={1} mt={1}>
              {result.matchingSkills.map((skill, i) => (
                <Chip
                  key={i}
                  label={skill}
                  color="success"
                  variant="outlined"
                />
              ))}
            </Stack>
          </Box>

          <Box>
            <Typography fontWeight={600}>
              Missing Skills
            </Typography>

            <Stack direction="row" flexWrap="wrap" gap={1} mt={1}>
              {result.missingSkills.map((skill, i) => (
                <Chip
                  key={i}
                  label={skill}
                  color="error"
                  variant="outlined"
                />
              ))}
            </Stack>
          </Box>

          <Box>
            <Typography fontWeight={600}>
              Suggestions
            </Typography>

            <List dense>
              {result.suggestions.map((s, i) => (
                <ListItem key={i}>
                  <ListItemText primary={s} />
                </ListItem>
              ))}
            </List>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}