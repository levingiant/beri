import { useState, useEffect, useCallback, useRef } from 'react';
import { useTranslation } from './i18n/I18nContext';
import { LANG_LIST } from './i18n/I18nContext';
import CurrencySelector from './components/CurrencySelector';
import DailySalaryInput from './components/DailySalaryInput';
import Additions from './components/Additions';
import CustomFees from './components/CustomFees';
import MonthCalendar from './components/MonthCalendar';
import SalarySummary from './components/SalarySummary';
import AdditionalInfo from './components/AdditionalInfo';
import ExportButton from './components/ExportButton';
import './App.css';

const STORAGE_KEY = 'salary-calculator-state';

const defaultState = () => {
  const now = new Date();
  return {
    currency: '₪',
    dailyRate: '',
    weekendRate: '',
    monthlyRate: '',
    additions: [],
    fees: [],
    month: now.getMonth(),
    year: now.getFullYear(),
    selectedDays: [],
    daysOff: [],
    weekendDays: [],
    info: { employeeName: '', employeeId: '', department: '', position: '', notes: '' },
  };
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaultState(), ...JSON.parse(raw) };
  } catch {}
  return defaultState();
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export default function App() {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const update = useCallback((key, value) => {
    setState((prev) => ({ ...prev, [key]: value }));
  }, []);

  // Additions handlers
  const addAddition = () =>
    update('additions', [...state.additions, { name: '', amount: '' }]);
  const removeAddition = (i) =>
    update('additions', state.additions.filter((_, idx) => idx !== i));
  const changeAddition = (i, field, value) =>
    update('additions', state.additions.map((a, idx) => (idx === i ? { ...a, [field]: value } : a)));

  // Fees handlers
  const addFee = () =>
    update('fees', [...state.fees, { name: '', percentage: '' }]);
  const removeFee = (i) =>
    update('fees', state.fees.filter((_, idx) => idx !== i));
  const changeFee = (i, field, value) =>
    update('fees', state.fees.map((f, idx) => (idx === i ? { ...f, [field]: value } : f)));

  // Calendar handlers
  const changeMonth = (m, y) => setState((prev) => ({ ...prev, month: m, year: y, selectedDays: [], daysOff: [], weekendDays: [] }));
  const toggleDays = (days) => update('selectedDays', days);
  const toggleDaysOff = (days) => update('daysOff', days);
  const toggleWeekendDays = (days) => update('weekendDays', days);

  // Info handler
  const changeInfo = (key, value) =>
    update('info', { ...state.info, [key]: value });

  const { t, lang, setLang } = useTranslation();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef(null);
  const appRef = useRef(null);

  useEffect(() => {
    if (!langMenuOpen) return;
    const close = (e) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target)) {
        setLangMenuOpen(false);
      }
    };
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, [langMenuOpen]);

  return (
    <div className="app" ref={appRef}>
      <header>
        <h1>{t('appTitle')}</h1>
        <div className="header-controls">
          <ExportButton state={state} appRef={appRef} />
          <CurrencySelector currency={state.currency} onChange={(v) => update('currency', v)} />
          <div className="lang-picker" ref={langMenuRef}>
            <button className="btn-lang" onClick={() => setLangMenuOpen((o) => !o)}>
              {t('language')} ▾
            </button>
            {langMenuOpen && (
              <div className="lang-menu">
                {LANG_LIST.map((l) => (
                  <button
                    key={l.code}
                    className={l.code === lang ? 'active' : ''}
                    onClick={() => { setLang(l.code); setLangMenuOpen(false); }}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="main-grid">
        <div className="left-column">
          <AdditionalInfo info={state.info} onChange={changeInfo} />
          <DailySalaryInput
            dailyRate={state.dailyRate}
            weekendRate={state.weekendRate}
            monthlyRate={state.monthlyRate}
            currency={state.currency}
            onChange={(v) => update('dailyRate', v)}
            onWeekendChange={(v) => update('weekendRate', v)}
            onMonthlyChange={(v) => update('monthlyRate', v)}
          />
          <Additions
            additions={state.additions}
            currency={state.currency}
            onAdd={addAddition}
            onRemove={removeAddition}
            onChange={changeAddition}
          />
          <CustomFees
            fees={state.fees}
            onAdd={addFee}
            onRemove={removeFee}
            onChange={changeFee}
          />
        </div>

        <div className="right-column">
          <MonthCalendar
            month={state.month}
            year={state.year}
            selectedDays={state.selectedDays}
            daysOff={state.daysOff}
            weekendDays={state.weekendDays}
            onToggleDay={toggleDays}
            onToggleDayOff={toggleDaysOff}
            onToggleWeekendDays={toggleWeekendDays}
            onChangeMonth={changeMonth}
          />
          <SalarySummary
            dailyRate={state.dailyRate}
            weekendRate={state.weekendRate}
            monthlyRate={state.monthlyRate}
            selectedDays={state.selectedDays}
            daysOff={state.daysOff}
            weekendDays={state.weekendDays}
            month={state.month}
            year={state.year}
            additions={state.additions}
            fees={state.fees}
            currency={state.currency}
          />
        </div>
      </div>
    </div>
  );
}
