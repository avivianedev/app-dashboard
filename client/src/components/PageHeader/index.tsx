import { RotateCw } from "lucide-react";
import style from "./PageHeader.module.scss";
import { DefaultButton } from "../DefaultButton";
import { Heading } from "../Heading";
import { LastUpdatedText } from "../LastUpdatedText";

type PageHeaderProps = {
  onRefresh: () => void;
  isLoading: boolean;
};

export const PageHeader = ({ onRefresh, isLoading }: PageHeaderProps) => {
  const currentDate = localStorage.getItem("currentDate");
  return (
    <header className={style.hero}>
      <div className={style.heroLeft}>
        <Heading label="Visão Geral" />
        {currentDate ? (
          <LastUpdatedText text="Atualizado em: " current_date={currentDate} />
        ) : (
          <LastUpdatedText text="Sem histórico de atualização" />
        )}
      </div>

      <DefaultButton
        icon={!isLoading && <RotateCw color="#0b1e3d" size={18} />}
        onClick={onRefresh}
        isLoading={isLoading}
      />
    </header>
  );
};
