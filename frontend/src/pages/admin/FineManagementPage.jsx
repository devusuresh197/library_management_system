import { Button, Stack, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useLibrary } from "../../context/LibraryContext";
import DataTable from "../../components/shared/DataTable";
import { formatDate } from "../../utils/helpers";

export default function FineManagementPage() {
  const { requests, settings, setFinePerDay, markFinePaid } = useLibrary();
  const [value, setValue] = useState(settings.finePerDay);
  const rows = requests.filter((item) => item.fineAmount > 0 || item.status === "issued");

  const columns = [
    { key: "student", label: "Student", render: (row) => row.user?.name },
    { key: "book", label: "Book", render: (row) => row.book?.title },
    { key: "dueDate", label: "Due Date", render: (row) => formatDate(row.dueDate) },
    { key: "lateDays", label: "Late Days" },
    { key: "fineAmount", label: "Fine", render: (row) => `Rs ${row.fineAmount}` },
    { key: "finePaid", label: "Paid", render: (row) => (row.finePaid ? "Yes" : "No") },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <Button size="small" onClick={() => markFinePaid(row.id, !row.finePaid)}>
          Mark as {row.finePaid ? "Unpaid" : "Paid"}
        </Button>
      )
    }
  ];

  return (
    <Stack spacing={3}>
      <Typography variant="h4">Fine Management</Typography>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextField
          label="Fine per day"
          type="number"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <Button variant="contained" onClick={() => setFinePerDay(value)}>
          Update Rate
        </Button>
      </Stack>
      <DataTable columns={columns} rows={rows} />
    </Stack>
  );
}
