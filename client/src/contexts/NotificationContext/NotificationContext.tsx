import { createContext, useContext } from "react";

type Severity = "error" | "warning" | "info" | "success";

type NotificationState = {
  severity: Severity;
  open: boolean;
  message: string;
};

type NotificationContextProps = {
  notification: NotificationState;
  notifyError: (message: string) => void;
  closeNotification: () => void;
};

const defaultNotification: NotificationState = {
  severity: "error",
  open: false,
  message: "error",
};

export const NotificationContext = createContext<NotificationContextProps>({
  notification: defaultNotification,
  notifyError: () => {},
  closeNotification: () => {},
});

export const useNotification = () => {
  return useContext(NotificationContext);
};
