import { useTranslation } from '../i18n/I18nContext';

export default function DailySalaryInput({ dailyRate, weekendRate, monthlyRate, currency, onChange, onWeekendChange, onMonthlyChange }) {
  const { t } = useTranslation();
  return (
    <div className="card daily-salary">
      <h2>{t('rates')}</h2>
      <div className="input-row">
        <label>{t('weekdayRate')} ({currency})</label>
        <input
          type="number"
          min="0"
          step="any"
          value={dailyRate}
          onChange={(e) => onChange(e.target.value)}
          placeholder="0.00"
        />
      </div>
      <div className="input-row">
        <label>{t('weekendRate')} ({currency})</label>
        <input
          type="number"
          min="0"
          step="any"
          value={weekendRate}
          onChange={(e) => onWeekendChange(e.target.value)}
          placeholder="0.00"
        />
      </div>
      <div className="input-row">
        <label>{t('monthlyRate')} ({currency})</label>
        <input
          type="number"
          min="0"
          step="any"
          value={monthlyRate}
          onChange={(e) => onMonthlyChange(e.target.value)}
          placeholder="0.00"
        />
      </div>
      <p className="hint">{t('weekendHint')}</p>
    </div>
  );
}
