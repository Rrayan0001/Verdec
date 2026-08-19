import SpotlightCard from "./SpotlightCard";
import styles from "./Services.module.css";

interface ServiceBlock {
  id: string;
  title: string;
  icon: React.ReactNode;
  items: string[];
}

const servicesData: ServiceBlock[] = [
  {
    id: "strategic-growth",
    title: "Strategic Growth & GTM Enablement",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="19" x2="12" y2="5"></line>
        <polyline points="5 12 12 5 19 12"></polyline>
      </svg>
    ),
    items: [
      "Global Strategic Partnerships",
      "Go-to-Market (GTM) Strategy & Execution",
      "Business Development & Revenue Acceleration",
      "Market Entry & Expansion Strategies",
      "Strategic Collaborations & Ecosystem Building",
      "Growth Frameworks & Transformation Programs",
    ],
  },
  {
    id: "research-intelligence",
    title: "Research, Intelligence & Consulting",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
    ),
    items: [
      "Market Research & Competitive Intelligence",
      "AI-Based Strategic Intelligence & Decision Support",
      "Business Intelligence & Performance Analytics",
      "Strategic Advisory & Consulting Services",
      "Business Model Innovation & Transformation",
      "Industry & Opportunity Assessment",
    ],
  },
  {
    id: "technology-platforms",
    title: "Technology & Platform Building",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
      </svg>
    ),
    items: [
      "Technology Platform Design & Development",
      "Software (SW) & Hardware (HW) Strategy Support",
      "Digital Transformation Programs",
      "Enterprise Systems & Intelligent Automation",
      "AI-Enabled Business Solutions",
      "Scalable Technology Ecosystem Development",
    ],
  },
  {
    id: "leadership-innovation",
    title: "Leadership, Process & Innovation",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
        <circle cx="9" cy="7" r="4"></circle>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
      </svg>
    ),
    items: [
      "Leadership Methodologies & Capability Building",
      "Process Leadership & Operational Excellence",
      "Organizational Transformation Frameworks",
      "Business Innovation Models & Methodologies",
      "Performance Improvement Systems",
      "Strategic Change Management",
    ],
  },
];

const investmentItems = [
  "Investment Advisory Support",
  "Startup & Innovation Ecosystem Enablement",
  "Strategic Venture Collaboration",
  "Business Scaling & Commercialization Support",
];

export default function Services() {
  return (
    <section className={styles.servicesSection} id="what-we-do">
      <div className="container">
        {/* Banner Card */}
        <div className={styles.introBanner}>
          <div className={styles.bannerCard}>
            <h2 className={styles.bannerTitle}>What We Do</h2>
            <p className={styles.bannerSubtitle}>
              We offer an integrated portfolio of strategic, consulting, technology, and business growth services across multiple industries and geographies.
            </p>
          </div>
        </div>

        {/* 2x2 Services Grid with 3D Spotlight Tilt */}
        <div className={styles.servicesGrid}>
          {servicesData.map((svc) => (
            <SpotlightCard key={svc.id} className={styles.serviceCard}>
              <div className={styles.cardHeader}>
                <div className={styles.cardIconBox}>{svc.icon}</div>
                <h3 className={styles.cardTitle}>{svc.title}</h3>
              </div>
              <ul className={styles.serviceList}>
                {svc.items.map((item, idx) => (
                  <li key={idx} className={styles.serviceItem}>
                    <span className={styles.itemBullet}></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>

        {/* 5th Card: Investment & Growth Enablement */}
        <div className={styles.investmentRow}>
          <SpotlightCard className={`${styles.serviceCard} ${styles.investmentCard}`}>
            <div className={styles.cardHeader}>
              <div className={styles.cardIconBox}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="1" x2="12" y2="23"></line>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
              <h3 className={styles.cardTitle}>Investment &amp; Growth Enablement</h3>
            </div>
            <div className={styles.investmentGrid}>
              {investmentItems.map((item, idx) => (
                <div key={idx} className={styles.serviceItem}>
                  <span className={styles.itemBullet}></span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
