import styles from "./ModelInfoPanel.module.css";

export default function ModelInfoPanel() {
  return (
    <div className={styles.panel}>
      <div className={styles.iconWrap}>
        <span className={styles.icon}>🧠</span>
      </div>
      <h2 className={styles.title}>How the Model Works</h2>
      <p className={styles.desc}>
        This app uses <strong>Multiple Linear Regression</strong> trained
        entirely in JavaScript using <strong>Ordinary Least Squares (OLS)</strong>.
      </p>

      <div className={styles.steps}>
        <Step n="1" title="Data Collection" desc="80 housing samples with 6 features each (area, rooms, age, location…)" />
        <Step n="2" title="OLS Training" desc="Computes θ = (XᵀX)⁻¹ Xᵀy — the optimal coefficients that minimize prediction error." />
        <Step n="3" title="Prediction" desc="Price = θ₀ + θ₁·area + θ₂·beds + θ₃·baths + θ₄·age + θ₅·garage + θ₆·location" />
        <Step n="4" title="Explanation" desc="Feature contributions show how much each variable adds to or subtracts from the final price." />
      </div>

      <div className={styles.formula}>
        <p className={styles.formulaLabel}>OLS Formula</p>
        <p className={styles.formulaText}>θ = (XᵀX)⁻¹ Xᵀy</p>
      </div>

      <div className={styles.hint}>
        ← Fill in the property details and click <strong>Predict Price</strong>
      </div>
    </div>
  );
}

function Step({ n, title, desc }) {
  return (
    <div className={styles.step}>
      <div className={styles.stepNum}>{n}</div>
      <div>
        <p className={styles.stepTitle}>{title}</p>
        <p className={styles.stepDesc}>{desc}</p>
      </div>
    </div>
  );
}
