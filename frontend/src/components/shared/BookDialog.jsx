import {
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography
} from "@mui/material";

export default function BookDialog({ book, open, onClose, onRequest, onReserve }) {
  if (!book) return null;
  const available = book.availableQuantity > 0;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{book.title}</DialogTitle>
      <DialogContent>
        <Stack spacing={1.5}>
          <Typography color="text.secondary">{book.author}</Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap">
            <Chip label={book.category} />
            <Chip label={available ? "Available" : "Unavailable"} color={available ? "success" : "warning"} />
          </Stack>
          <Typography>{book.description}</Typography>
          <Typography variant="body2">ISBN: {book.isbn}</Typography>
          <Typography variant="body2">Quantity: {book.quantity}</Typography>
          <Typography variant="body2">Available: {book.availableQuantity}</Typography>
          <Typography variant="body2">Shelf: {book.location}</Typography>
          <Typography variant="body2">Keywords: {book.keywords?.join(", ") || "None"}</Typography>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        {available ? (
          <Button variant="contained" onClick={() => onRequest(book.id)}>
            Request Book
          </Button>
        ) : (
          <Button variant="contained" color="secondary" onClick={() => onReserve(book.id)}>
            Reserve Book
          </Button>
        )}
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
