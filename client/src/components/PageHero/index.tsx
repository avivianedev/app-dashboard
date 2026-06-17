import { RotateCw } from "lucide-react";
import style from "./PageHero.module.scss";
import { DefaultButton } from "../DefaultButton";

type HeroStat = {
  value: string;
  label: string;
  badge?: string;
  badgeVariant?: "ok" | "warn" | "danger";
};

type PageHeroProps = {
  title: string;
  lastUpdated?: string;
  stats?: HeroStat[];
  onRefresh?: () => void;
};

const badgeClass: Record<string, string> = {
  ok: style.badgeOk,
  warn: style.badgeWarn,
  danger: style.badgeDanger,
};

export const PageHero = ({
  title,
  lastUpdated,
  stats = [],
  onRefresh,
}: PageHeroProps) => {
  return (
    <div className={style.hero}>
      <div className={style.heroLeft}>
        <span className={style.heroTitle}>{title}</span>
        {lastUpdated && (
          <span className={style.heroMeta}>Atualizado em {lastUpdated}</span>
        )}
      </div>

      {stats.length > 0 && (
        <div className={style.heroStats}>
          {stats.map((stat, index) => (
            <div key={index} className={style.heroStat}>
              <div className={style.heroStatValue}>{stat.value}</div>
              <div className={style.heroStatLabel}>{stat.label}</div>
              {stat.badge && stat.badgeVariant && (
                <span className={`${style.badge} ${badgeClass[stat.badgeVariant]}`}>
                  {stat.badge}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      <DefaultButton icon={<RotateCw color="#ffffff" size={16} />} onClick={onRefresh} />
    </div>
  );
};
