import styles from "./MarqueeTicker.module.css";

const row1Items = [
  "Strategic Intelligence",
  "AI-Based Decision Frameworks",
  "Global GTM Strategy",
  "Technology Platform Building",
  "Business Model Innovation",
  "Market Entry & Expansion",
  "Enterprise Intelligent Automation",
  "Revenue Acceleration",
];

const row2Items = [
  "Strategic Collaborations",
  "Process Leadership",
  "Operational Excellence",
  "Digital Transformation",
  "Investment Advisory Support",
  "Competitive Market Research",
  "Ecosystem Building",
  "Scalable Platform Engineering",
];

export default function MarqueeTicker() {
  return (
    <section className={styles.marqueeSection} aria-label="Key Competencies Ticker">
      <div className={styles.marqueeWrapper}>
        {/* Row 1: Leftward Infinite Scroll */}
        <div className={`${styles.marqueeTrack} ${styles.trackLeft}`}>
          {/* Double array for seamless loop */}
          {[...row1Items, ...row1Items].map((item, idx) => (
            <div key={`r1-${idx}`} className={styles.marqueeItem}>
              <span className={styles.itemDot}></span>
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Row 2: Rightward Infinite Scroll */}
        <div className={`${styles.marqueeTrack} ${styles.trackRight}`}>
          {/* Double array for seamless loop */}
          {[...row2Items, ...row2Items].map((item, idx) => (
            <div key={`r2-${idx}`} className={`${styles.marqueeItem} ${styles.marqueeItemAlt}`}>
              <span className={styles.itemDot}></span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
