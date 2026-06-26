import style from "./LastUpdatedText.module.scss";

type lastUpdatedTexProps = {
  current_date?: string;
  text: string;
};

export const LastUpdatedText = ({
  current_date,
  text,
}: lastUpdatedTexProps) => {
  return (
    <p className={style.textLastUpdated}>
      {text}
      {current_date}
    </p>
  );
};
