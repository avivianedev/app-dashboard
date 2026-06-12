import { RxHamburgerMenu } from "react-icons/rx";
import { TfiClose } from "react-icons/tfi";

import style from "./Sidebar.module.scss";
import {
  LayoutDashboard,
  LogOut,
  ChevronsLeft,
  ChevronsRight,
  ChartSpline,
  UsersRound,
  Ticket,
} from "lucide-react";
import { useState } from "react";

type SidebarProps = {
  isSidebarCollapsed: boolean;
  onClick?: () => void;
};

export const Sidebar = ({ isSidebarCollapsed, onClick }: SidebarProps) => {
  const [openMenu, setOpenMenu] = useState(false);

  const handleOpenMenuResponsive = () => {
    setOpenMenu((prevState) => !prevState);
  };
  return (
    <aside
      className={`${style.sidebarContainer} ${isSidebarCollapsed ? style.collapsed : ""}`}
    >
      <div className={style.logoContainer}>
        <h1 className={style.logo}>
          <span className={style.logoLetters}>SC</span>
          <span className={style.logoText}>SupportCenter</span>
        </h1>

        <div className={style.containerMenuIcon}>
          {openMenu ? (
            <TfiClose onClick={handleOpenMenuResponsive} />
          ) : (
            <RxHamburgerMenu
              color="white"
              size={20}
              onClick={handleOpenMenuResponsive}
            />
          )}
        </div>

        {isSidebarCollapsed ? (
          <ChevronsRight
            onClick={onClick}
            className={style.arrowIcon}
            role="button"
            aria-label="Expandir barra lateral"
          />
        ) : (
          <ChevronsLeft
            onClick={onClick}
            className={style.arrowIcon}
            role="button"
            aria-label="Recolher barra lateral"
          />
        )}
      </div>
      <hr className={style.menuLine} />

      <div
        className={`${style.menuContainer} ${openMenu ? style.menuOpen : ""} `}
      >
        <ul className={style.navList}>
          <li className={style.navListItem}>
            <LayoutDashboard className={style.iconList} size={22} />
            <a className={style.navLink}>Visão geral</a>
          </li>

          <li className={style.navListItem}>
            <Ticket className={style.iconList} size={22} />
            <a className={style.navLink}>Tickets</a>
          </li>

          <li className={style.navListItem}>
            <UsersRound className={style.iconList} size={22} />
            <a className={style.navLink}>Agentes</a>
          </li>

          <li className={style.navListItem}>
            <ChartSpline className={style.iconList} size={22} />
            <a className={style.navLink}>Relatórios</a>
          </li>

          <li className={`${style.navListItem} ${style.logout}`}>
            <LogOut className={style.iconList} size={22} />
            <a className={style.navLink}>Sair</a>
          </li>
        </ul>
      </div>
    </aside>
  );
};
