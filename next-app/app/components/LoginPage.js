"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import styles from "./LoginPage.module.css";

export default function LoginPage() {
  const { data: session, status } = useSession();
  const loading = status === "loading";

  if (loading) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.spinner} />
          <p className={styles.subtitle}>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>

        {!session ? (
          <>
            {/* Microsoft logo */}
            <div className={styles.iconRing}>
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <path d="M4 4H17V17H4V4Z" fill="#F25022" />
                <path d="M19 4H32V17H19V4Z" fill="#7FBA00" />
                <path d="M4 19H17V32H4V19Z" fill="#00A4EF" />
                <path d="M19 19H32V32H19V19Z" fill="#FFB900" />
              </svg>
            </div>

            <h1 className={styles.title}>Welcome Back</h1>
            <p className={styles.subtitle}>
              Sign in with your Microsoft account to continue
            </p>

            <button
              className={styles.loginBtn}
              onClick={() => signIn("microsoft-entra-id")}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M2 2H9.5V9.5H2V2Z" fill="#F25022" />
                <path d="M10.5 2H18V9.5H10.5V2Z" fill="#7FBA00" />
                <path d="M2 10.5H9.5V18H2V10.5Z" fill="#00A4EF" />
                <path d="M10.5 10.5H18V18H10.5V10.5Z" fill="#FFB900" />
              </svg>
              Sign in with Microsoft
            </button>

          
          </>
        ) : (
          <>
            {/* Avatar */}
            <div className={styles.avatar}>
              {session.user?.name?.charAt(0).toUpperCase() ?? "U"}
            </div>

            <h1 className={styles.title}>
              Hello, {session.user?.name?.split(" ")[0]}!
            </h1>
            <p className={styles.subtitle}>{session.user?.email}</p>

            <div className={styles.infoBox}>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Full Name</span>
                <span className={styles.infoValue}>{session.user?.name}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Email</span>
                <span className={styles.infoValue}>{session.user?.email}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Status</span>
                <span className={styles.infoValueGreen}>✓ Authenticated</span>
              </div>
            </div>

            <button
              className={styles.logoutBtn}
              onClick={() => signOut({ callbackUrl: "/" })}
            >
              Sign Out
            </button>
          </>
        )}
      </div>
    </div>
  );
}
