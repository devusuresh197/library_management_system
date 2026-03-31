import { Card, CardContent, Typography } from "@mui/material";

export default function SummaryCard({ label, value, accent = "primary.main" }) {
  return (
    <Card sx={{ height: "100%", background: "rgba(255,255,255,0.9)" }}>
      <CardContent>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {label}
        </Typography>
        <Typography variant="h4" sx={{ color: accent }}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}
