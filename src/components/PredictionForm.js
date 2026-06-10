"use client";
import { useState } from "react";
import styles from "./PredictionForm.module.css";

const DEFAULTS = {
  area: 1500,
  bedrooms: 3,
  bathrooms: 2,
  age: 10,
  garage: 1,
  location: 7,
};

export default function PredictionForm({ onPredict, loading }) {
  const [values, setValues] = useState(DEFAULTS);

  function set(key, val) {
    setValues(v => ({ ...v, [key]: val }));
  }

  function handleSubmit() {
    onPredict(values);
  }

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.cardTitle}>Property Details</h2>
        <p className={styles.cardSub}>Adjust the sliders to describe the property</p>
      </div>

      <div className={styles.fields}>
        <SliderField
          label="Living Area"
          unit="sq ft"
          value={values.area}
          min={500} max={4000} step={50}
          onChange={v => set("area", v)}
          color="accent"
        />
        <SliderField
          label="Bedrooms"
          unit="rooms"
          value={values.bedrooms}
          min={1} max={7} step={1}
          onChange={v => set("bedrooms", v)}
          color="accent2"
        />
        <SliderField
          label="Bathrooms"
          unit="rooms"
          value={values.bathrooms}
          min={1} max={5} step={1}
          onChange={v => set("bathrooms", v)}
          color="accent2"
        />
        <SliderField
          label="Property Age"
          unit="years"
          value={values.age}
          min={0} max={60} step={1}
          onChange={v => set("age", v)}
          color="accent3"
        />
        <SliderField
          label="Location Score"
          unit="/ 10"
          value={values.location}
          min={1} max={10} step={1}
          onChange={v => set("location", v)}
          color="accent"
        />

        <div className={styles.field}>
          <div className={styles.fieldHeader}>
            <span className={styles.fieldLabel}>Garage Spaces</span>
            <span className={styles.fieldValue}>{values.garage}</span>
          </div>
          <div className={styles.garageButtons}>
            {[0, 1, 2].map(n => (
              <button
                key={n}
                className={`${styles.garageBtn} ${values.garage === n ? styles.garageBtnActive : ""}`}
                onClick={() => set("garage", n)}
              >
                {n === 0 ? "None" : n === 1 ? "1 car" : "2 cars"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        className={`${styles.predictBtn} ${loading ? styles.predictBtnLoading : ""}`}
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <><span className={styles.spinner} /> Predicting...</>
        ) : (
          <><span>⚡</span> Predict Price</>
        )}
      </button>
    </div>
  );
}

function SliderField({ label, unit, value, min, max, step, onChange, color }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className={styles.field}>
      <div className={styles.fieldHeader}>
        <span className={styles.fieldLabel}>{label}</span>
        <span className={`${styles.fieldValue} ${styles[`color_${color}`]}`}>
          {value.toLocaleString()} <span className={styles.unit}>{unit}</span>
        </span>
      </div>
      <div className={styles.sliderTrack}>
        <div className={`${styles.sliderFill} ${styles[`fill_${color}`]}`} style={{ width: `${pct}%` }} />
        <input
          type="range"
          className={styles.slider}
          min={min} max={max} step={step}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
        />
      </div>
      <div className={styles.sliderLabels}>
        <span>{min.toLocaleString()}</span>
        <span>{max.toLocaleString()}</span>
      </div>
    </div>
  );
}
