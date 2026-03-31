import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useLibrary();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    department: ""
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await register(form);
    if (result.ok) navigate("/student");
  };

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Card>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" sx={{ mb: 1 }}>
            Register
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Student self-registration is enabled. Admin access is limited to the one MongoDB-seeded admin account.
          </Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField label="Full Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
              <TextField label="Department" value={form.department} onChange={(event) => setForm({ ...form, department: event.target.value })} required />
              <TextField label="Email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
              <TextField label="Password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
              <Button type="submit" variant="contained" size="large">
                Create Student Account
              </Button>
            </Stack>
          </Box>
          <Typography sx={{ mt: 2 }}>
            Already registered? <Link to="/login">Sign in</Link>
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}
