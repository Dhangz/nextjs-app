import Image from "next/image";
import Link from "next/link";
import styles from "./site-header.module.css";

export default function SiteHeader({ activePage }) {
  const loginIsActive = activePage === "login";
  const signupIsActive = activePage === "signup" || !activePage;

  return (
    <header className={styles.header}>
      <Link className={styles.brand} href="/" aria-label="MDRRMO Kalayaan home">
        <Image
          className={styles.logo}
          src="/kalayaan_logo.png"
          alt="Municipality of Kalayaan seal"
          width={1990}
          height={1987}
        />
        <span className={styles.brandCopy}>
          <strong>MDRRMO Kalayaan</strong>
          <span>PALAWAN · OPERATIONS PORTAL</span>
        </span>
      </Link>

      <nav className={styles.navigation} aria-label="Account">
        <Link
          href="/login"
          className={`${styles.navButton} ${loginIsActive ? styles.activeButton : ""}`}
          aria-current={loginIsActive ? "page" : undefined}
        >
          Log in
        </Link>
        <Link
          href="/signup"
          className={`${styles.navButton} ${signupIsActive ? styles.activeButton : ""}`}
          aria-current={activePage === "signup" ? "page" : undefined}
        >
          Sign up
        </Link>
      </nav>
    </header>
  );
}
