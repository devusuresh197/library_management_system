import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography
} from "@mui/material";

export default function BookCard({ book, onView }) {
  const available = book.availableQuantity > 0;

  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardMedia component="img" image={book.cover} height="190" alt={book.title} />
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="start" spacing={1}>
          <Typography variant="h6">{book.title}</Typography>
          <Chip size="small" label={available ? "Available" : "Unavailable"} color={available ? "success" : "warning"} />
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {book.author}
        </Typography>
        <Typography variant="body2" sx={{ mb: 1.5 }}>
          {book.description}
        </Typography>
        <Chip size="small" label={book.category} />
      </CardContent>
      <CardActions sx={{ p: 2 }}>
        <Button fullWidth variant="outlined" onClick={() => onView(book)}>
          View Details
        </Button>
      </CardActions>
    </Card>
  );
}
