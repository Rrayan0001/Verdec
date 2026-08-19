"use client";

import { useEffect, useState } from "react";
import styles from "./WelcomeIntro.module.css";

export default function WelcomeIntro() {
  const [visible, setVisible] = useState(true);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    // 3 seconds timer for welcome animation
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => setRemoved(true), 600); // Remove from DOM after fade-out transition
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleSkip = () => {
    setVisible(false);
    setTimeout(() => setRemoved(true), 600);
  };

  if (removed) return null;

  return (
    <div
      className={`${styles.welcomeOverlay} ${!visible ? styles.welcomeHidden : ""}`}
      onClick={handleSkip}
      role="banner"
      aria-label="Welcome to Verdek Informatik"
    >
      <div className={styles.bgGrid} />

      <button
        type="button"
        className={styles.skipBtn}
        onClick={(e) => {
          e.stopPropagation();
          handleSkip();
        }}
      >
        Skip &rarr;
      </button>

      <div className={styles.centerStage}>
        {/* Animated Chevron Symbol */}
        <div className={styles.logoBox}>
          <svg className={styles.chevronSvg} viewBox="0 0 120 120" fill="none">
            {/* Outer Chevron */}
            <path
              d="M30 20 L75 60 L30 100 L48 100 L93 60 L48 20 Z"
              fill="url(#welcomeGreen)"
            />
            {/* Inner Chevron */}
            <path
              d="M15 35 L45 60 L15 85 L28 85 L58 60 L28 35 Z"
              fill="url(#welcomeLime)"
            />
            <defs>
              <linearGradient id="welcomeGreen" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0e4826" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>
              <linearGradient id="welcomeLime" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#48bb44" />
                <stop offset="100%" stopColor="#86efac" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Title */}
        <h1 className={styles.brandHeading}>
          Verdek
          <span className={styles.brandSub}>INFORMATIK</span>
        </h1>

        {/* Shimmer Line */}
        <div className={styles.dividerLine} />

        {/* Tagline */}
        <p className={styles.tagline}>
          Strategic Intelligence &bull; Innovation &bull; Technology
        </p>
      </div>

      {/* 3-second Progress Line */}
      <div className={styles.progressBarContainer}>
        <div className={styles.progressBarFill} />
      </div>
    </div>
  );
}
