import style from "./DefaultButton.module.scss";

type DefaultButtonProps = {
  icon: React.ReactNode;
} & React.ComponentProps<"button">;

export const DefaultButton = ({ icon, ...props }: DefaultButtonProps) => {
  return (
    <button className={`${style.button} glass-card`} {...props}>
      {icon}
    </button>
  );
};
