import styles from './About.module.css';

const HIGHLIGHTS = [
  { label: 'Years in software', value: '12+' },
  { label: 'Teams led', value: '4' },
  { label: 'Production releases', value: '100+' },
];

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <p className="section-kicker">About me</p>
        <h2 className="section-title">A technology leader who still loves the craft.</h2>
        <p className="section-lead">
          I am a Technology Module Leader with hands-on experience across the full stack &mdash;
          from database design and API development to front-end architecture and release
          engineering. I enjoy turning ambiguous requirements into clear, shippable plans and
          helping engineers do their best work.
        </p>

        <div className={styles.grid}>
          <div className={styles.card}>
            <h3>What I do</h3>
            <p>
              Lead module-level technical design, review code and architecture, and partner with
              product to prioritize work that delivers real value. I balance delivery with
              sustainability &mdash; shipping fast without creating debt the team will regret.
            </p>
          </div>
          <div className={styles.card}>
            <h3>How I work</h3>
            <p>
              Clear ownership, short feedback loops, and decisions made with data. I believe
              great software comes from great teams, so I invest in mentoring, code review, and
              documentation alongside the features we ship.
            </p>
          </div>
        </div>

        <div className={styles.stats}>
          {HIGHLIGHTS.map((h) => (
            <div key={h.label} className={styles.stat}>
              <div className={styles.value}>{h.value}</div>
              <div className={styles.label}>{h.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
