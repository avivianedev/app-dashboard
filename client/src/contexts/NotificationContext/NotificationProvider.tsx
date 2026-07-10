import type React from "react";
import { NotificationContext } from "./NotificationContext";
import { useState } from "react";

type NotificationProviderProps = {
  children: React.ReactNode;
};

export const NotificationProvider = ({
  children,
}: NotificationProviderProps) => {
  const [notification, setNotification] = useState({
    severity: "error" as const,
    open: false,
    message: "",
  });

  const closeNotification = () => {
    setNotification((prev) => ({
      ...prev,
      open: false,
    }));
  };

  const notifyError = (message: string) => {
    setNotification({
      open: true,
      message,
      severity: "error",
    });
  };
  return (
    <NotificationContext
      value={{ notification, closeNotification, notifyError }}
    >
      {children}
    </NotificationContext>
  );
};
