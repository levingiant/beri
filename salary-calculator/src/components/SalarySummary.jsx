import { calculateGrossSalary, calculateFees, splitDayCounts } from '../utils/salaryCalculations';
import { useTranslation } from '../i18n/I18nContext';

export default function SalarySummary({
  dailyRate, weekendRate, monthlyRate, selectedDays, daysOff, weekendDays, month, year, additions, fees, currency,
}) {
  const { t } = useTranslation();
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

  const fmt = (n) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const pluralDays = (count) => {
    const [singular, plural] = t('daysSuffix', { count }).split(' | ');
    return count === 1 ? singular : plural;
  };

  return (
    <div className="card salary-summary">
      <h2>{t('salarySummary')}</h2>
      <table>
        <tbody>
          {weekday > 0 && (
            <tr>
              <td>{t('weekdaysRow', { count: weekday, rate: `${currency}${fmt(rate)}` })}</td>
              <td className="amount">{currency}{fmt(weekdaySalary)}</td>
            </tr>
          )}
          {weekend > 0 && (
            <tr>
              <td>{t('weekendsRow', { count: weekend, rate: `${currency}${fmt(wkndRate)}` })}</td>
              <td className="amount">{currency}{fmt(weekendSalary)}</td>
            </tr>
          )}
          {monthly > 0 && (
            <tr>
              <td>{t('monthlyRateRow')}</td>
              <td className="amount">{currency}{fmt(monthly)}</td>
            </tr>
          )}
          {daysOff.length > 0 && (
            <tr className="fee-row">
              <td>{t('daysOffRow')}</td>
              <td className="amount">{pluralDays(daysOff.length)}</td>
            </tr>
          )}
          {additions.filter((a) => Number(a.amount) > 0).map((a, i) => (
            <tr key={i}>
              <td>{a.name || t('addition')}</td>
              <td className="amount">+{currency}{fmt(Number(a.amount))}</td>
            </tr>
          ))}
          <tr className="subtotal">
            <td>{t('grossSalary')}</td>
            <td className="amount">{currency}{fmt(gross)}</td>
          </tr>
          {feeDetails.filter((f) => f.amount > 0).map((f, i) => (
            <tr key={i} className="fee-row">
              <td>{f.name || t('fee')} ({f.percentage}%)</td>
              <td className="amount">+{currency}{fmt(f.amount)}</td>
            </tr>
          ))}
          {totalFees > 0 && (
            <tr className="subtotal">
              <td>{t('totalFees')}</td>
              <td className="amount">+{currency}{fmt(totalFees)}</td>
            </tr>
          )}
          <tr className="total">
            <td><strong>{t('totalSalary')}</strong></td>
            <td className="amount"><strong>{currency}{fmt(total)}</strong></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
