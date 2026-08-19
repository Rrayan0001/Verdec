"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Navbar.module.css";

interface NavbarProps {
  onOpenModal: () => void;
}

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.brand} onClick={closeMobile}>
          <div className={styles.logoWrapper}>
            <Image
              src="/logo.png"
              alt="Verdek Informatik"
              width={160}
              height={44}
              priority
              style={{ width: "auto", height: "auto" }}
              className={styles.logoImg}
            />
          </div>
          <span className={styles.brandTagline}>
            Strategic Intelligence, Innovation &amp; Technology
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.navMenu}>
          <a href="#about" className={styles.navLink}>
            About
          </a>
          <a href="#what-we-do" className={styles.navLink}>
            What We Do
          </a>
          <a href="#differentiators" className={styles.navLink}>
            Differentiators
          </a>
          <a href="#contacts" className={styles.navLink}>
            Contact
          </a>
        </nav>

        {/* Desktop CTAs */}
        <div className={styles.navActions}>
          <a href="tel:+919996336909" className={styles.btnCall}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            Call Us
          </a>
          <button type="button" onClick={onOpenModal} className={styles.btnEnquire}>
            Enquire Now
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          aria-label="Toggle navigation"
          className={`${styles.mobileToggle} ${mobileMenuOpen ? styles.open : ""}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
        </button>

        {/* Mobile Dropdown Menu */}
        <div className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.show : ""}`}>
          <a href="#about" className={styles.mobileNavLink} onClick={closeMobile}>
            About
          </a>
          <a href="#what-we-do" className={styles.mobileNavLink} onClick={closeMobile}>
            What We Do
          </a>
          <a href="#differentiators" className={styles.mobileNavLink} onClick={closeMobile}>
            Differentiators
          </a>
          <a href="#contacts" className={styles.mobileNavLink} onClick={closeMobile}>
            Contact
          </a>
          <div className={styles.mobileActions}>
            <a href="tel:+919996336909" className={styles.btnCall} onClick={closeMobile}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              Call: +91 99963 36909
            </a>
            <button
              type="button"
              onClick={() => {
                closeMobile();
                onOpenModal();
              }}
              className={styles.btnEnquire}
            >
              Enquire Now
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
