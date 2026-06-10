/**
 * House Price Prediction Model
 * Uses Multiple Linear Regression trained on a synthetic dataset
 * inspired by real-world housing market patterns.
 *
 * Features:
 *   - area (sq ft)
 *   - bedrooms
 *   - bathrooms
 *   - age (years)
 *   - garage (0 or 1)
 *   - location score (1–10)
 */

// ─── Dataset (80 synthetic samples) ──────────────────────────────────────────
const DATASET = [
  { area: 850,  bedrooms: 2, bathrooms: 1, age: 30, garage: 0, location: 4, price: 145000 },
  { area: 1200, bedrooms: 3, bathrooms: 2, age: 15, garage: 1, location: 6, price: 225000 },
  { area: 1500, bedrooms: 3, bathrooms: 2, age: 10, garage: 1, location: 7, price: 290000 },
  { area: 1800, bedrooms: 4, bathrooms: 3, age: 5,  garage: 1, location: 8, price: 380000 },
  { area: 2200, bedrooms: 4, bathrooms: 3, age: 3,  garage: 1, location: 9, price: 480000 },
  { area: 750,  bedrooms: 2, bathrooms: 1, age: 40, garage: 0, location: 3, price: 120000 },
  { area: 950,  bedrooms: 2, bathrooms: 1, age: 20, garage: 0, location: 5, price: 165000 },
  { area: 1100, bedrooms: 3, bathrooms: 2, age: 25, garage: 0, location: 5, price: 190000 },
  { area: 1400, bedrooms: 3, bathrooms: 2, age: 12, garage: 1, location: 7, price: 265000 },
  { area: 1600, bedrooms: 3, bathrooms: 2, age: 8,  garage: 1, location: 7, price: 305000 },
  { area: 2000, bedrooms: 4, bathrooms: 3, age: 6,  garage: 1, location: 8, price: 420000 },
  { area: 2500, bedrooms: 5, bathrooms: 4, age: 2,  garage: 2, location: 9, price: 580000 },
  { area: 3000, bedrooms: 5, bathrooms: 4, age: 1,  garage: 2, location: 10,price: 720000 },
  { area: 700,  bedrooms: 1, bathrooms: 1, age: 50, garage: 0, location: 3, price: 100000 },
  { area: 1050, bedrooms: 3, bathrooms: 1, age: 18, garage: 0, location: 6, price: 185000 },
  { area: 1300, bedrooms: 3, bathrooms: 2, age: 14, garage: 1, location: 6, price: 240000 },
  { area: 1700, bedrooms: 4, bathrooms: 2, age: 9,  garage: 1, location: 7, price: 320000 },
  { area: 1900, bedrooms: 4, bathrooms: 3, age: 7,  garage: 1, location: 8, price: 395000 },
  { area: 2100, bedrooms: 4, bathrooms: 3, age: 4,  garage: 1, location: 9, price: 455000 },
  { area: 2800, bedrooms: 5, bathrooms: 4, age: 3,  garage: 2, location: 9, price: 635000 },
  { area: 800,  bedrooms: 2, bathrooms: 1, age: 35, garage: 0, location: 4, price: 130000 },
  { area: 1150, bedrooms: 3, bathrooms: 2, age: 22, garage: 0, location: 5, price: 200000 },
  { area: 1450, bedrooms: 3, bathrooms: 2, age: 11, garage: 1, location: 7, price: 275000 },
  { area: 1750, bedrooms: 4, bathrooms: 2, age: 8,  garage: 1, location: 8, price: 345000 },
  { area: 2050, bedrooms: 4, bathrooms: 3, age: 5,  garage: 1, location: 8, price: 435000 },
  { area: 2300, bedrooms: 5, bathrooms: 3, age: 4,  garage: 2, location: 9, price: 510000 },
  { area: 900,  bedrooms: 2, bathrooms: 1, age: 28, garage: 0, location: 5, price: 155000 },
  { area: 1250, bedrooms: 3, bathrooms: 2, age: 16, garage: 1, location: 6, price: 230000 },
  { area: 1550, bedrooms: 3, bathrooms: 2, age: 10, garage: 1, location: 7, price: 295000 },
  { area: 1850, bedrooms: 4, bathrooms: 3, age: 6,  garage: 1, location: 8, price: 385000 },
  { area: 680,  bedrooms: 1, bathrooms: 1, age: 45, garage: 0, location: 3, price: 95000  },
  { area: 1020, bedrooms: 3, bathrooms: 1, age: 20, garage: 0, location: 5, price: 178000 },
  { area: 1380, bedrooms: 3, bathrooms: 2, age: 13, garage: 1, location: 6, price: 252000 },
  { area: 1680, bedrooms: 4, bathrooms: 2, age: 9,  garage: 1, location: 7, price: 318000 },
  { area: 1950, bedrooms: 4, bathrooms: 3, age: 7,  garage: 1, location: 8, price: 402000 },
  { area: 2250, bedrooms: 5, bathrooms: 3, age: 4,  garage: 2, location: 9, price: 495000 },
  { area: 2600, bedrooms: 5, bathrooms: 4, age: 2,  garage: 2, location: 10,price: 610000 },
  { area: 820,  bedrooms: 2, bathrooms: 1, age: 32, garage: 0, location: 4, price: 138000 },
  { area: 1180, bedrooms: 3, bathrooms: 2, age: 17, garage: 1, location: 6, price: 215000 },
  { area: 1480, bedrooms: 3, bathrooms: 2, age: 11, garage: 1, location: 7, price: 282000 },
  { area: 1780, bedrooms: 4, bathrooms: 3, age: 8,  garage: 1, location: 8, price: 358000 },
  { area: 2080, bedrooms: 4, bathrooms: 3, age: 5,  garage: 1, location: 8, price: 440000 },
  { area: 2380, bedrooms: 5, bathrooms: 4, age: 3,  garage: 2, location: 9, price: 530000 },
  { area: 870,  bedrooms: 2, bathrooms: 1, age: 27, garage: 0, location: 5, price: 150000 },
  { area: 1220, bedrooms: 3, bathrooms: 2, age: 16, garage: 0, location: 6, price: 222000 },
  { area: 1520, bedrooms: 3, bathrooms: 2, age: 9,  garage: 1, location: 7, price: 288000 },
  { area: 1820, bedrooms: 4, bathrooms: 3, age: 6,  garage: 1, location: 8, price: 370000 },
  { area: 2120, bedrooms: 4, bathrooms: 3, age: 4,  garage: 1, location: 9, price: 462000 },
  { area: 2420, bedrooms: 5, bathrooms: 4, age: 2,  garage: 2, location: 10,price: 555000 },
  { area: 760,  bedrooms: 2, bathrooms: 1, age: 38, garage: 0, location: 4, price: 125000 },
  { area: 1080, bedrooms: 3, bathrooms: 1, age: 19, garage: 0, location: 5, price: 188000 },
  { area: 1380, bedrooms: 3, bathrooms: 2, age: 12, garage: 1, location: 6, price: 248000 },
  { area: 1680, bedrooms: 4, bathrooms: 2, age: 8,  garage: 1, location: 7, price: 315000 },
  { area: 1980, bedrooms: 4, bathrooms: 3, age: 6,  garage: 1, location: 8, price: 410000 },
  { area: 2280, bedrooms: 5, bathrooms: 3, age: 3,  garage: 2, location: 9, price: 505000 },
  { area: 2700, bedrooms: 5, bathrooms: 4, age: 2,  garage: 2, location: 10,price: 650000 },
  { area: 840,  bedrooms: 2, bathrooms: 1, age: 33, garage: 0, location: 4, price: 142000 },
  { area: 1160, bedrooms: 3, bathrooms: 2, age: 18, garage: 0, location: 6, price: 208000 },
  { area: 1460, bedrooms: 3, bathrooms: 2, age: 11, garage: 1, location: 7, price: 272000 },
  { area: 1760, bedrooms: 4, bathrooms: 2, age: 7,  garage: 1, location: 8, price: 335000 },
  { area: 2060, bedrooms: 4, bathrooms: 3, age: 5,  garage: 1, location: 8, price: 445000 },
  { area: 2360, bedrooms: 5, bathrooms: 4, age: 3,  garage: 2, location: 9, price: 520000 },
  { area: 920,  bedrooms: 2, bathrooms: 1, age: 26, garage: 0, location: 5, price: 160000 },
  { area: 1280, bedrooms: 3, bathrooms: 2, age: 15, garage: 1, location: 6, price: 235000 },
  { area: 1580, bedrooms: 3, bathrooms: 2, age: 9,  garage: 1, location: 7, price: 298000 },
  { area: 1880, bedrooms: 4, bathrooms: 3, age: 6,  garage: 1, location: 8, price: 390000 },
  { area: 2180, bedrooms: 4, bathrooms: 3, age: 4,  garage: 2, location: 9, price: 470000 },
  { area: 2480, bedrooms: 5, bathrooms: 4, age: 2,  garage: 2, location: 10,price: 570000 },
  { area: 790,  bedrooms: 2, bathrooms: 1, age: 36, garage: 0, location: 4, price: 128000 },
  { area: 1100, bedrooms: 3, bathrooms: 1, age: 21, garage: 0, location: 5, price: 192000 },
  { area: 1400, bedrooms: 3, bathrooms: 2, age: 13, garage: 1, location: 6, price: 258000 },
  { area: 1700, bedrooms: 4, bathrooms: 2, age: 8,  garage: 1, location: 7, price: 328000 },
  { area: 2000, bedrooms: 4, bathrooms: 3, age: 5,  garage: 1, location: 8, price: 415000 },
  { area: 2300, bedrooms: 5, bathrooms: 3, age: 3,  garage: 2, location: 9, price: 512000 },
  { area: 2750, bedrooms: 5, bathrooms: 4, age: 1,  garage: 2, location: 10,price: 670000 },
  { area: 860,  bedrooms: 2, bathrooms: 1, age: 29, garage: 0, location: 5, price: 148000 },
  { area: 1200, bedrooms: 3, bathrooms: 2, age: 14, garage: 1, location: 6, price: 220000 },
];

// ─── Feature extraction ───────────────────────────────────────────────────────
function extractFeatures(sample) {
  return [
    1,                   // bias
    sample.area,
    sample.bedrooms,
    sample.bathrooms,
    sample.age,
    sample.garage,
    sample.location,
  ];
}

// ─── Linear Algebra helpers ───────────────────────────────────────────────────
function matMul(A, B) {
  const rows = A.length, cols = B[0].length, inner = B.length;
  return Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) =>
      A[i].reduce((s, _, k) => s + A[i][k] * B[k][j], 0)
    )
  );
}

function transpose(M) {
  return M[0].map((_, j) => M.map(row => row[j]));
}

// Simple Gauss-Jordan inverse for small square matrices
function inverse(M) {
  const n = M.length;
  const aug = M.map((row, i) => {
    const id = Array(n).fill(0);
    id[i] = 1;
    return [...row, ...id];
  });
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let row = col + 1; row < n; row++) {
      if (Math.abs(aug[row][col]) > Math.abs(aug[pivot][col])) pivot = row;
    }
    [aug[col], aug[pivot]] = [aug[pivot], aug[col]];
    const div = aug[col][col];
    aug[col] = aug[col].map(v => v / div);
    for (let row = 0; row < n; row++) {
      if (row !== col) {
        const factor = aug[row][col];
        aug[row] = aug[row].map((v, k) => v - factor * aug[col][k]);
      }
    }
  }
  return aug.map(row => row.slice(n));
}

// ─── Train via Ordinary Least Squares: θ = (XᵀX)⁻¹ Xᵀy ──────────────────────
function trainModel() {
  const X = DATASET.map(extractFeatures);
  const y = DATASET.map(s => [s.price]);

  const Xt = transpose(X);
  const XtX = matMul(Xt, X);
  const XtXinv = inverse(XtX);
  const Xty = matMul(Xt, y);
  const theta = matMul(XtXinv, Xty).map(row => row[0]);

  // Compute R² on training set
  const predictions = X.map(row =>
    row.reduce((sum, val, i) => sum + val * theta[i], 0)
  );
  const meanY = y.reduce((s, v) => s + v[0], 0) / y.length;
  const ssTot = y.reduce((s, v) => s + (v[0] - meanY) ** 2, 0);
  const ssRes = predictions.reduce((s, p, i) => s + (p - y[i][0]) ** 2, 0);
  const r2 = 1 - ssRes / ssTot;

  const mae =
    predictions.reduce((s, p, i) => s + Math.abs(p - y[i][0]), 0) /
    predictions.length;

  return { theta, r2, mae };
}

// ─── Singleton training ───────────────────────────────────────────────────────
let _model = null;

export function getModel() {
  if (!_model) _model = trainModel();
  return _model;
}

export function predict(input) {
  const { theta } = getModel();
  const features = extractFeatures(input);
  const price = features.reduce((s, v, i) => s + v * theta[i], 0);
  return Math.max(50000, Math.round(price));
}

// Feature names aligned with theta indices (skip bias at 0)
export const FEATURE_NAMES = [
  "Area (sq ft)",
  "Bedrooms",
  "Bathrooms",
  "Age (years)",
  "Garage",
  "Location Score",
];

export { DATASET };
