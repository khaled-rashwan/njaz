import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

export default function AboutPage() {
  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <Image src="/logo.svg" alt="Njaz Logo" width={40} height={40} />
          <span className={styles.logoText}>Njaz</span>
        </div>
        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>Home</Link>
          <Link href="/about" className={styles.navLink}>About</Link>
          <Link href="#" className={styles.navLink}>Solutions</Link>
          <Link href="#" className={styles.navLink}>Resources</Link>
        </nav>
        <div className={styles.authButtons}>
          <Link href="#" className={styles.loginButton}>Login</Link>
          <Link href="#" className={styles.registerButton}>Register</Link>
        </div>
      </header>

      {/* Main Content */}
      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <h1 className={styles.heroTitle}>Engineered for Excellence</h1>
          <p className={styles.heroSubtitle}>
            Where decades of engineering expertise meet cutting-edge technology
          </p>
        </section>

        {/* Mission Section */}
        <section className={styles.section}>
          <div className={styles.contentWrapper}>
            <h2 className={styles.sectionTitle}>Our Mission</h2>
            <p className={styles.sectionText}>
              Njaz bridges the gap between complex engineering challenges and practical, 
              intelligent solutions. We believe that advanced control systems and optimization 
              tools shouldn't require PhD-level expertise to implement. Our mission is to 
              democratize engineering excellence through accessible, cloud-powered platforms.
            </p>
          </div>
        </section>

        {/* Expertise Section */}
        <section className={styles.expertiseSection}>
          <h2 className={styles.sectionTitle}>Built on Deep Expertise</h2>
          <div className={styles.expertiseGrid}>
            <div className={styles.expertiseCard}>
              <div className={styles.expertiseIcon}>⚡</div>
              <h3 className={styles.expertiseTitle}>Power Systems Engineering</h3>
              <p className={styles.expertiseText}>
                Advanced optimization algorithms and physics-informed AI for power system 
                challenges, backed by doctoral-level research and real-world implementation.
              </p>
            </div>
            <div className={styles.expertiseCard}>
              <div className={styles.expertiseIcon}>🏭</div>
              <h3 className={styles.expertiseTitle}>Process Engineering</h3>
              <p className={styles.expertiseText}>
                Specialized in power optimization and process control, bringing industrial 
                efficiency solutions from concept to deployment.
              </p>
            </div>
            <div className={styles.expertiseCard}>
              <div className={styles.expertiseIcon}>☁️</div>
              <h3 className={styles.expertiseTitle}>Cloud Architecture</h3>
              <p className={styles.expertiseText}>
                Enterprise-grade cloud infrastructure on AWS and Google Cloud, ensuring 
                scalability, security, and global accessibility.
              </p>
            </div>
            <div className={styles.expertiseCard}>
              <div className={styles.expertiseIcon}>🌍</div>
              <h3 className={styles.expertiseTitle}>Global Engineering Experience</h3>
              <p className={styles.expertiseText}>
                Decades of hands-on experience across Gulf region and North America, 
                solving complex challenges in diverse industrial environments.
              </p>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className={styles.visionSection}>
          <div className={styles.contentWrapper}>
            <h2 className={styles.sectionTitle}>Our Vision</h2>
            <p className={styles.sectionText}>
              We envision a future where engineers spend less time on repetitive tuning 
              and more time on innovation. Where optimal control isn't a luxury but a 
              standard. Where complex problems are solved in milliseconds, not months.
            </p>
            <p className={styles.sectionText}>
              Njaz is building that future—one intelligent solution at a time.
            </p>
          </div>
        </section>

        {/* Team Section */}
        <section className={styles.teamSection}>
          <h2 className={styles.sectionTitle}>Leadership Team</h2>
          <div className={styles.teamGrid}>
            <div className={styles.teamCard}>
              <div className={styles.teamRole}>CEO</div>
              <h3 className={styles.teamName}>Mohammed Abdurrazek</h3>
              <p className={styles.teamBio}>
                Investor and visionary leader with extensive engineering expertise spanning 
                Gulf and Canadian markets. Specialized in drilling engineering with a 
                comprehensive understanding of industrial operations.
              </p>
            </div>
            <div className={styles.teamCard}>
              <div className={styles.teamRole}>Process Engineering Lead</div>
              <h3 className={styles.teamName}>Reda Rashwan</h3>
              <p className={styles.teamBio}>
                Expert in process optimization and power efficiency. Drives innovative 
                solutions for industrial process control and energy optimization.
              </p>
            </div>
            <div className={styles.teamCard}>
              <div className={styles.teamRole}>Chief Technology Officer</div>
              <h3 className={styles.teamName}>Khaled Rashed</h3>
              <p className={styles.teamBio}>
                Cloud architect specializing in AWS and Google Cloud platforms. Power 
                systems engineer pursuing doctoral research in advanced control systems 
                and optimization.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.ctaSection}>
          <h2 className={styles.ctaTitle}>Ready to Transform Your Engineering?</h2>
          <p className={styles.ctaText}>
            Join the engineers who are already saving time and achieving optimal results with Njaz.
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/" className={styles.ctaPrimary}>Explore Solutions</Link>
            <Link href="#" className={styles.ctaSecondary}>Contact Us</Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerLogo}>
            <Image src="/logo.svg" alt="Njaz Logo" width={32} height={32} />
            <span className={styles.footerLogoText}>Njaz</span>
          </div>
          <div className={styles.footerLinks}>
            <Link href="/" className={styles.footerLink}>Home</Link>
            <Link href="/about" className={styles.footerLink}>About</Link>
            <Link href="#" className={styles.footerLink}>Privacy</Link>
            <Link href="#" className={styles.footerLink}>Terms</Link>
          </div>
          <div className={styles.footerCopy}>
            © 2024 Njaz. Engineering Accomplished.
          </div>
        </div>
      </footer>
    </div>
  );
}
