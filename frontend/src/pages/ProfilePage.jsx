import { Card, CardContent, Grid, Typography } from "@mui/material";
import { useLibrary } from "../context/LibraryContext";

export default function ProfilePage() {
  const { currentUser } = useLibrary();

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" sx={{ mb: 3 }}>
          Profile & Settings
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="text.secondary">
              Name
            </Typography>
            <Typography variant="h6">{currentUser?.name}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="text.secondary">
              Email
            </Typography>
            <Typography variant="h6">{currentUser?.email}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="text.secondary">
              Role
            </Typography>
            <Typography variant="h6" sx={{ textTransform: "capitalize" }}>
              {currentUser?.role}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="text.secondary">
              Department
            </Typography>
            <Typography variant="h6">{currentUser?.department}</Typography>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
