import style from "./Dashboard.module.scss";
import { Title } from "../../components/Title";
import { DashboardSection } from "../../components/DashboardSection";

export const Dashboard = () => {
  return (
    <section className={style.dashboardContainer}>
      <Title label="Dashboard" />

      <DashboardSection label="Ligações do dia" />
    </section>
  );
};
