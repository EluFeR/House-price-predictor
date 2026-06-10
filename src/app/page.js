"use client";
import { useState } from "react";
import PredictionForm from "@/components/PredictionForm";
import ResultPanel from "@/components/ResultPanel";
import ModelInfoPanel from "@/components/ModelInfoPanel";
import styles from "./page.module.css";

export default function Home() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handlePredict(formData) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>⬡</span>
            <span className={styles.logoText}>HouseSense</span>
          </div>
          <div className={styles.badge}>ML Course Project</div>
        </div>
      </header>

      <section className={styles.hero}>
        <p className={styles.heroEyebrow}>Multiple Linear Regression</p>
        <h1 className={styles.heroTitle}>
          Predict House Prices<br />
          <span className={styles.heroAccent}>with Machine Learning</span>
        </h1>
        <p className={styles.heroSub}>
          Enter property details below. The model was trained on 80 housing samples
          using Ordinary Least Squares (OLS) regression — entirely in JavaScript, no external ML library.
        </p>
      </section>

      <div className={styles.grid}>
        <div className={styles.left}>
          <PredictionForm onPredict={handlePredict} loading={loading} />
          {error && <div className={styles.error}>⚠ {error}</div>}
        </div>
        <div className={styles.right}>
          {result ? (
            <ResultPanel result={result} />
          ) : (
            <ModelInfoPanel />
          )}
        </div>
      </div>

      <footer className={styles.footer}>
        Built with Next.js · Multiple Linear Regression · OLS · No external ML library
      </footer>
    </main>
  );
}
