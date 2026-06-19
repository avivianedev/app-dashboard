import style from "./Heading.module.scss";

interface HeadingProps {
  label: string;
  color?: "default" | "white";
}

export const Heading = ({ label, color = "default" }: HeadingProps) => {
  return <h1 className={`${style.tittle} ${style[color]}`}>{label}</h1>;
};
