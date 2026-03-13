# Beri – Salary Calculator

A web-based salary calculator built with React. Supports configurable daily, weekend, and monthly rates, custom additions and fee deductions, an interactive calendar for selecting work days, and CSV/screenshot export. Available in English and Hebrew (RTL).

## Features

- **Daily / Weekend / Monthly rates** – set separate rates for weekdays, weekends, and a fixed monthly component.
- **Interactive calendar** – click days to mark them as work days, weekend days, or days off. Navigate between months.
- **Additional payments** – add named bonus line items on top of the base salary.
- **Custom fees (%)** – define percentage-based fees calculated on the gross salary.
- **Salary summary** – real-time breakdown of gross salary, fees, and total.
- **Export** – download a bilingual CSV and a PNG screenshot of the calculator.
- **Internationalization (i18n)** – full English and Hebrew support with RTL layout.
- **Persistent state** – all inputs are saved to `localStorage` and restored on reload.
- **Employee info** – optional fields for employee name, ID, department, position, and notes.

## Tech Stack

- **React 19** – UI framework
- **Vite 6** – build tool and dev server
- **html2canvas** – screenshot capture for PNG export

## Project Structure

```
salary-calculator/
├── index.html                  # HTML entry point
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite configuration
├── public/
│   └── vite.svg
└── src/
    ├── main.jsx                # App bootstrap
    ├── App.jsx                 # Root component and state management
    ├── App.css                 # Styles
    ├── components/
    │   ├── AdditionalInfo.jsx  # Employee info form
    │   ├── Additions.jsx       # Additional payments list
    │   ├── CurrencySelector.jsx# Currency picker
    │   ├── CustomFees.jsx      # Fee configuration
    │   ├── DailySalaryInput.jsx# Rate inputs
    │   ├── ExportButton.jsx    # CSV + screenshot export
    │   ├── MonthCalendar.jsx   # Interactive month calendar
    │   └── SalarySummary.jsx   # Salary breakdown display
    ├── i18n/
    │   ├── I18nContext.jsx     # i18n React context provider
    │   ├── en.js               # English translations
    │   └── he.js               # Hebrew translations
    └── utils/
        ├── exportData.js       # CSV generation and file download
        └── salaryCalculations.js # Salary math helpers
```

## Getting Started

### Prerequisites

- **Node.js** ≥ 18

### Install & Run

```bash
cd salary-calculator
npm install
npm run dev
```

The dev server starts at `http://localhost:5173` by default.

### Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Dependencies

### Runtime

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19.0.0 | UI framework |
| react-dom | ^19.0.0 | React DOM renderer |
| html2canvas | ^1.4.1 | DOM-to-canvas screenshot capture |

### Development

| Package | Version | Purpose |
|---------|---------|---------|
| vite | ^6.0.0 | Build tool and dev server |
| @vitejs/plugin-react | ^4.3.0 | React Fast Refresh and JSX support |

## License

This project is private.
