import { useTranslation } from '../i18n/I18nContext';

const CURRENCIES = [
  { code: 'ILS', symbol: '₪', nameKey: 'currencyILS' },
  { code: 'USD', symbol: '$', nameKey: 'currencyUSD' },
  { code: 'EUR', symbol: '€', nameKey: 'currencyEUR' },
  { code: 'GBP', symbol: '£', nameKey: 'currencyGBP' },
];

export default function CurrencySelector({ currency, onChange }) {
  const { t } = useTranslation();
  return (
    <div className="currency-selector">
      <label>{t('currency')}</label>
      <select value={currency} onChange={(e) => onChange(e.target.value)}>
        {CURRENCIES.map((c) => (
          <option key={c.code} value={c.symbol}>
            {c.symbol} — {t(c.nameKey)}
          </option>
        ))}
      </select>
    </div>
  );
}
