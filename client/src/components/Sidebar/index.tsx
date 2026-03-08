import style from "./Sidebar.module.scss";
import { LayoutDashboard, Calendar, LogOut } from "lucide-react";

export const Sidebar = () => {
  return (
    <aside className={style.sidebarContainer}>
      <h1 className={style.logo}>
        <span className={style.logoLetters}>SD</span>Insights
      </h1>
      <div className={style.menuContainer}>
        <ul className={style.navList}>
          <li className={style.navListItem}>
            <a className={style.navLink}>
              <LayoutDashboard />
              Dashboard
            </a>
          </li>

          <li className={style.navListItem}>
            <a className={style.navLink}>
              <Calendar />
              Filtros
            </a>
          </li>

          <li className={`${style.navListItem} ${style.logout}`}>
            <a className={style.navLink}>
              <LogOut />
              Sair
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
};
