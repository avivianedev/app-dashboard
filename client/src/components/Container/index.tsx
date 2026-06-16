import styles from "./Container.module.scss";

type ContainerProps = {
  children: React.ReactNode;
  variantTitle?: "title" | "normal";
};

export const Container = ({
  children,
  variantTitle = "normal",
}: ContainerProps) => {
  return (
    <div className={styles.container}>
      <div className={`${styles.content} ${styles[variantTitle]}`}>
        {children}
      </div>
    </div>
  );
};
