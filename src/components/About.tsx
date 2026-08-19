import Image from "next/image";
import CounterNumber from "./CounterNumber";
import styles from "./About.module.css";

export default function About() {
  return (
    <section className={styles.aboutSection} id="about">
      <div className={`container ${styles.aboutGrid}`}>
        {/* Left Column: Image with Stats Card */}
        <div className={styles.imageContainer}>
          <div className={styles.imageWrapper}>
            <Image
              src="/about.jpg"
              alt="Verdek Informatik Strategic Advisory"
              width={650}
              height={460}
              style={{ width: "100%", height: "auto" }}
              className={styles.aboutImg}
            />
          </div>

          <div className={styles.statsOverlay}>
            <div className={styles.statsValue}>
              <CounterNumber end={360} suffix="°" />
            </div>
            <div className={styles.statsLabel}>Strategic &amp; Tech Capability</div>
          </div>
        </div>

        {/* Right Column: About Content */}
        <div className={styles.contentWrapper}>
          <div className="section-tag">
            About Company
          </div>

          <h2 className={styles.heading}>
            Global Strategic &amp; Go-to-Market (GTM) Partner
          </h2>

          <p className={styles.leadText}>
            We operate as a Global Strategic &amp; Go-to-Market (GTM) Partner, helping enterprises, startups, institutions, and governments navigate complexity through strategic intelligence, technology enablement, leadership methodologies, and business innovation.
          </p>

          <p className={styles.bodyText}>
            At Verdek Informatik, we combine business strategy, market intelligence, AI-enabled decision frameworks, technology platforms, and execution excellence to deliver measurable outcomes and long-term value.
          </p>

          <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
              </div>
              <div className={styles.featureTitle}>Global Strategic Reach</div>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                  <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
              </div>
              <div className={styles.featureTitle}>AI-Enabled Frameworks</div>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                  <line x1="8" y1="21" x2="16" y2="21"></line>
                  <line x1="12" y1="17" x2="12" y2="21"></line>
                </svg>
              </div>
              <div className={styles.featureTitle}>Platform Development</div>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <div className={styles.featureTitle}>Measurable Outcomes</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
