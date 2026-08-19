"use client";

import Image from "next/image";
import ParticleCanvas from "./ParticleCanvas";
import styles from "./Hero.module.css";

interface HeroProps {
  onOpenModal: () => void;
}

export default function Hero({ onOpenModal }: HeroProps) {
  return (
    <section className={styles.hero} id="hero">
      <ParticleCanvas />
      <div className={`container ${styles.heroGrid}`} style={{ position: "relative", zIndex: 1 }}>
        {/* Left Column: Text Content */}
        <div className={styles.heroContent}>
          <div className="section-tag">
            <span className={styles.pillDot}></span>
            Strategic Intelligence &bull; Innovation &bull; Technology
          </div>

          <h1 className={styles.heroTitle}>
            Accelerate Growth with <span className={styles.highlightGradient}>Verdek Informatik</span>
          </h1>

          <p className={styles.heroLead}>
            Verdek Informatik is a next-generation strategic consulting, technology, and business transformation company focused on enabling organizations to accelerate growth, improve operational performance, unlock innovation, and build sustainable competitive advantage.
          </p>

          <div className={styles.heroCtas}>
            <a href="#what-we-do" className={styles.btnPrimary}>
              Explore Solutions
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <button type="button" onClick={onOpenModal} className={styles.btnSecondary}>
              Enquire Now
            </button>
          </div>

          <div className={styles.pillList}>
            <div className={styles.pillItem}>
              <span className={styles.pillDot}></span>
              Global Strategic &amp; GTM Partner
            </div>
            <div className={styles.pillItem}>
              <span className={styles.pillDot}></span>
              AI-Enabled Decision Frameworks
            </div>
            <div className={styles.pillItem}>
              <span className={styles.pillDot}></span>
              Execution Excellence
            </div>
          </div>
        </div>

        {/* Right Column: Hero Visual */}
        <div className={styles.heroMedia}>
          <div className={styles.imageFrame}>
            <Image
              src="/hero.jpg"
              alt="Verdek Informatik Strategic Intelligence"
              width={700}
              height={450}
              priority
              style={{ width: "100%", height: "auto" }}
              className={styles.heroImg}
            />
          </div>

          {/* Floating Metric Card */}
          <div className={styles.floatingCard}>
            <div className={styles.floatingIcon}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                <polyline points="17 6 23 6 23 12"></polyline>
              </svg>
            </div>
            <div>
              <div className={styles.floatingTitle}>Proven Transformation</div>
              <div className={styles.floatingSubtitle}>Strategic Intelligence &amp; GTM</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
