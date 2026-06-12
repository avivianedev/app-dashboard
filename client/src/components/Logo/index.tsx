import style from "./Logo.module.scss";

type LogpProps = {
  colapse: boolean;
};

export const Logo = ({ colapse }: LogpProps) => {
  return (
    <h1 className={style.logo}>
      <span className={style.logoLetters}>SC</span>
      {!colapse && <span className={style.logoText}>SupportCenter</span>}
    </h1>
  );
};
