import { RotateCw } from "lucide-react";
import style from "./PageHeader.module.scss";
import { DefaultButton } from "../DefaultButton";
import { Heading } from "../Heading";
import { LastUpdatedText } from "../LastUpdatedText";

export const PageHeader = () => {
  return (
    <header className={style.hero}>
      <div className={style.heroLeft}>
        <Heading label="Visão Geral" />
        <LastUpdatedText />
      </div>

      <DefaultButton icon={<RotateCw color="#0b1e3d" size={18} />} />
    </header>
  );
};
