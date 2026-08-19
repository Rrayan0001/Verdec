import styles from "./CoreFocus.module.css";

const focusAreas = [
  "Strategy",
  "GTM",
  "Market Intelligence",
  "Business Development",
  "Collaborations & Partnerships",
  "Consulting",
  "AI-Based Strategic Intelligence",
  "Business Innovation",
  "Process Leadership",
  "Business Intelligence",
  "Technology Platforms",
  "Software & Hardware",
  "Investments",
];

export default function CoreFocus() {
  return (
    <section className={styles.coreSection}>
      <div className="container">
        <div className={styles.coreGrid}>
          <div className={styles.titleArea}>
            <div className="section-tag section-tag-dark">
              Core Expertise
            </div>
            <h3 className={styles.sectionHeading}>Core Focus Areas</h3>
            <p className={styles.sectionSubtitle}>
              Multidisciplinary capabilities powering enterprise growth and innovation.
            </p>
          </div>

          <div className={styles.pillsContainer}>
            {focusAreas.map((area, idx) => (
              <div key={idx} className={styles.focusPill}>
                <span className={styles.pillDot}></span>
                <span>{area}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
