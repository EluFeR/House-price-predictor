"use client";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  Cell, ReferenceLine,
} from "recharts";
import styles from "./ResultPanel.module.css";

const COLORS = {
  positive: "#5b7fff",
  negative: "#ff6b6b",
};

function fmt(n) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function ResultPanel({ result }) {
  const { price, modelStats, contributions } = result;

  const chartData = contributions.map(c => ({
    name: c.name.replace(" (sq ft)", "").replace(" Score", "").replace(" (years)", ""),
    contribution: c.contribution,
    coefficient: c.coefficient,
  }));

  const maxAbs = Math.max(...chartData.map(d => Math.abs(d.contribution)));

  return (
    <div className={styles.panel}>
      {/* Price result */}
      <div className={styles.priceCard}>
        <p className={styles.priceLabel}>Predicted Price</p>
        <p className={styles.price}>{fmt(price)}</p>
        <div className={styles.priceMeta}>
          <span className={styles.metaTag}>
            R² = {(modelStats.r2 * 100).toFixed(1)}%
          </span>
          <span className={styles.metaTag}>
            MAE ≈ {fmt(modelStats.mae)}
          </span>
        </div>
      </div>

      {/* Model stats */}
      <div className={styles.statsRow}>
        <StatBox label="Algorithm" value="OLS Regression" />
        <StatBox label="Training Set" value={`${modelStats.samples} samples`} />
        <StatBox label="Accuracy (R²)" value={`${(modelStats.r2 * 100).toFixed(1)}%`} accent />
      </div>

      {/* Feature contribution chart */}
      <div className={styles.chartCard}>
        <h3 className={styles.chartTitle}>Feature Contributions to Predicted Price</h3>
        <p className={styles.chartSub}>How much each feature adds (+) or subtracts (−)</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 4, right: 16, bottom: 4, left: 8 }}
          >
            <XAxis
              type="number"
              domain={[-maxAbs * 1.1, maxAbs * 1.1]}
              tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
              tick={{ fill: "#7a8499", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fill: "#e8ecf4", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              width={90}
            />
            <Tooltip
              formatter={(v) => [fmt(v), "Contribution"]}
              contentStyle={{
                background: "#1e2433",
                border: "1px solid #2a3045",
                borderRadius: "8px",
                fontSize: 13,
              }}
              labelStyle={{ color: "#e8ecf4" }}
            />
            <ReferenceLine x={0} stroke="#2a3045" strokeWidth={1.5} />
            <Bar dataKey="contribution" radius={[0, 4, 4, 0]}>
              {chartData.map((entry, i) => (
                <Cell
                  key={i}
                  fill={entry.contribution >= 0 ? COLORS.positive : COLORS.negative}
                  fillOpacity={0.85}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Feature table */}
      <div className={styles.tableCard}>
        <h3 className={styles.tableTitle}>Coefficient Details</h3>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Your Value</th>
              <th>Coefficient</th>
              <th>Impact</th>
            </tr>
          </thead>
          <tbody>
            {contributions.map((c, i) => (
              <tr key={i}>
                <td>{c.name}</td>
                <td className={styles.mono}>{c.value}</td>
                <td className={styles.mono}>${c.coefficient.toLocaleString()}</td>
                <td className={`${styles.mono} ${c.contribution >= 0 ? styles.pos : styles.neg}`}>
                  {c.contribution >= 0 ? "+" : ""}{fmt(c.contribution)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatBox({ label, value, accent }) {
  return (
    <div className={styles.statBox}>
      <p className={styles.statLabel}>{label}</p>
      <p className={`${styles.statValue} ${accent ? styles.statAccent : ""}`}>{value}</p>
    </div>
  );
}
