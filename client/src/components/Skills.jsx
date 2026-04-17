import styles from './Skills.module.css';

const GROUPS = [
  {
    title: 'Leadership',
    items: [
      'Technical module ownership',
      'Team mentoring & code review',
      'Architecture & design reviews',
      'Stakeholder communication',
      'Agile delivery (Scrum / Kanban)',
    ],
  },
  {
    title: 'Backend',
    items: [
      'Node.js / Express',
      'C# / .NET',
      'REST API design',
      'Authentication & security',
      'Performance & profiling',
    ],
  },
  {
    title: 'Frontend',
    items: [
      'React',
      'JavaScript / TypeScript',
      'Responsive layouts',
      'Component architecture',
      'Accessibility (WCAG)',
    ],
  },
  {
    title: 'Data & Platform',
    items: [
      'Microsoft SQL Server',
      'T-SQL & query tuning',
      'Azure / cloud services',
      'CI/CD pipelines',
      'Observability & logging',
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <p className="section-kicker">Skills</p>
        <h2 className="section-title">What I work with day to day.</h2>
        <p className="section-lead">
          A mix of the technical depth that keeps teams unblocked and the leadership skills
          that help them move fast together.
        </p>

        <div className={styles.grid}>
          {GROUPS.map((g) => (
            <div key={g.title} className={styles.card}>
              <h3 className={styles.heading}>{g.title}</h3>
              <ul className={styles.list}>
                {g.items.map((item) => (
                  <li key={item}>
                    <span className={styles.bullet} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
