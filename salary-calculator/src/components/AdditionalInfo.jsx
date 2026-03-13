import { useTranslation } from '../i18n/I18nContext';

const FIELDS = [
  { key: 'employeeName', labelKey: 'employeeName' },
  { key: 'employeeId', labelKey: 'employeeId' },
  { key: 'department', labelKey: 'department' },
  { key: 'position', labelKey: 'position' },
  { key: 'notes', labelKey: 'notes' },
];

export default function AdditionalInfo({ info, onChange }) {
  const { t } = useTranslation();
  return (
    <div className="card additional-info">
      <h2>{t('employeeInfo')}</h2>
      <table className="info-table">
        <tbody>
          {FIELDS.map((field) => {
            const label = t(field.labelKey);
            return (
              <tr key={field.key}>
                <td className="info-label">{label}</td>
                <td>
                  {field.key === 'notes' ? (
                    <textarea
                      value={info[field.key] || ''}
                      onChange={(e) => onChange(field.key, e.target.value)}
                      placeholder={t('enterPlaceholder', { field: label.toLowerCase() })}
                      rows={3}
                    />
                  ) : (
                    <input
                      type="text"
                      value={info[field.key] || ''}
                      onChange={(e) => onChange(field.key, e.target.value)}
                      placeholder={t('enterPlaceholder', { field: label.toLowerCase() })}
                    />
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
