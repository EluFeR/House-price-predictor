# HouseSense — AI/ML House Price Predictor

A full-stack machine learning web application built with **Next.js 14** that predicts house prices using **Multiple Linear Regression** implemented from scratch in JavaScript — no Python, no external ML libraries.

> **Course:** Machine Learning & AI  
> **Algorithm:** Multiple Linear Regression via Ordinary Least Squares (OLS)  
> **Tech Stack:** Next.js 14, React, Recharts, Node.js (API Routes)

---

## 🧠 Machine Learning Concepts Used

### Algorithm: Multiple Linear Regression
The model learns the relationship between house features and price:

```
Price = θ₀ + θ₁·area + θ₂·bedrooms + θ₃·bathrooms + θ₄·age + θ₅·garage + θ₆·location
```

### Training: Ordinary Least Squares (OLS)
Coefficients are computed analytically using the **Normal Equation**:

```
θ = (XᵀX)⁻¹ Xᵀy
```

- **X** = feature matrix (80 × 7, including bias column)  
- **y** = price vector (80 × 1)  
- **θ** = learned coefficients vector (7 × 1)

This is implemented entirely in vanilla JavaScript in `src/lib/model.js` using custom matrix multiplication and Gauss-Jordan matrix inversion.

### Evaluation Metrics
| Metric | Description |
|--------|-------------|
| **R²** | Proportion of variance explained (closer to 1 = better) |
| **MAE** | Mean Absolute Error — average prediction error in dollars |

---

## 📁 Project Structure

```
house-price-predictor/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── predict/
│   │   │       └── route.js       ← POST /api/predict (ML inference)
│   │   ├── page.js                ← Main page
│   │   ├── page.module.css
│   │   ├── layout.js
│   │   └── globals.css
│   ├── components/
│   │   ├── PredictionForm.js      ← Input sliders UI
│   │   ├── ResultPanel.js         ← Results + Recharts visualization
│   │   └── ModelInfoPanel.js      ← Model explanation panel
│   └── lib/
│       └── model.js               ← 🧠 ML model (OLS regression from scratch)
├── package.json
├── next.config.js
└── README.md
```

---

## 🚀 Running Locally

### Prerequisites
- Node.js 18+
- npm

### Steps

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## ☁️ Deploy to Vercel (Free)

This project is **100% ready for Vercel deployment** — no backend setup needed.

### Option 1: Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2: GitHub + Vercel Dashboard
1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Click **Deploy** — done! ✅

No environment variables required.

---

## 🌟 Features

- **Interactive sliders** — Adjust area, bedrooms, bathrooms, age, garage, and location
- **Instant prediction** — ML inference runs on the server via a Next.js API Route
- **Feature contribution chart** — Bar chart showing how each feature impacts the price (positive/negative)
- **Coefficient table** — Full transparency into model weights and their effect
- **Model stats** — R², MAE, training set size shown with every prediction
- **Responsive design** — Works on mobile and desktop

---

## 📊 Features & Input Ranges

| Feature | Range | Description |
|---------|-------|-------------|
| Area | 500–4000 sq ft | Total living area |
| Bedrooms | 1–7 | Number of bedrooms |
| Bathrooms | 1–5 | Number of bathrooms |
| Age | 0–60 years | How old the property is |
| Garage | 0–2 | Number of garage spaces |
| Location Score | 1–10 | Neighborhood desirability |

---

## 🔬 How It's Built (Technical Detail)

All ML logic lives in `src/lib/model.js`:

1. **Dataset** — 80 synthetic housing samples with realistic pricing patterns
2. **Feature matrix** — Built with a bias column prepended
3. **Matrix operations** — `matMul`, `transpose`, and `inverse` implemented manually
4. **OLS** — Normal equation solved analytically (no gradient descent needed)
5. **Singleton** — Model trains once on first API call, cached for subsequent requests
6. **API** — `POST /api/predict` accepts JSON, returns price + contributions + stats

---

*Built for the ML & AI course. No external machine learning libraries were used.*
