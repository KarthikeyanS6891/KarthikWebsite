import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.kicker}>Technology Module Leader</p>
        <h1 className={styles.title}>
          Hi, I&apos;m <span className={styles.accent}>Karthikeyan S</span>
        </h1>
        <p className={styles.lead}>
          I lead engineering teams that design, build, and ship reliable enterprise software.
          I care about clean architecture, pragmatic delivery, and growing the people around me.
        </p>
        <div className={styles.ctas}>
          <a href="#contact" className={styles.primary}>Get in touch</a>
          <a href="#about" className={styles.ghost}>About me</a>
        </div>
      </div>
    </section>
  );
}
