import { Chip, Stack, Typography } from "@mui/material";
import { useLibrary } from "../../context/LibraryContext";
import DataTable from "../../components/shared/DataTable";
import { formatDate } from "../../utils/helpers";

export default function ActivityPage() {
  const { currentUser, requests } = useLibrary();
  const rows = requests.filter((item) => item.userId === currentUser.id);

  const columns = [
    { key: "book", label: "Book", render: (row) => row.book?.title },
    { key: "type", label: "Type" },
    { key: "status", label: "Status", render: (row) => <Chip label={row.status} size="small" /> },
    { key: "pickupDate", label: "Pickup", render: (row) => formatDate(row.pickupDate) },
    { key: "dueDate", label: "Due Date", render: (row) => formatDate(row.dueDate) },
    { key: "fineAmount", label: "Fine", render: (row) => `Rs ${row.fineAmount}` }
  ];

  return (
    <Stack spacing={3}>
      <Typography variant="h4">My Activity</Typography>
      <DataTable columns={columns} rows={rows} />
    </Stack>
  );
}
