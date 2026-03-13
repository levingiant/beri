import html2canvas from 'html2canvas';
import en from '../i18n/en';
import he from '../i18n/he';
import { calculateGrossSalary, calculateFees, splitDayCounts } from './salaryCalculations';

const allTranslations = { en, he };

function t(lang, key, params) {
  let value = allTranslations[lang][key] ?? key;
  if (typeof value === 'string' && params) {
    Object.entries(params).forEach(([k, v]) => {
      value = value.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
    });
  }
  return value;
}

function escapeCSV(value) {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function csvRow(...cells) {
  return cells.map(escapeCSV).join(',');
}

function fmt(n) {
  return Number(n).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/**
 * Generate a CSV string with all salary data, labels in all languages.
 * Columns: English Label | Hebrew Label | Value
 */
export function generateCSV(state) {
  const {
    currency, dailyRate, weekendRate, monthlyRate,
    additions, fees, month, year,
    selectedDays, daysOff, weekendDays, info,
  } = state;

  const rate = Number(dailyRate) || 0;
  const wkndRate = Number(weekendRate) || 0;
  const monthly = Number(monthlyRate) || 0;
  const { weekday, weekend } = splitDayCounts(selectedDays, weekendDays);
  const weekdaySalary = rate * weekday;
  const weekendSalary = wkndRate * weekend;
  const gross = calculateGrossSalary(rate, wkndRate, weekday, weekend, additions, monthly);
  const feeDetails = calculateFees(gross, fees);
  const totalFees = feeDetails.reduce((sum, f) => sum + f.amount, 0);
  const total = gross + totalFees;

  const monthNameEN = en.monthNames[month];
  const monthNameHE = he.monthNames[month];

  const lines = [];

  // Header
  lines.push(csvRow('English', 'עברית (Hebrew)', 'Value'));
  lines.push('');

  // -- Section: Period --
  lines.push(csvRow('--- Period ---', '--- תקופה ---', ''));
  lines.push(csvRow('Month', 'חודש', `${monthNameEN} / ${monthNameHE}`));
  lines.push(csvRow('Year', 'שנה', year));
  lines.push(csvRow('Currency', 'מטבע', currency));
  lines.push('');

  // -- Section: Employee Info --
  lines.push(csvRow('--- Employee Information ---', '--- פרטי עובד ---', ''));
  lines.push(csvRow(t('en', 'employeeName'), t('he', 'employeeName'), info.employeeName || ''));
  lines.push(csvRow(t('en', 'employeeId'), t('he', 'employeeId'), info.employeeId || ''));
  lines.push(csvRow(t('en', 'department'), t('he', 'department'), info.department || ''));
  lines.push(csvRow(t('en', 'position'), t('he', 'position'), info.position || ''));
  lines.push(csvRow(t('en', 'notes'), t('he', 'notes'), info.notes || ''));
  lines.push('');

  // -- Section: Rates --
  lines.push(csvRow('--- Rates ---', '--- תעריפים ---', ''));
  lines.push(csvRow(t('en', 'weekdayRate'), t('he', 'weekdayRate'), `${currency}${fmt(rate)}`));
  lines.push(csvRow(t('en', 'weekendRate'), t('he', 'weekendRate'), `${currency}${fmt(wkndRate)}`));
  lines.push(csvRow(t('en', 'monthlyRate'), t('he', 'monthlyRate'), `${currency}${fmt(monthly)}`));
  lines.push('');

  // -- Section: Work Days --
  lines.push(csvRow('--- Work Days ---', '--- ימי עבודה ---', ''));
  lines.push(csvRow('Weekdays worked', 'ימי חול שעבד', weekday));
  lines.push(csvRow('Weekend days worked', 'ימי סוף שבוע שעבד', weekend));
  lines.push(csvRow('Total work days', 'סה״כ ימי עבודה', selectedDays.length));
  lines.push(csvRow('Days off', 'ימי חופש', daysOff.length));
  lines.push(csvRow('Selected days', 'ימים שנבחרו', selectedDays.sort((a, b) => a - b).join('; ')));
  lines.push(csvRow('Weekend days', 'ימי סוף שבוע', weekendDays.sort((a, b) => a - b).join('; ')));
  lines.push(csvRow('Days off (dates)', 'ימי חופש (תאריכים)', daysOff.sort((a, b) => a - b).join('; ')));
  lines.push('');

  // -- Section: Salary Calculation --
  lines.push(csvRow('--- Salary Calculation ---', '--- חישוב שכר ---', ''));
  lines.push(csvRow(
    t('en', 'weekdaysRow', { count: weekday, rate: `${currency}${fmt(rate)}` }),
    t('he', 'weekdaysRow', { count: weekday, rate: `${currency}${fmt(rate)}` }),
    `${currency}${fmt(weekdaySalary)}`
  ));
  lines.push(csvRow(
    t('en', 'weekendsRow', { count: weekend, rate: `${currency}${fmt(wkndRate)}` }),
    t('he', 'weekendsRow', { count: weekend, rate: `${currency}${fmt(wkndRate)}` }),
    `${currency}${fmt(weekendSalary)}`
  ));
  if (monthly > 0) {
    lines.push(csvRow(t('en', 'monthlyRateRow'), t('he', 'monthlyRateRow'), `${currency}${fmt(monthly)}`));
  }
  lines.push('');

  // -- Section: Additional Payments --
  if (additions.length > 0) {
    lines.push(csvRow('--- Additional Payments ---', '--- תשלומים נוספים ---', ''));
    additions.forEach((a, i) => {
      const name = a.name || `${t('en', 'addition')} ${i + 1}`;
      const amt = Number(a.amount) || 0;
      lines.push(csvRow(name, name, `+${currency}${fmt(amt)}`));
    });
    lines.push('');
  }

  // Gross
  lines.push(csvRow(t('en', 'grossSalary'), t('he', 'grossSalary'), `${currency}${fmt(gross)}`));
  lines.push('');

  // -- Section: Fees --
  if (fees.length > 0) {
    lines.push(csvRow('--- Fees ---', '--- עמלות ---', ''));
    feeDetails.forEach((f, i) => {
      const name = f.name || `${t('en', 'fee')} ${i + 1}`;
      lines.push(csvRow(
        `${name} (${f.percentage}%)`,
        `${name} (${f.percentage}%)`,
        `+${currency}${fmt(f.amount)}`
      ));
    });
    lines.push(csvRow(t('en', 'totalFees'), t('he', 'totalFees'), `+${currency}${fmt(totalFees)}`));
    lines.push('');
  }

  // Total
  lines.push(csvRow(t('en', 'totalSalary'), t('he', 'totalSalary'), `${currency}${fmt(total)}`));

  // BOM for Excel to recognize UTF-8
  return '\uFEFF' + lines.join('\n');
}

/**
 * Capture a screenshot of the given DOM element.
 * Returns a Promise that resolves with a Blob (image/png).
 */
export async function captureScreenshot(element) {
  const canvas = await html2canvas(element, {
    useCORS: true,
    scale: 2,
    backgroundColor: '#f0f2f5',
  });
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

/**
 * Trigger a browser file download.
 */
export function downloadFile(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Build a filename prefix from state.
 */
export function buildFilenamePrefix(state) {
  const name = state.info.employeeName?.trim() || 'salary';
  const monthNames = en.monthNames;
  const monthStr = monthNames[state.month];
  const sanitized = name.replace(/[^a-zA-Z0-9\u0590-\u05FF ]/g, '').replace(/\s+/g, '_');
  return `${sanitized}_${monthStr}_${state.year}`;
}
