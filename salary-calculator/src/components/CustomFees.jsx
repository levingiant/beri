import { useTranslation } from '../i18n/I18nContext';

export default function CustomFees({ fees, onAdd, onRemove, onChange }) {
  const { t } = useTranslation();
  return (
    <div className="card custom-fees">
      <h2>{t('customFees')}</h2>
      <p className="hint">{t('feesHint')}</p>
      {fees.map((fee, index) => (
        <div className="input-row" key={index}>
          <input
            type="text"
            value={fee.name}
            onChange={(e) => onChange(index, 'name', e.target.value)}
            placeholder={t('feeName')}
          />
          <div className="percent-input">
            <input
              type="text"
              value={fee.percentage}
              onChange={(e) => onChange(index, 'percentage', e.target.value)}
              placeholder="0"
            />
            <span>%</span>
          </div>
          <button className="btn-remove" onClick={() => onRemove(index)}>✕</button>
        </div>
      ))}
      <button className="btn-add" onClick={onAdd}>{t('addFee')}</button>
    </div>
  );
}
