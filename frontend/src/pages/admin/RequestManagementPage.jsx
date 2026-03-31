import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import { useLibrary } from "../../context/LibraryContext";
import DataTable from "../../components/shared/DataTable";
import { formatDate, today } from "../../utils/helpers";

export default function RequestManagementPage() {
  const { requests, updateRequestStatus, issueRequest } = useLibrary();
  const [activeRequestId, setActiveRequestId] = useState(null);
  const [pickupDate, setPickupDate] = useState(today());

  const openDialog = (requestId) => {
    setActiveRequestId(requestId);
    setPickupDate(today());
  };

  const closeDialog = () => setActiveRequestId(null);

  const columns = [
    { key: "student", label: "Student", render: (row) => row.user?.name },
    { key: "book", label: "Book", render: (row) => row.book?.title },
    { key: "type", label: "Type" },
    { key: "status", label: "Status" },
    { key: "requestedAt", label: "Requested", render: (row) => formatDate(row.requestedAt) },
    { key: "pickupDate", label: "Pickup", render: (row) => formatDate(row.pickupDate) },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <Stack direction="row" spacing={1}>
          {row.status === "requested" && (
            <>
              <Button size="small" onClick={() => updateRequestStatus(row.id, "approved")}>
                Approve
              </Button>
              <Button size="small" color="error" onClick={() => updateRequestStatus(row.id, "rejected")}>
                Reject
              </Button>
              <Button size="small" variant="outlined" onClick={() => openDialog(row.id)}>
                Issue
              </Button>
            </>
          )}
          {["reserved", "approved"].includes(row.status) && (
            <Button size="small" variant="outlined" onClick={() => openDialog(row.id)}>
              Set Pickup / Issue
            </Button>
          )}
          {row.status === "issued" && (
            <Button size="small" color="success" onClick={() => updateRequestStatus(row.id, "returned")}>
              Return
            </Button>
          )}
        </Stack>
      )
    }
  ];

  return (
    <Stack spacing={3}>
      <Typography variant="h4">Request Management</Typography>
      <DataTable columns={columns} rows={requests} />

      <Dialog open={Boolean(activeRequestId)} onClose={closeDialog}>
        <DialogTitle>Assign pickup date and issue book</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Pickup Date"
            type="date"
            value={pickupDate}
            onChange={(event) => setPickupDate(event.target.value)}
            sx={{ mt: 1 }}
            InputLabelProps={{ shrink: true }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={closeDialog}>Cancel</Button>
          <Button
            variant="contained"
            onClick={() => {
              issueRequest(activeRequestId, pickupDate);
              closeDialog();
            }}
          >
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
