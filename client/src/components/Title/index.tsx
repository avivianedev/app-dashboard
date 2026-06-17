import style from "./Title.module.scss";

interface TitleProps {
  label: string;
  color?: "default" | "white";
}

export const Title = ({ label, color = "default" }: TitleProps) => {
  return <h1 className={`${style.tittle} ${style[color]}`}>{label}</h1>;
};
