import { useState } from 'react';
import { useTranslation } from '../i18n/I18nContext';
import { generateCSV, captureScreenshot, downloadFile, buildFilenamePrefix } from '../utils/exportData';

export default function ExportButton({ state, appRef }) {
  const { t } = useTranslation();
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    try {
      const prefix = buildFilenamePrefix(state);

      // 1. CSV download
      const csvContent = generateCSV(state);
      const csvBlob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      downloadFile(csvBlob, `${prefix}.csv`);

      // 2. Screenshot download
      if (appRef?.current) {
        const pngBlob = await captureScreenshot(appRef.current);
        if (pngBlob) {
          downloadFile(pngBlob, `${prefix}.png`);
        }
      }
    } catch (err) {
      console.error('Export failed:', err);
    } finally {
      setExporting(false);
    }
  };

  return (
    <button className="btn-export" onClick={handleExport} disabled={exporting}>
      {exporting ? t('exporting') : t('exportBtn')}
    </button>
  );
}
