import { Card, CardContent, Grid, Stack, Typography } from "@mui/material";
import SummaryCard from "../../components/shared/SummaryCard";
import { useLibrary } from "../../context/LibraryContext";

export default function AdminDashboard() {
  const { adminStats, requests } = useLibrary();

  return (
    <Stack spacing={3}>
      <Typography variant="h4">Admin Dashboard</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} lg={2}>
          <SummaryCard label="Total Books" value={adminStats.totalBooks} />
        </Grid>
        <Grid item xs={12} sm={6} lg={2}>
          <SummaryCard label="Issued Books" value={adminStats.issued} accent="secondary.main" />
        </Grid>
        <Grid item xs={12} sm={6} lg={2}>
          <SummaryCard label="Pending Requests" value={adminStats.pending} accent="warning.main" />
        </Grid>
        <Grid item xs={12} sm={6} lg={2}>
          <SummaryCard label="Overdue Books" value={adminStats.overdue} accent="error.main" />
        </Grid>
        <Grid item xs={12} sm={6} lg={2}>
          <SummaryCard label="Students" value={adminStats.totalStudents} />
        </Grid>
        <Grid item xs={12} sm={6} lg={2}>
          <SummaryCard label="Total Fines" value={`Rs ${adminStats.totalFines}`} accent="error.main" />
        </Grid>
      </Grid>
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Latest Requests
          </Typography>
          <Stack spacing={1.5}>
            {requests.slice(-5).reverse().map((item) => (
              <Card key={item.id} variant="outlined">
                <CardContent>
                  <Typography fontWeight={700}>
                    {item.user?.name} requested {item.book?.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Status: {item.status} | Type: {item.type}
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
