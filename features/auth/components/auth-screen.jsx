"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Anchor,
  Button,
  Checkbox,
  Divider,
  Group,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import styles from "./auth-screen.module.css";

const copy = {
  login: {
    eyebrow: "WELCOME BACK",
    title: "Sign in to your account",
    description: "Pick up right where you left off.",
    button: "Sign in",
    prompt: "New to Northstar?",
    link: "Create an account",
    href: "/signup",
  },
  signup: {
    eyebrow: "GET STARTED",
    title: "Create your account",
    description: "A more focused workday starts here.",
    button: "Create account",
    prompt: "Already have an account?",
    link: "Sign in",
    href: "/login",
  },
  reset: {
    eyebrow: "PASSWORD HELP",
    title: "Reset your password",
    description: "Enter your email and we'll help you get back in.",
    button: "Send reset link",
    prompt: "Remembered your password?",
    link: "Back to sign in",
    href: "/login",
  },
};

export default function AuthScreen({ mode }) {
  const [submitted, setSubmitted] = useState(false);
  const content = copy[mode];

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link
          className={styles.headerBrand}
          href="/login"
          aria-label="Kalayaan MDRRMO portal"
        >
          <span className={styles.headerBrandMark} aria-hidden="true">
            K
          </span>
          <span className={styles.headerBrandCopy}>
            <strong>Kalayaan MDRRMO</strong>
            <span>OPERATIONS PORTAL</span>
          </span>
        </Link>
        <nav className={styles.headerActions} aria-label="Account navigation">
          <Button
            component={Link}
            href="/login"
            variant="subtle"
            className={styles.headerButton}
            aria-current={mode !== "signup" ? "page" : undefined}
          >
            Login
          </Button>
          <Button
            component={Link}
            href="/signup"
            variant="subtle"
            className={styles.headerButton}
            aria-current={mode === "signup" ? "page" : undefined}
          >
            Sign up
          </Button>
        </nav>
      </header>

      <section className={styles.authCard} aria-label="Account access">
        <aside className={styles.brandPanel}>
          <Link
            className={styles.brand}
            href="/login"
            aria-label="Kalayaan MDRRMO portal home"
          >
            <Image
              className={styles.municipalLogo}
              src="/kalayaan-seal.png"
              alt="Municipality of Kalayaan seal"
              width={640}
              height={337}
              unoptimized
            />
            <span>MDRRMO Kalayaan</span>
          </Link>

          <div className={styles.brandMessage}>
            <Text className={styles.panelEyebrow}>
              MDRRMO KALAYAAN, PALAWAN
            </Text>
            <Title order={1} className={styles.panelTitle}>
              Prepared for Kalayaan. Ready to respond.
            </Title>
            <Text className={styles.panelDescription}>
              Support disaster preparedness, local hazard monitoring, and
              coordinated response across Kalayaan, Palawan.
            </Text>

            {/* <div className={styles.workspacePreview} aria-hidden="true">
              <div className={styles.previewTop}>
                <span className={styles.previewDot} />
                <span className={styles.previewDot} />
                <span className={styles.previewDot} />
                <span className={styles.previewLabel}>KALAYAAN MDRRMO</span>
              </div>
              <div className={styles.previewBody}>
                <div className={styles.previewHeading}>
                  Response coordination
                </div>
                <div className={styles.previewTask}>
                  <span className={styles.taskCheck}>✓</span>
                  <span>Monitor local hazard reports</span>
                  <span className={styles.taskTag}>MONITORING</span>
                </div>
                <div className={styles.previewTask}>
                  <span className={styles.taskCheck} />
                  <span>Coordinate response teams</span>
                  <span className={styles.taskTag}>RESPONSE</span>
                </div>
                <div className={styles.previewTask}>
                  <span className={styles.taskCheck} />
                  <span>Track evacuation and relief needs</span>
                  <span className={styles.taskTag}>COMMUNITY</span>
                </div>
              </div>
              <div className={styles.previewFooter}>
                <span className={styles.avatarStack}>
                  <i>K</i>
                  <i>P</i>
                  <i>R</i>
                </span>
                <span>Working together for a prepared Kalayaan</span>
              </div>
            </div> */}
          </div>

          <Text className={styles.panelFooter}>
            Preparedness, coordination, and response for Kalayaan.
          </Text>
        </aside>

        <div className={styles.formPanel}>
          <div className={styles.mobileBrand}>
            <Image
              className={styles.municipalLogo}
              src="/kalayaan-seal.png"
              alt="Municipality of Kalayaan seal"
              width={640}
              height={337}
              unoptimized
            />
            <span>MDRRMO Kalayaan</span>
          </div>

          <div className={styles.formContent}>
            <Text className={styles.formEyebrow}>{content.eyebrow}</Text>
            <Title order={2} className={styles.formTitle}>
              {content.title}
            </Title>
            <Text className={styles.formDescription}>
              {content.description}
            </Text>

            <form className={styles.form} onSubmit={handleSubmit}>
              {mode === "signup" && (
                <TextInput
                  label="Your name"
                  name="name"
                  placeholder="Alex Morgan"
                  autoComplete="name"
                  required
                />
              )}
              <TextInput
                label="Email address"
                name="email"
                type="email"
                placeholder="you@company.com"
                autoComplete="email"
                required
              />
              {mode !== "reset" && (
                <PasswordInput
                  label="Password"
                  name="password"
                  placeholder={
                    mode === "signup"
                      ? "At least 8 characters"
                      : "Enter your password"
                  }
                  autoComplete={
                    mode === "signup" ? "new-password" : "current-password"
                  }
                  minLength={mode === "signup" ? 8 : undefined}
                  required
                />
              )}

              {mode === "login" && (
                <Group className={styles.formOptions} justify="space-between">
                  <Checkbox
                    label="Remember me"
                    name="remember"
                    color="#7c3aed"
                    size="xs"
                  />
                  <Anchor
                    component={Link}
                    href="/forgot-password"
                    className={styles.textLink}
                  >
                    Forgot password?
                  </Anchor>
                </Group>
              )}

              {submitted && (
                <Text className={styles.statusMessage} role="status">
                  Authentication isn&apos;t connected yet. Your details
                  haven&apos;t been sent.
                </Text>
              )}

              <Button type="submit" className={styles.submitButton} fullWidth>
                {content.button}
                <span aria-hidden="true">→</span>
              </Button>
            </form>

            {mode === "login" && (
              <>
                <Divider
                  className={styles.divider}
                  label="OR CONTINUE WITH"
                  labelPosition="center"
                />
                <Button
                  type="button"
                  variant="default"
                  className={styles.googleButton}
                  fullWidth
                  onClick={() => setSubmitted(true)}
                >
                  <span className={styles.googleG} aria-hidden="true">
                    G
                  </span>
                  Continue with Google
                </Button>
              </>
            )}

            <Text className={styles.formPrompt}>
              {content.prompt}{" "}
              <Anchor
                component={Link}
                href={content.href}
                className={styles.textLink}
              >
                {content.link}
              </Anchor>
            </Text>
          </div>

          <Text className={styles.legalNote}>
            Authentication isn&apos;t connected to a provider yet.
          </Text>
        </div>
      </section>
    </main>
  );
}
