import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerTop}>
          <div className={styles.brandGroup}>
            <div className={styles.footerLogoWrapper}>
              <Image
                src="/logo.png"
                alt="Verdek Informatik"
                width={150}
                height={40}
                style={{ width: "auto", height: "auto" }}
                className={styles.footerLogo}
              />
            </div>
            <p className={styles.footerTagline}>
              Strategic Intelligence, Innovation &amp; Technology enabling organizations to build future-ready, scalable businesses.
            </p>
          </div>

          <nav className={styles.footerNav}>
            <a href="#about" className={styles.footerLink}>
              About
            </a>
            <a href="#what-we-do" className={styles.footerLink}>
              What We Do
            </a>
            <a href="#differentiators" className={styles.footerLink}>
              Differentiators
            </a>
            <a href="#contacts" className={styles.footerLink}>
              Contact
            </a>
          </nav>
        </div>

        <div className={styles.divider}></div>

        <div className={styles.footerBottom}>
          <p>
            &copy; Copyright 2026 Verdek &mdash; All Rights Reserved
          </p>
          <p>
            Powered By{" "}
            <a
              href="https://gowidetechnologies.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.creditLink}
            >
              GoWide Technologies
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
