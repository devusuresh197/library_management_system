import { useMemo, useState } from "react";
import {
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import { useLibrary } from "../../context/LibraryContext";
import BookCard from "../../components/shared/BookCard";
import BookDialog from "../../components/shared/BookDialog";

export default function CatalogPage() {
  const { books, createRequest } = useLibrary();
  const [selectedBook, setSelectedBook] = useState(null);
  const [filters, setFilters] = useState({ query: "", category: "all", availability: "all" });
  const categories = [...new Set(books.map((book) => book.category))];

  const filteredBooks = useMemo(() => {
    const query = filters.query.toLowerCase();

    return books.filter((book) => {
      const matchesQuery =
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query) ||
        book.isbn.toLowerCase().includes(query) ||
        book.keywords.some((keyword) => keyword.toLowerCase().includes(query));
      const matchesCategory = filters.category === "all" || book.category === filters.category;
      const available = book.availableQuantity > 0;
      const matchesAvailability =
        filters.availability === "all" ||
        (filters.availability === "available" && available) ||
        (filters.availability === "unavailable" && !available);

      return matchesQuery && matchesCategory && matchesAvailability;
    });
  }, [books, filters]);

  return (
    <Stack spacing={3}>
      <Typography variant="h4">Book Catalog</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Search books"
            placeholder="Title, author, ISBN, category, keywords"
            value={filters.query}
            onChange={(event) => setFilters({ ...filters, query: event.target.value })}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <FormControl fullWidth>
            <InputLabel>Category</InputLabel>
            <Select
              value={filters.category}
              label="Category"
              onChange={(event) => setFilters({ ...filters, category: event.target.value })}
            >
              <MenuItem value="all">All</MenuItem>
              {categories.map((category) => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={3}>
          <FormControl fullWidth>
            <InputLabel>Availability</InputLabel>
            <Select
              value={filters.availability}
              label="Availability"
              onChange={(event) => setFilters({ ...filters, availability: event.target.value })}
            >
              <MenuItem value="all">All</MenuItem>
              <MenuItem value="available">Available</MenuItem>
              <MenuItem value="unavailable">Unavailable</MenuItem>
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        {filteredBooks.map((book) => (
          <Grid key={book.id} item xs={12} sm={6} lg={4}>
            <BookCard book={book} onView={setSelectedBook} />
          </Grid>
        ))}
      </Grid>

      <BookDialog
        book={selectedBook}
        open={Boolean(selectedBook)}
        onClose={() => setSelectedBook(null)}
        onRequest={(bookId) => {
          createRequest(bookId, "borrow");
          setSelectedBook(null);
        }}
        onReserve={(bookId) => {
          createRequest(bookId, "reserve");
          setSelectedBook(null);
        }}
      />
    </Stack>
  );
}
