import styles from "./Differentiators.module.css";

const diffPoints = [
  "Strategic Intelligence",
  "Leadership Methodologies",
  "AI-Based Decision Frameworks",
  "Business Models & Innovation Systems",
  "Market Intelligence & GTM Excellence",
  "Process Leadership & Transformation",
  "Technology Platform Development",
  "Business Intelligence & Analytics",
];

const approachSteps = [
  { step: "01", name: "Research" },
  { step: "02", name: "Intelligence" },
  { step: "03", name: "Strategy" },
  { step: "04", name: "Framework" },
  { step: "05", name: "Technology" },
  { step: "06", name: "Execution" },
  { step: "07", name: "Growth" },
];

export default function Differentiators() {
  return (
    <section className={styles.diffSection} id="differentiators">
      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className="section-tag">Competitive Advantage</div>
          <h2 className={styles.sectionTitle}>Our Differentiators &amp; Methodology</h2>
          <p className={styles.sectionSubtitle}>
            A multidisciplinary execution engine combining deep strategic intelligence, AI decision architectures, and scalable technology delivery.
          </p>
        </div>

        {/* 1. Multidisciplinary Checklist */}
        <div className={styles.checklistContainer}>
          <h3 className={styles.checklistTitle}>
            <span className={styles.checkBadgeIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </span>
            Integrated Multidisciplinary Capabilities
          </h3>

          <div className={styles.checkGrid}>
            {diffPoints.map((point, idx) => (
              <div key={idx} className={styles.checkCard}>
                <div className={styles.checkDot}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Structured Approach Pipeline */}
        <div className={styles.approachCard}>
          <div className={styles.approachHeader}>
            <div className={styles.approachIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="2" y1="12" x2="22" y2="12"></line>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
            </div>
            <div>
              <h3 className={styles.approachTitle}>Our Approach</h3>
              <p className={styles.approachIntro}>
                We follow a structured, end-to-end value-creation methodology:
              </p>
            </div>
          </div>

          <div className={styles.pipelineTrack}>
            {approachSteps.map((item, idx) => (
              <div key={idx} className={styles.pipelineNode}>
                <span className={styles.nodeStepNum}>Step {item.step}</span>
                <span className={styles.nodeLabel}>{item.name}</span>
              </div>
            ))}
          </div>

          <div className={styles.approachSummary}>
            <strong>Outcome Driven:</strong> This structured lifecycle enables organizations to move from ideas to implementation with speed, clarity, scalability, and measurable impact.
          </div>
        </div>

        {/* 3. Vision & Mission Side-by-Side */}
        <div className={styles.visionMissionGrid}>
          {/* Vision */}
          <div className={styles.vmCard}>
            <div className={styles.vmHeader}>
              <div className={styles.vmIcon}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </div>
              <h3 className={styles.vmTitle}>Vision</h3>
            </div>
            <p className={styles.vmText}>
              To become a globally trusted strategic, innovation, and technology partner helping organizations build intelligent, future-ready, scalable businesses.
            </p>
          </div>

          {/* Mission */}
          <div className={styles.vmCard}>
            <div className={styles.vmHeader}>
              <div className={styles.vmIcon}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 14 14"></polyline>
                </svg>
              </div>
              <h3 className={styles.vmTitle}>Mission</h3>
            </div>
            <p className={styles.vmText}>
              To empower organizations through strategic intelligence, AI-enabled methodologies, business innovation, leadership frameworks, technology platforms, and execution excellence that drive sustainable growth and transformation.
            </p>
          </div>
        </div>

        {/* 4. Bottom Tagline Banner */}
        <div className={styles.taglineBanner}>
          We do not just advise &mdash; we partner, design, enable, and execute.
        </div>
      </div>
    </section>
  );
}
