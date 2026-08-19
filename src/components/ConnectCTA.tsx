"use client";

import Image from "next/image";
import styles from "./ConnectCTA.module.css";

interface ConnectCTAProps {
  onOpenModal: () => void;
}

export default function ConnectCTA({ onOpenModal }: ConnectCTAProps) {
  return (
    <section className={styles.ctaSection}>
      <div className="container">
        <div className={styles.ctaCard}>
          {/* Left Column: Image */}
          <div className={styles.imageFrame}>
            <Image
              src="/connect.jpg"
              alt="Verdek Strategic Collaboration"
              width={600}
              height={450}
              style={{ width: "100%", height: "auto" }}
              className={styles.connectImg}
            />
          </div>

          {/* Right Column: Content */}
          <div className={styles.contentWrapper}>
            <div className="section-tag section-tag-dark" style={{ marginBottom: "16px" }}>
              Start Collaboration
            </div>
            <h2 className={styles.ctaTitle}>Get Connected with Verdek</h2>
            <p className={styles.ctaText}>
              Book a structured strategic consultation to explore services and solutions of Verdek.
            </p>

            <div className={styles.ctaButtons}>
              <button
                type="button"
                onClick={onOpenModal}
                className={styles.btnEnquireWhite}
              >
                Enquire Now
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
              <a href="tel:+919996336909" className={styles.btnCallTransparent}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                Call: +91 99963 36909
              </a>
            </div>

            <div className={styles.ctaHighlights}>
              <div className={styles.highlightItem}>
                <div className={styles.highlightIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <div className={styles.highlightLabel}>Tailored Strategic Advisory</div>
              </div>

              <div className={styles.highlightItem}>
                <div className={styles.highlightIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <div className={styles.highlightLabel}>AI &amp; Platform Enablement</div>
              </div>

              <div className={styles.highlightItem}>
                <div className={styles.highlightIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <div className={styles.highlightLabel}>Rapid GTM &amp; Execution</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
