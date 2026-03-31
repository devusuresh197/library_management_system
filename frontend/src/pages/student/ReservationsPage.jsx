import { Card, CardContent, Grid, Typography } from "@mui/material";
import { useLibrary } from "../../context/LibraryContext";
import { formatDate } from "../../utils/helpers";

export default function ReservationsPage() {
  const { currentUser, requests } = useLibrary();
  const rows = requests.filter(
    (item) => item.userId === currentUser.id && ["reserved", "approved"].includes(item.status)
  );

  return (
    <div>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Reservations
      </Typography>
      <Grid container spacing={2}>
        {rows.map((item) => (
          <Grid key={item.id} item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6">{item.book?.title}</Typography>
                <Typography color="text.secondary">Status: {item.status}</Typography>
                <Typography>Pickup date: {formatDate(item.pickupDate)}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
