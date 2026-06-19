import { Button } from "@mui/material";
import style from "./DefaultButton.module.scss";

type DefaultButtonProps = {
  icon: React.ReactNode;
};

export const DefaultButton = ({ icon, ...props }: DefaultButtonProps) => {
  return (
    <Button variant="outlined" className={style.button} {...props}>
      {icon}
    </Button>
  );
};
