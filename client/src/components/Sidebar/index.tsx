import style from "./Sidebar.module.scss";
import {
  LayoutDashboard,
  Calendar,
  LogOut,
  ArrowLeftToLine,
  ArrowRightToLine,
} from "lucide-react";

type SidebarProps = {
  isSidebarCollapsed: boolean;
  onClick?: () => void;
};

export const Sidebar = ({ isSidebarCollapsed, onClick }: SidebarProps) => {
  return (
    <aside
      className={`${style.sidebarContainer} ${isSidebarCollapsed ? style.collapsed : ""}`}
    >
      <div className={style.logoContainer}>
        <h1 className={style.logo}>
          <span className={style.logoLetters}>SD</span>
          <span className={style.logoText}>Insights</span>
        </h1>
        {isSidebarCollapsed ? (
          <ArrowRightToLine
            onClick={onClick}
            className={style.arrowIcon}
            role="button"
            aria-label="Expandir barra lateral"
          />
        ) : (
          <ArrowLeftToLine
            onClick={onClick}
            className={style.arrowIcon}
            role="button"
            aria-label="Recolher barra lateral"
          />
        )}
      </div>

      <div className={style.menuContainer}>
        <ul className={style.navList}>
          <li className={style.navListItem}>
            <LayoutDashboard />
            <a className={style.navLink}>Dashboard</a>
          </li>

          <li className={style.navListItem}>
            <Calendar />
            <a className={style.navLink}>Filtros</a>
          </li>

          <li className={`${style.navListItem} ${style.logout}`}>
            <LogOut />
            <a className={style.navLink}>Sair</a>
          </li>
        </ul>
      </div>
    </aside>
  );
};
