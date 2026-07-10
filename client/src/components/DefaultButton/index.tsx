import { useTheme } from "../../contexts/ThemeContext/ThemeContext";
import style from "./DefaultButton.module.scss";
import { Button, CircularProgress } from "@mui/material";

type DefaultButtonProps = {
  icon: React.ReactNode;
  onClick: () => void;
  isLoading: boolean;
};

export const DefaultButton = ({
  icon,
  isLoading,
  ...props
}: DefaultButtonProps) => {
  const { isDark } = useTheme();
  return (
    <Button
      variant="outlined"
      loading={isLoading}
      loadingIndicator={
        <CircularProgress size={16} sx={{ color: isDark ? "#ffffff" : "" }} />
      }
      className={style.button}
      {...props}
    >
      {icon}
    </Button>
  );
};
