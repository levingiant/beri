import { useMemo, useState, useEffect, useRef } from 'react';
import { isSaturday } from '../utils/salaryCalculations';
import { useTranslation } from '../i18n/I18nContext';

export default function MonthCalendar({
  month, year, selectedDays, daysOff, weekendDays,
  onToggleDay, onToggleDayOff, onToggleWeekendDays, onChangeMonth,
}) {
  const { t, translations } = useTranslation();
  const [contextMenu, setContextMenu] = useState(null); // { day, x, y }
  const menuRef = useRef(null);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  const calendarCells = useMemo(() => {
    const cells = [];
    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(d);
    }
    return cells;
  }, [daysInMonth, firstDayOfWeek]);

  // Close context menu on outside click or scroll
  useEffect(() => {
    if (!contextMenu) return;
    const close = () => setContextMenu(null);
    window.addEventListener('click', close);
    window.addEventListener('scroll', close, true);
    return () => {
      window.removeEventListener('click', close);
      window.removeEventListener('scroll', close, true);
    };
  }, [contextMenu]);

  const prevMonth = () => {
    if (month === 0) onChangeMonth(11, year - 1);
    else onChangeMonth(month - 1, year);
  };

  const nextMonth = () => {
    if (month === 11) onChangeMonth(0, year + 1);
    else onChangeMonth(month + 1, year);
  };

  const selectAll = () => {
    const allDays = [];
    const autoWeekend = [];
    for (let d = 1; d <= daysInMonth; d++) {
      allDays.push(d);
      if (isSaturday(year, month, d)) autoWeekend.push(d);
    }
    onToggleDay(allDays);
    onToggleDayOff([]);
    onToggleWeekendDays(autoWeekend);
  };

  const clearAll = () => {
    onToggleDay([]);
    onToggleDayOff([]);
    onToggleWeekendDays([]);
  };

  // Left click: toggle work day on/off
  // Saturday auto-marked as weekend; Friday and others are regular
  const handleClick = (day) => {
    setContextMenu(null);
    const isWork = selectedDays.includes(day);
    if (isWork) {
      onToggleDay(selectedDays.filter((d) => d !== day));
      // Also remove from weekend list
      if (weekendDays.includes(day)) {
        onToggleWeekendDays(weekendDays.filter((d) => d !== day));
      }
    } else {
      // Add as work day, remove from days off if present
      onToggleDay([...selectedDays, day]);
      if (daysOff.includes(day)) {
        onToggleDayOff(daysOff.filter((d) => d !== day));
      }
      // Auto-mark Saturday as weekend
      if (isSaturday(year, month, day) && !weekendDays.includes(day)) {
        onToggleWeekendDays([...weekendDays, day]);
      }
    }
  };

  // Right click: show context menu
  const handleContextMenu = (e, day) => {
    e.preventDefault();
    setContextMenu({ day, x: e.clientX, y: e.clientY });
  };

  // Context menu actions
  const markAs = (day, type) => {
    // Clear from all lists first
    const newWork = selectedDays.filter((d) => d !== day);
    const newOff = daysOff.filter((d) => d !== day);
    const newWeekend = weekendDays.filter((d) => d !== day);

    if (type === 'work') {
      onToggleDay([...newWork, day]);
      onToggleDayOff(newOff);
      onToggleWeekendDays(newWeekend);
    } else if (type === 'weekend') {
      // Mark as work + weekend
      onToggleDay([...newWork, day]);
      onToggleDayOff(newOff);
      onToggleWeekendDays([...newWeekend, day]);
    } else if (type === 'dayoff') {
      onToggleDay(newWork);
      onToggleDayOff([...newOff, day]);
      onToggleWeekendDays(newWeekend);
    } else {
      // clear
      onToggleDay(newWork);
      onToggleDayOff(newOff);
      onToggleWeekendDays(newWeekend);
    }
    setContextMenu(null);
  };

  const getCellClass = (day) => {
    if (selectedDays.includes(day)) {
      return weekendDays.includes(day) ? 'selected weekend' : 'selected';
    }
    if (daysOff.includes(day)) return 'day-off';
    return '';
  };

  const workCount = selectedDays.length;
  const offCount = daysOff.length;

  return (
    <div className="card month-calendar">
      <h2>{t('workDays')}</h2>
      <div className="calendar-nav">
        <button onClick={prevMonth}>◀</button>
        <span className="month-label">{translations.monthNames[month]} {year}</span>
        <button onClick={nextMonth}>▶</button>
      </div>
      <div className="calendar-legend">
        <span className="legend-item"><span className="legend-dot work" /> {t('workLabel')}</span>
        <span className="legend-item"><span className="legend-dot weekend" /> {t('weekendLabel')}</span>
        <span className="legend-item"><span className="legend-dot off" /> {t('dayOffLabel')}</span>
      </div>
      <div className="calendar-grid">
        {translations.dayNames.map((d, i) => (
          <div key={i} className="calendar-header">{d}</div>
        ))}
        {calendarCells.map((day, i) =>
          day === null ? (
            <div key={`empty-${i}`} className="calendar-cell empty" />
          ) : (
            <div
              key={day}
              className={`calendar-cell ${getCellClass(day)}`}
              onClick={() => handleClick(day)}
              onContextMenu={(e) => handleContextMenu(e, day)}
            >
              {day}
            </div>
          )
        )}
      </div>
      <div className="calendar-actions">
        <button className="btn-add" onClick={selectAll}>{t('selectAll')}</button>
        <button className="btn-add" onClick={clearAll}>{t('clearAll')}</button>
        <span className="day-count">
          {t('dayCount', { work: workCount, off: offCount })}
        </span>
      </div>

      {contextMenu && (
        <div
          ref={menuRef}
          className="context-menu"
          style={{ top: contextMenu.y, left: contextMenu.x }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="context-menu-title">{t('dayContextTitle', { day: contextMenu.day })}</div>
          <button onClick={() => markAs(contextMenu.day, 'work')}>
            <span className="legend-dot work" /> {t('workDay')}
          </button>
          <button onClick={() => markAs(contextMenu.day, 'weekend')}>
            <span className="legend-dot weekend" /> {t('weekendDay')}
          </button>
          <button onClick={() => markAs(contextMenu.day, 'dayoff')}>
            <span className="legend-dot off" /> {t('dayOffLabel')}
          </button>
          <button onClick={() => markAs(contextMenu.day, 'clear')}>
            ✕ {t('clear')}
          </button>
        </div>
      )}
    </div>
  );
}
