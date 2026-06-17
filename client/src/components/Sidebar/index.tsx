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
import { Logo } from "../Logo";
import { NavLink } from "react-router";

type SidebarProps = {
  isSidebarCollapsed: boolean;
  onClick?: () => void;
};

export const Sidebar = ({ isSidebarCollapsed, onClick }: SidebarProps) => {
  const [openMenuResponsive, setOpenMenuResponsive] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? `${style.navListItem} ${style.active}` : `${style.navListItem}`;

  const handleOpenMenuResponsive = () => {
    setOpenMenuResponsive((prevState) => !prevState);
  };

  return (
    <aside
      className={`${style.sidebarContainer} ${isSidebarCollapsed ? style.collapsed : ""}`}
    >
      <div className={style.logoContainer}>
        <Logo colapse={isSidebarCollapsed} />

        <div className={style.containerMenuIcon}>
          {openMenuResponsive ? (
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
      <hr className={style.sidebarDivider} />

      <div
        className={`${style.menuContainer} ${openMenuResponsive ? style.menuOpen : ""} `}
      >
        <ul className={style.navList}>
          <li className={""}>
            <NavLink className={navLinkClass} to="/">
              <LayoutDashboard className={style.iconList} size={22} />
              <p className={style.navLink}>Visão geral</p>
            </NavLink>
          </li>

          <li className={""}>
            <NavLink to="/tickets" className={navLinkClass}>
              <Ticket className={style.iconList} size={22} />
              <p className={style.navLink}>Tickets</p>
            </NavLink>
          </li>

          <li className={""}>
            <NavLink to="/agents" className={navLinkClass}>
              <UsersRound className={style.iconList} size={22} />
              <p className={style.navLink}>Agentes</p>
            </NavLink>
          </li>

          <li className={""}>
            <NavLink to="/reports" className={navLinkClass}>
              <ChartSpline className={style.iconList} size={22} />
              <p className={style.navLink}>Relatório</p>
            </NavLink>
          </li>

          <li className={`${style.navListItem} ${style.logout}`}>
            <LogOut className={style.iconList} size={22} />
            <a className={style.navLink}>Sair</a>
          </li>
        </ul>
      </div>
      <hr className={style.sidebarDivider} />
    </aside>
  );
};
