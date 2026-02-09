import styles from "../page.module.css";

export default function Asukas() {
  return (
    <div className={`${styles.canvas} ${styles.bgLavender}`}>
      <div className={styles.browser}>
        <div className={styles.topbar}>
          <div className={styles.dots}>
            <span />
            <span />
            <span />
          </div>
          <div className={styles.address} />
        </div>

        <div className={styles.body}>
          <div className={styles.sidebar}>
            <div className={styles.lineShort} />
            <div className={styles.lineShort} />
            <div className={styles.lineShort} />
            <div className={styles.lineShort} />
          </div>

          <div className={styles.feed}>
            {[1, 2].map((key) => (
              <div className={styles.card} key={key}>
                <div className={styles.avatarBlock}>
                  <div className={styles.avatar} />
                  <div className={styles.meta}>
                    <div className={styles.lineMedium} />
                    <div className={styles.lineShort} />
                  </div>
                </div>
                <div className={styles.lineFull} />
                <div className={styles.lineFull} />
                <div className={styles.lineMedium} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
