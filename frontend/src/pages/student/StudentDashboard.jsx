import { Card, CardContent, Grid, Stack, Typography } from "@mui/material";
import SummaryCard from "../../components/shared/SummaryCard";
import { useLibrary } from "../../context/LibraryContext";
import { formatDate } from "../../utils/helpers";

export default function StudentDashboard() {
  const { studentStats, requests, currentUser } = useLibrary();
  const mine = requests.filter((item) => item.userId === currentUser.id).slice(0, 5);

  return (
    <Stack spacing={3}>
      <Typography variant="h4">Student Dashboard</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={4}>
          <SummaryCard label="Borrowed Books" value={studentStats.borrowed} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <SummaryCard label="Active Requests" value={studentStats.requests} accent="secondary.main" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <SummaryCard label="Current Fines" value={`Rs ${studentStats.fines}`} accent="error.main" />
        </Grid>
      </Grid>
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Recent Activity
          </Typography>
          <Stack spacing={1.5}>
            {mine.map((item) => (
              <Card key={item.id} variant="outlined">
                <CardContent>
                  <Typography fontWeight={700}>{item.book?.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Status: {item.status} | Requested: {formatDate(item.requestedAt)} | Due: {formatDate(item.dueDate)}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
}
