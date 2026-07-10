import * as React from "react";
import Snackbar, { type SnackbarCloseReason } from "@mui/material/Snackbar";
import { useNotification } from "../../contexts/NotificationContext/NotificationContext";
import { Alert } from "@mui/material";

export default function SimpleSnackbar() {
  const { notification, closeNotification } = useNotification();

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === "clickaway") {
      return;
    }

    closeNotification();
  };

  return (
    <div>
      <Snackbar open={notification.open} onClose={handleClose}>
        <Alert severity={notification.severity} onClose={handleClose}>
          {notification.message}
        </Alert>
      </Snackbar>
    </div>
  );
}
