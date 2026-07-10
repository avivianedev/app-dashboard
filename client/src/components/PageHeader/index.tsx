import { RotateCw } from "lucide-react";
import style from "./PageHeader.module.scss";
import { DefaultButton } from "../DefaultButton";
import { Heading } from "../Heading";
import { LastUpdatedText } from "../LastUpdatedText";
import CustomizedSwitches from "../Switch";
import { useEffect } from "react";
import { useTheme } from "../../contexts/ThemeContext/ThemeContext";

type PageHeaderProps = {
  onRefresh: () => void;
  isLoading: boolean;
};

export const PageHeader = ({ onRefresh, isLoading }: PageHeaderProps) => {
  const { isDark, toggleTheme } = useTheme();

  const currentDate = localStorage.getItem("currentDate");

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      isDark ? "dark" : "light",
    );
  }, [isDark]);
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
      <div className={style.headerActions}>
        <CustomizedSwitches toggleTheme={toggleTheme} />
        <DefaultButton
          icon={
            !isLoading && (
              <RotateCw color={isDark ? "#ffffff" : "#0b1e3d"} size={18} />
            )
          }
          onClick={onRefresh}
          isLoading={isLoading}
        />
      </div>
    </header>
  );
};
