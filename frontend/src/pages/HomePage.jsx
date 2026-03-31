import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <Box className="hero-shell">
      <Container maxWidth="lg">
        <Stack spacing={3} sx={{ maxWidth: 680, py: { xs: 10, md: 16 } }}>
          <Typography variant="overline" sx={{ letterSpacing: 2 }}>
          
          </Typography>
          <Typography variant="h2" sx={{ fontWeight: 800 }}>
            campus library management system
          </Typography>
          <Typography variant="h6" color="rgba(255,255,255,0.76)">
            Your digital gateway to organized learning.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button component={Link} to="/login" variant="contained" size="large">
              Login
            </Button>
            <Button component={Link} to="/register" variant="outlined" color="inherit" size="large">
              Register
            </Button>
          </Stack>
          <Typography variant="body2" color="rgba(255,255,255,0.76)">
            
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
