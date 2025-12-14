import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCloud, faBrain, faLink } from '@fortawesome/free-solid-svg-icons';

export default function HomePage() {
  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <Image src="/logo.svg" alt="Njaz Logo" width={50} height={50} priority />
          <span className={styles.logoText}>Njaz</span>
        </div>
        <nav className={styles.nav}>
          <Link href="#products" className={styles.navLink}>Products</Link>
          <Link href="#solutions" className={styles.navLink}>Solutions</Link>
          <Link href="#about" className={styles.navLink}>About</Link>
          <Link href="#docs" className={styles.navLink}>Docs</Link>
        </nav>
        <div className={styles.authButtons}>
          <Link href="/auth/signin" className={styles.loginButton}>Login</Link>
          <Link href="/auth/signup" className={styles.registerButton}>Register</Link>
        </div>
      </header>

      {/* Body Grid for Overlapping Sections */}
      <div className={styles.bodyGrid}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroBackground}>
            <Image
              src="/background.png"
              alt="Background"
              fill
              style={{ objectFit: "cover", objectPosition: "center" }}
              priority
            />
            <div className={styles.heroOverlay} />
          </div>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Engineering Accomplished
            </h1>
            <p className={styles.heroSubtitle}>
              Cloud-native tools for intelligent control and power system optimization.
            </p>
            <p className={styles.heroSubtitle2}>
              Built by engineers, for engineers.
            </p>
            <div className={styles.heroCta}>
              <Link href="/pid-tuner" className={styles.ctaPrimary}>
                Launch PID Tuner
              </Link>
              <Link href="/pinn-power" className={styles.ctaSecondary}>
                Explore PINN Power API
              </Link>
            </div>
          </div>
        </section>

        {/* Our Suite Section */}
        <section className={styles.ourSuite}>
          <h2 className={styles.suiteTitle}>Our Suite</h2>
          <div className={styles.suiteGrid}>
            <div className={styles.suiteCard + ' ' + styles.pidCard}>
              <div className={styles.suiteIcon}>
                <Image src="/PID.svg" alt="Njaz Control (PID)" width={50} height={50} />
              </div>
              <div className={styles.suiteContent}>
                <h3 className={styles.suiteCardTitle}>Njaz Control (PID)</h3>
                <p className={styles.suiteCardDescription}>
                  Visual, intelligent loop tuning for factory automation. Simulate, optimize, and export parameters instantly.
                </p>
                <Link href="/pid-tuner" className={styles.pidButton}>
                  Try Online
                </Link>
              </div>
            </div>
            <div className={styles.suiteCard + ' ' + styles.pinnCard}>
              <div className={styles.suiteIcon}>
                <Image src="/PINN.svg" alt="Njaz Power (PINN)" width={50} height={50} />
              </div>
              <div className={styles.suiteContent}>
                <h3 className={styles.suiteCardTitle}>Njaz Power (PINN)</h3>
                <p className={styles.suiteCardDescription}>
                  Physics-informed AI for power system problems. Solve optimal dispatch and load flow in milliseconds.
                </p>
                <Link href="/pinn-power" className={styles.pinnButton}>
                  View API
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Why Njaz Section */}
        <section id="why-njaz" className={styles.whyNjaz}>
        <h2 className={styles.sectionTitle}>Why Njaz?</h2>
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <FontAwesomeIcon icon={faCloud} />
            </div>
            <h3 className={styles.featureTitle}>Browser-Based</h3>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <FontAwesomeIcon icon={faBrain} />
            </div>
            <h3 className={styles.featureTitle}>SME Expertise</h3>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <FontAwesomeIcon icon={faLink} />
            </div>
            <h3 className={styles.featureTitle}>Unified Ecosystem</h3>
          </div>
        </div>
      </section>
      </div>

      {/* Minimal Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerBrand}>
            <Image src="/logo.svg" alt="Njaz Logo" width={40} height={40} />
            <span className={styles.footerLogoText}>Njaz</span>
          </div>
          <div className={styles.footerLinks}>
            <Link href="#terms">Terms of Service</Link>
            <Link href="#privacy">Privacy Policy</Link>
            <Link href="#contact">Contact</Link>
          </div>
          <div className={styles.footerCopyright}>
            <p>© 2024 Njaz.org. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
