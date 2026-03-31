import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  MenuItem,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useLibrary();
  const [form, setForm] = useState({ email: "", password: "", role: "student" });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await login(form.email, form.password, form.role);
    if (result.ok) navigate(`/${result.role}`);
  };

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Card>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" sx={{ mb: 1 }}>
            Login
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Students can register themselves. Admin login is reserved for the one approved admin account.
          </Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                label="Email"
                type="email"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                required
              />
              <TextField
                label="Password"
                type="password"
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                required
              />
              <TextField
                select
                label="Role"
                value={form.role}
                onChange={(event) => setForm({ ...form, role: event.target.value })}
              >
                <MenuItem value="student">Student</MenuItem>
                <MenuItem value="admin">Admin</MenuItem>
              </TextField>
              <Button type="submit" variant="contained" size="large">
                Login
              </Button>
            </Stack>
          </Box>
          <Typography sx={{ mt: 2 }}>
            New user? <Link to="/register">Create an account</Link>
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}
