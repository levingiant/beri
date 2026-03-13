# Salary Calculator

A multilingual (English / Hebrew) web-based salary calculator built with React and Vite. Designed for calculating employee salaries based on configurable daily, weekend, and monthly rates with support for additional payments, custom fee percentages, and calendar-based work day selection.

## Features

- **Work Day Calendar** — Visual month calendar to select work days, weekend days, and days off via click or right-click context menu. Saturdays are auto-marked as weekend.
- **Flexible Rates** — Separate weekday, weekend, and monthly rates with any currency (ILS, USD, EUR, GBP).
- **Additional Payments** — Add unlimited named bonus/payment line items.
- **Custom Fees (%)** — Define percentage-based fees calculated on top of gross salary.
- **Employee Info** — Track employee name, ID, department, position, and notes.
- **Live Salary Summary** — Real-time breakdown showing weekday/weekend earnings, additions, gross, fees, and total.
- **Multilingual** — Full English and Hebrew support with RTL layout. Language and state persist in localStorage.
- **Export** — One-click download of:
  - **CSV** with all calculation details, variables, dates, and labels in both languages (UTF-8 BOM for Excel compatibility).
  - **PNG screenshot** of the current page.

## Tech Stack

| Category | Package | Version |
|----------|---------|---------|
| UI | React | ^19.0.0 |
| UI | React DOM | ^19.0.0 |
| Build | Vite | ^6.0.0 |
| Build | @vitejs/plugin-react | ^4.3.0 |
| Export | html2canvas | ^1.4.1 |

## Project Structure

```
salary-calculator/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # App entry point
    ├── App.jsx               # Root component, state management
    ├── App.css               # All styles
    ├── i18n/
    │   ├── I18nContext.jsx    # i18n provider & useTranslation hook
    │   ├── en.js             # English translations
    │   └── he.js             # Hebrew translations
    ├── components/
    │   ├── AdditionalInfo.jsx    # Employee information form
    │   ├── Additions.jsx         # Additional payments list
    │   ├── CurrencySelector.jsx  # Currency dropdown
    │   ├── CustomFees.jsx        # Percentage-based fees list
    │   ├── DailySalaryInput.jsx  # Rate inputs
    │   ├── ExportButton.jsx      # CSV + screenshot export
    │   ├── MonthCalendar.jsx     # Interactive month calendar
    │   └── SalarySummary.jsx     # Salary breakdown table
    └── utils/
        ├── salaryCalculations.js # Gross, fees, day-split logic
        └── exportData.js         # CSV generation & screenshot capture
```

## Getting Started

### Prerequisites

- Node.js >= 18

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173` by default.

### Production Build

```bash
npm run build
```

Output goes to `dist/`.

### Preview Production Build

```bash
npm run preview
```

## License

Private project.
