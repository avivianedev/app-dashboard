import style from "./DefaultButton.module.scss";
import { Button } from "@mui/material";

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
  return (
    <Button
      variant="outlined"
      loading={isLoading}
      className={style.button}
      {...props}
    >
      {icon}
    </Button>
  );
};
