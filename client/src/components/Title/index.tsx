import style from "./Title.module.scss";

interface TitleProps {
  label: string;
}

export const Title = ({ label }: TitleProps) => {
  return <h1 className={style.tittle}>{label}</h1>;
};
