# ⚖️ React BMI Calculator (Metric / Imperial Hybrid)

A clean, modern, and responsive Body Mass Index (BMI) calculator built with React + Vite. The app accepts weight in **kilograms (kg)** and height in **feet + inches**, converts imperial inputs to metric, and displays BMI with a health status.

---

## 🚀 Features

- **Mixed-unit support** — weight in kg; height in ft/in
- **Automated conversion** — converts feet/inches → meters behind the scenes
- **Instant feedback** — shows BMI value and classification (Underweight, Healthy, Overweight, Obese)
- **Responsive UI** — centered, mobile-friendly layout
- **Dynamic results** — result section appears only after a calculation

---

## 🧮 How it works

The app uses the standard BMI formula:

```
BMI = Weight(kg) / (Height(m) ** 2)
```

Conversion flow (height input is feet + inches):

1. Total inches = (Feet × 12) + Inches
2. Meters = Total inches × 0.0254
3. BMI = Weight(kg) / (Meters \*\* 2)

---

## 🛠️ Installation & Running

```bash
# clone the repo
git clone https://github.com/yourusername/bmi-calculator.git
cd bmi-calculator

# install dependencies
npm install

# start dev server
npm run dev
```

> Note: This project uses Vite. Use `npm run dev` (not `npm start`).

---

## 🎨 Styling

- **Primary container**: dark-themed (`#354665`) using Flexbox for centering
- **Primary action**: blue (`#0077ee`)
- **Background**: light gray (`#f5f5f5`)
- **Font**: system sans-serif

---

## 💡 Notes

- The app expects weight in kilograms and height provided as feet/inches for convenience.
- Results are shown once the user clicks calculate (or similar action).

---

## Contributing

Contributions are welcome. Open an issue or submit a pull request with a short description of your changes.

---

## License

MIT — see LICENSE for details.
