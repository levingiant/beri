import { useTranslation } from '../i18n/I18nContext';

export default function Additions({ additions, currency, onAdd, onRemove, onChange }) {
  const { t } = useTranslation();
  return (
    <div className="card additions">
      <h2>{t('additionalPayments')}</h2>
      {additions.map((item, index) => (
        <div className="input-row" key={index}>
          <input
            type="text"
            value={item.name}
            onChange={(e) => onChange(index, 'name', e.target.value)}
            placeholder={t('description')}
          />
          <input
            type="number"
            min="0"
            step="any"
            value={item.amount}
            onChange={(e) => onChange(index, 'amount', e.target.value)}
            placeholder={`${t('amount')} (${currency})`}
          />
          <button className="btn-remove" onClick={() => onRemove(index)}>✕</button>
        </div>
      ))}
      <button className="btn-add" onClick={onAdd}>{t('addPayment')}</button>
    </div>
  );
}
