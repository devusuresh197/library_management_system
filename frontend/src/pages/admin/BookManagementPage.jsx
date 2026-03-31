import { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import { useLibrary } from "../../context/LibraryContext";
import DataTable from "../../components/shared/DataTable";

const emptyBook = {
  title: "",
  author: "",
  category: "",
  isbn: "",
  keywords: "",
  description: "",
  quantity: 1,
  availableQuantity: 1,
  location: "",
  cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80"
};

export default function BookManagementPage() {
  const { books, addBook, updateBook, deleteBook } = useLibrary();
  const [form, setForm] = useState(emptyBook);
  const [editingId, setEditingId] = useState(null);
  const [open, setOpen] = useState(false);

  const startEdit = (book) => {
    setEditingId(book.id);
    setForm({ ...book, keywords: book.keywords.join(", ") });
    setOpen(true);
  };

  const closeDialog = () => {
    setEditingId(null);
    setForm(emptyBook);
    setOpen(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = {
      ...form,
      quantity: Number(form.quantity),
      availableQuantity: Number(form.availableQuantity),
      keywords: String(form.keywords)
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    };

    if (editingId) {
      await updateBook(editingId, payload);
    } else {
      await addBook(payload);
    }

    closeDialog();
  };

  const columns = [
    { key: "title", label: "Title" },
    { key: "author", label: "Author" },
    { key: "category", label: "Category" },
    { key: "availableQuantity", label: "Available" },
    { key: "location", label: "Shelf" },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <Stack direction="row" spacing={1}>
          <Button size="small" onClick={() => startEdit(row)}>
            Edit
          </Button>
          <Button size="small" color="error" onClick={() => deleteBook(row.id)}>
            Delete
          </Button>
        </Stack>
      )
    }
  ];

  return (
    <Stack spacing={3}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="h4">Book Management</Typography>
        <Button variant="contained" onClick={() => setOpen(true)}>
          Add Book
        </Button>
      </Box>
      <DataTable columns={columns} rows={books} />

      <Dialog open={open} onClose={closeDialog} fullWidth maxWidth="md">
        <Box component="form" onSubmit={handleSubmit}>
          <DialogTitle>{editingId ? "Edit Book" : "Add Book"}</DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 0.5 }}>
              {Object.entries(form).map(([key, value]) => (
                <Grid key={key} item xs={12} sm={key === "description" ? 12 : 6}>
                  <TextField
                    fullWidth
                    multiline={key === "description"}
                    minRows={key === "description" ? 3 : 1}
                    label={key}
                    type={["quantity", "availableQuantity"].includes(key) ? "number" : "text"}
                    value={value}
                    onChange={(event) => setForm({ ...form, [key]: event.target.value })}
                  />
                </Grid>
              ))}
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={closeDialog}>Cancel</Button>
            <Button type="submit" variant="contained">
              Save
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Stack>
  );
}
